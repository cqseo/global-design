import argparse, json
from pathlib import Path
from playwright.sync_api import sync_playwright

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('url'); ap.add_argument('--out',default='audit-output'); ap.add_argument('--chromium'); ap.add_argument('--fixture',action='store_true')
    args=ap.parse_args(); out=Path(args.out);out.mkdir(parents=True,exist_ok=True)
    results=[]
    with sync_playwright() as p:
        browser=p.chromium.launch(**({'executable_path':args.chromium} if args.chromium else {}))
        for width in [320,375,390,768,1024,1440]:
            page=browser.new_page(viewport={'width':width,'height':900},reduced_motion='reduce')
            errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            row={'width':width,'errors':errors}
            try:
                response=None
                if args.fixture: page.set_content(Path(args.url).read_text(encoding='utf-8'),wait_until='domcontentloaded')
                else: response=page.goto(args.url,wait_until='domcontentloaded',timeout=20000)
                row['status']=response.status if response else None
                page.evaluate('document.fonts.ready'); page.screenshot(path=str(out/f'{width}.png'),full_page=True,timeout=20000)
                row.update(page.evaluate('''()=>({overflow:document.documentElement.scrollWidth>innerWidth, title:document.title,h1:[...document.querySelectorAll('h1')].map(e=>e.innerText),bodyFont:getComputedStyle(document.body).fontFamily})'''))
                if args.fixture:
                    page.locator('#name').fill('Jutta');page.locator('button').click();row['known_result']='10 December' in page.locator('#result').inner_text()
                    page.locator('#name').fill('Unknown');page.locator('button').click();row['unknown_result']='No sample entry' in page.locator('#result').inner_text()
            except Exception as e: row['failure']=str(e)
            finally: page.close()
            results.append(row)
        version=browser.version;browser.close()
    report={'browser':version,'url':args.url,'scope':'automated diagnostics only; manual review and accessibility checks required','results':results}
    (out/'report.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
    print(json.dumps(report,indent=2))
    if any(r.get('failure') or r.get('overflow') or r.get('errors') or (r.get('status') or 0)>=400 or (args.fixture and not (r.get('known_result') and r.get('unknown_result'))) for r in results):raise SystemExit(1)
if __name__=='__main__':main()
