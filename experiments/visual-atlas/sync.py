"""Synchronize the offline HTML embedded data with the three canonical JSON files."""
import argparse,json,re
from pathlib import Path
root=Path(__file__).resolve().parents[2]
html=root/'experiments/visual-atlas/index.html'
paths={'palettes':'color-systems/palettes.json','pairs':'typography/pairings.json','heroes':'hero-library/briefs.json'}
data={key:json.loads((root/path).read_text(encoding='utf-8')) for key,path in paths.items()}
pattern=re.compile(r'(<script type="application/json" id="data">)(.*?)(</script>)',re.S)
def main():
    ap=argparse.ArgumentParser();ap.add_argument('--check',action='store_true');args=ap.parse_args()
    text=html.read_text(encoding='utf-8');matches=list(pattern.finditer(text))
    if len(matches)!=1:raise SystemExit('Expected exactly one data block.')
    if args.check:
        if json.loads(matches[0].group(2))!=data:raise SystemExit('Atlas data is stale; run sync.py.')
        print('Atlas matches source JSON.');return
    encoded=json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
    html.write_text(pattern.sub(lambda m:m.group(1)+encoded+m.group(3),text,count=1),encoding='utf-8')
    print('Atlas synchronized.')
if __name__=='__main__':main()
