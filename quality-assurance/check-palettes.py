import json
from pathlib import Path
def luminance(h):
    rgb=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    r,g,b=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb]
    return .2126*r+.7152*g+.0722*b
def ratio(a,b):
    x,y=sorted([luminance(a),luminance(b)])
    return (y+.05)/(x+.05)
def main():
    rows=json.loads((Path(__file__).resolve().parents[1]/'color-systems/palettes.json').read_text())
    count=0
    for row in rows:
        t=row['tokens']
        checks=[('text','canvas',4.5),('text','surface',4.5),('muted','canvas',4.5),('muted','surface',4.5),('onAction','action',4.5),('action','canvas',3),('action','surface',3),('focus','canvas',3),('focus','surface',3)]
        for a,b,minimum in checks:
            v=ratio(t[a],t[b])
            if v<minimum:raise SystemExit(f"{row['id']} {a}/{b}: {v} < {minimum}")
            count+=1
    print(f'{len(rows)} palettes; {count} designated contrast pairs passed. Not a full accessibility audit.')
if __name__=='__main__':main()
