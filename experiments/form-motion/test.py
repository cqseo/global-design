import argparse, json, hashlib
from pathlib import Path
from playwright.sync_api import sync_playwright
def main():
    ap=argparse.ArgumentParser();ap.add_argument('--chromium');ap.add_argument('--out',default='audit-output/form-motion')
    args=ap.parse_args();p=Path(__file__).resolve().parent;out=Path(args.out);out.mkdir(parents=True,exist_ok=True)
    html=(p/'index.html').read_text();rows=[]
    with sync_playwright() as pw:
        b=pw.chromium.launch(**({'executable_path':args.chromium} if args.chromium else {}));version=b.version
        for width in [320,375,390,768,1024,1440]:
            for mode in ['reduce','no-preference']:
                page=b.new_page(viewport={'width':width,'height':900},reduced_motion=mode);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
                page.set_content(html)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
                page.locator('summary').focus();page.keyboard.press('Enter');assert page.locator('#menu').evaluate('(e)=>e.open')
                page.keyboard.press('Escape');assert not page.locator('#menu').evaluate('(e)=>e.open');assert page.locator('summary').evaluate('(e)=>e===document.activeElement')
                page.locator('#info').click();assert page.locator('#about').evaluate('(e)=>e.open')
                page.keyboard.press('Escape');assert not page.locator('#about').evaluate('(e)=>e.open');assert page.locator('#info').evaluate('(e)=>e===document.activeElement')
                page.locator('[value=yearly]').check();assert page.locator('#basic').inner_text()=='$120 / year';assert page.locator('#studio-note').inner_text()=='$240 billed annually.'
                page.locator('[value=monthly]').check();assert page.locator('#basic').inner_text()=='$12 / month'
                page.locator('#replay').click();assert page.locator('#art').evaluate('(e)=>e.classList.contains("playing")')==(mode=='no-preference')
                assert not errors;rows.append({'width':width,'motion':mode,'pass':True})
                if mode=='reduce' and width in [390,1440]:page.screenshot(path=str(out/f'{width}.png'),full_page=True)
                page.close()
        b.close()
    report={'browser':version,'sha256':hashlib.sha256((p/'index.html').read_bytes()).hexdigest(),'rows':rows}
    (out/'report.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
if __name__=='__main__':main()
