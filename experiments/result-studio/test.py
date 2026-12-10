from playwright.sync_api import sync_playwright
from pathlib import Path
import argparse, json, struct
def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--chromium')
    parser.add_argument('--out',default='audit-output/result-studio')
    args=parser.parse_args()
    root=Path(__file__).resolve().parent
    out=Path(args.out);out.mkdir(parents=True,exist_ok=True)
    rows=[]
    with sync_playwright() as p:
        b=p.chromium.launch(**({'executable_path':args.chromium} if args.chromium else {}))
        version=b.version
        for width in [320,375,390,768,1024,1440]:
            page=b.new_page(viewport={'width':width,'height':900},accept_downloads=True,reduced_motion='reduce')
            errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content((root/'index.html').read_text(encoding='utf-8'))
            page.screenshot(path=str(out/f'{width}.png'),full_page=True)
            assert page.locator('#card').bounding_box()['y'] < page.locator('#download').bounding_box()['y']
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            page.locator('#theme').select_option('ink')
            assert page.locator('#bg').get_attribute('fill')=='#20362e'
            with page.expect_download() as d:page.locator('#download').click()
            data=d.value.path().read_text();assert '#20362e' in data and 'Illustrative scores' in data
            with page.expect_download() as d:page.locator('#png').click()
            data=d.value.path().read_bytes()
            assert data[:8]==b'\x89PNG\r\n\x1a\n' and struct.unpack('>II',data[16:24])==(1200,1260)
            assert not errors
            rows.append({'width':width,'overflow':False,'preview_before_export':True,'theme':True,'svg_export':True,'png_export':True,'png_dimensions':[1200,1260],'errors':errors})
            page.close()
        b.close()
    report={'browser':version,'results':rows}
    (out/'report.json').write_text(json.dumps(report,indent=2))
    print(json.dumps(report,indent=2))
if __name__=='__main__':main()
