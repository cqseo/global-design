'use strict';
// Separate local harness. No navigation outside the supplied experiments.
const log=document.getElementById('log'), frames=document.getElementById('frames');
const args=new URLSearchParams(location.search);
const entry={create:'index.html',upgrade:'pack.html',old:'pack.html?original=1',audit:'audit.html'};
function frame(key,width,height,plan='a'){
 return new Promise(resolve=>{
  const f=document.createElement('iframe');
  f.width=width;f.height=height;
  f.onload=()=>resolve(f.contentWindow);
  f.src=entry[key]+(entry[key].includes('?')?'&':'?')+'plan='+plan;
  frames.append(f);
 });
}
const check=(ok,label)=>{if(!ok)throw Error(label)};
function click(d,selector){const b=d.querySelector(selector);check(b,selector);b.click()}
async function run(){
 const key=args.get('show');
 if(key==='phones'){
  log.remove();frames.style.display='flex';frames.style.gap='12px';
  const row=args.get('row')==='second'?[['old','a'],['upgrade','b'],['audit','a']]:[['create','a'],['create','b'],['upgrade','a']];
  for(const [k,plan] of row)await frame(k,390,844,plan);
  return;
 }
 if(key&&Object.hasOwn(entry,key)){
  document.body.style.margin=0;log.remove();
  const w=+args.get('width')||390,h=+args.get('height')||844;
  const win=await frame(key,w,h,args.get('plan')==='b'?'b':'a');
  if(w>innerWidth)win.frameElement.style.transform='scale('+innerWidth/w+')';
  return;
 }
 const rows=[];log.textContent='';
 const say=t=>{rows.push(t);log.textContent=rows.join('\n')};
 for(const width of [390,1440,320,375,768,1024]){
  const height=width<=390?844:900;
  for(const key of ['create','upgrade','old','audit']){
   const win=await frame(key,width,height),d=win.document,el=id=>d.getElementById(id);
   const fit=()=>{
    check(d.documentElement.scrollWidth<=width,'document width');
    for(const node of d.querySelectorAll('button,input,a,h1,h2,canvas,figure')){
     const r=node.getBoundingClientRect();
     if(!r.width||node.closest('dialog'))continue;
     check(r.left>=-1&&r.right<=width+1,'clipped '+node.outerHTML.slice(0,100));
    }
   };
   fit();
   if(key==='create'){
    click(d,'[data-plan=b]');fit();click(d,'[data-size="24"]');
    check(el('dims').innerText.includes('24 × 24'),'resize');
    click(d,'#samples button:nth-child(2)');click(d,'#labels');click(d,'#list');
    check(el('inventory').children.length>1&&el('sheet').open,'inventory');el('sheet').close();
    const getFile=(name,body,type)=>new win.File([body],name,{type});
    await win.load(getFile('bad.png','bad','image/png'));
    check(el('hint').classList.contains('error'),'decode error');
    const c=d.createElement('canvas');c.width=2;c.height=2;
    const ctx=c.getContext('2d');ctx.fillStyle='#d53542';ctx.fillRect(0,0,1,1);ctx.fillStyle='#ffffff';ctx.fillRect(0,1,2,1);
    const png=await new Promise(ok=>c.toBlob(ok));
    await win.load(getFile('ok.png',png,'image/png'));
    check(!el('hint').classList.contains('error'),'retry');
    const files=[];win.download=(content,type,name)=>files.push({content,name});
    click(d,'#csv');
    const cells=files[0].content.slice(1).trimEnd().split('\r\n').map(r=>r.split(','));
    check(cells.length===24&&cells[0].length===24&&cells[0][0]==='A4'&&cells[0][23]===''&&cells[23][23]==='B1','mapped export');
    click(d,'#save');
    for(let i=0;files.length===1&&i<100;i++)await new Promise(ok=>setTimeout(ok,30));
    const image=await createImageBitmap(files[1].content);
    check(image.width===24*36+80&&image.height>24*36,'PNG bytes');image.close();
    click(d,'[data-plan=a]');fit();
   }
   if(key==='upgrade'||key==='old'){
    if(key==='upgrade'){click(d,'[data-plan=b]');fit()}
    click(d,'#choices button:nth-child(2)');
    check(el('chosen').value.includes('Fern'),'product prefill');
    click(d,'[type=submit]');check(el('message').textContent.length&&!el('draft').open,'error');
    el('qty').value='413';el('memo').value='local test';
    click(d,'#choices button:last-child');click(d,'[type=submit]');
    check(el('draft').open&&['413','Mio','local test','105 × 165'].every(t=>el('result').textContent.includes(t)),'corrected quote');
    el('draft').close();
    check(d.querySelector('[rel=canonical]').href==='https://pack.example/pack.html'&&d.querySelector('meta[name=robots]').content.includes('noindex')&&d.documentElement.lang==='zh-CN','metadata');
    for(const a of d.querySelectorAll('a[href^="#"]'))check(el(a.hash.slice(1)),'anchor');
   }
   if(key==='audit')check(!d.querySelector('form')&&d.querySelector('iframe').inert,'read only');
   win.frameElement.remove();
  }
  say('PASS '+width+' — 4 pages, two layouts, image mapping + download, quote error/retry, audit');
 }
 say('DONE — synthetic interactions only');
}
run().catch(e=>{log.textContent+='\nFAIL '+e.stack;});
