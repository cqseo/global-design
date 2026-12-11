// Public-page read-only evidence collector. Install Puppeteer separately in an authorized environment.
// Usage: node live-capture.mjs https://example.com/ .global-design-runs/example
// No consent clicks, login, form submission, upload, deployment or external paid API.
import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import path from 'node:path';
const require=createRequire(import.meta.url);
const [url,output]=process.argv.slice(2);
if(!url||!output){console.error('Usage: node live-capture.mjs <public-http-url> <private-output-dir>');process.exit(1)}
const target=new URL(url);
if(!['https:','http:'].includes(target.protocol)||target.username||target.password)throw Error('Public HTTP(S) URL only; no credentials');
const puppeteer=require('puppeteer');
await mkdir(output,{recursive:true});
const browser=await puppeteer.launch({headless:true,...(process.env.GD_CHROME_PATH?{executablePath:process.env.GD_CHROME_PATH}:{}),args:['--disable-dev-shm-usage']});
const rows=[];
try{
 for(const [width,height] of [[1440,900],[390,844]]){
  const page=await browser.newPage();const errors=[];const failed=[];
  const row={requested:target.href,width,height,date:new Date().toISOString()};
  page.on('pageerror',e=>errors.push(String(e).slice(0,300)));
  page.on('requestfailed',r=>{let origin='unknown';try{origin=new URL(r.url()).origin}catch{};failed.push({origin,type:r.resourceType(),reason:r.failure()?.errorText})});
  try{
   await page.setViewport({width,height,deviceScaleFactor:1,isMobile:width===390,hasTouch:width===390});
   const resp=await page.goto(target.href,{waitUntil:'domcontentloaded',timeout:25000});
   await Promise.race([page.evaluate(()=>document.fonts.ready),new Promise(r=>setTimeout(r,3000))]);
   await new Promise(r=>setTimeout(r,1800));
   row.http=resp?.status();row.final=page.url();
   row.dom=await page.evaluate(()=>({
    title:document.title,viewport:{width:innerWidth,height:innerHeight},scrollWidth:document.documentElement.scrollWidth,
    h1:[...document.querySelectorAll('h1')].map(e=>({text:e.innerText.slice(0,150),font:getComputedStyle(e).fontFamily,size:getComputedStyle(e).fontSize})),
    images:[...document.images].slice(0,60).map(i=>({alt:i.alt,loaded:i.complete&&i.naturalWidth>0,width:i.naturalWidth,height:i.naturalHeight})),
    videos:[...document.querySelectorAll('video')].map(v=>({readyState:v.readyState,paused:v.paused,width:v.videoWidth,height:v.videoHeight})),
    stylesheetPaths:[...document.querySelectorAll('link[rel=stylesheet]')].map(l=>{try{const u=new URL(l.href);return u.origin+u.pathname}catch{return 'unknown'}})
   }));
   const name=width+'-viewport.png';const bytes=await page.screenshot({path:path.join(output,name),timeout:15000});
   row.capture={file:name,sha256:createHash('sha256').update(bytes).digest('hex')};
   // Scroll to encourage ordinary lazy-loaded content, then return to top. No interactions or consent changes.
   await page.evaluate(async()=>{const end=Math.min(document.documentElement.scrollHeight,16000);for(let y=0;y<end;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,100))}scrollTo(0,0)});
   const full=width+'-full.png';const fullBytes=await page.screenshot({path:path.join(output,full),fullPage:true,timeout:20000});
   row.full={file:full,sha256:createHash('sha256').update(fullBytes).digest('hex')};
   row.review='pending-human-or-independent-visual-review';
  }catch(e){row.error=String(e).slice(0,500)}
  finally{row.pageErrors=errors;row.failedRequests=failed;await page.close();rows.push(row)}
 }
}finally{await browser.close();await writeFile(path.join(output,'report.json'),JSON.stringify({requested:target.href,scope:'capture only; inspect screenshots, video/consent/loading state and critical flows separately',rows},null,2))}
if(rows.some(r=>r.error||!r.capture||r.http>=400))process.exitCode=2;
