// Local, read-only artifact checks. This module never crawls, starts a server or publishes.
import {createHash} from 'node:crypto';
import {readFileSync, statSync, readdirSync, realpathSync} from 'node:fs';
import {resolve, relative, sep, isAbsolute, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

export const states={
  brand:['opening','proof','closing','action'],
  utility:['input','result','error','recovery'],
  b2b:['catalog','spec','inquiry','error','recovery']
};
export const widths=[1440,390];
export const filled=s=>typeof s==='string'&&!!s.trim();
const list=x=>Array.isArray(x)?x:[];
const clean=s=>filled(s)?s.normalize('NFKC').toLowerCase().replace(/[\p{P}\s]/gu,''):'';
const digest=b=>createHash('sha256').update(b).digest('hex');

export function local(root,path,dir=false){
  if(!filled(path)||isAbsolute(path))throw Error('Expected a local relative path');
  const base=realpathSync(root);
  const name=realpathSync(resolve(base,path));
  const rel=relative(base,name);
  if(!rel||rel==='..'||rel.startsWith('..'+sep)||isAbsolute(rel))throw Error('Outside the run folder');
  const st=statSync(name);
  if(dir?!st.isDirectory():!st.isFile()||!st.size)throw Error('Missing or empty artifact');
  return name;
}
export function fingerprint(root,build){
  const base=local(root,build.directory,true);
  const entry=local(base,build.entry);
  const hash=createHash('sha256');
  function walk(folder){
    for(const name of readdirSync(folder).sort()){
      const path=join(folder,name);
      const rel=relative(base,path).split(sep).join('/');
      if(realpathSync(path)!==path)throw Error('Use a build folder without symbolic links');
      const st=statSync(path);
      if(st.isDirectory()){walk(path);continue}
      if(!st.isFile())throw Error('Only regular files belong in a build');
      hash.update(JSON.stringify([rel,digest(readFileSync(path))])+'\n');
    }
  }
  walk(base);
  return {sha256:hash.digest('hex'),entry,entry_path:relative(root,entry).split(sep).join('/')};
}
export function decode(files){
  if(!files.length)return [];
  const py=fileURLToPath(new URL('image-info.py',import.meta.url));
  const p=spawnSync(process.env.GD_PYTHON||'python3',['-I',py],{input:JSON.stringify(files),encoding:'utf8',timeout:90000,maxBuffer:4*1024*1024});
  if(p.error||p.status!==0)throw Error('Image verification unavailable. Use Python 3 with Pillow and check GD_PYTHON.');
  const rows=JSON.parse(p.stdout);
  if(!Array.isArray(rows)||rows.length!==files.length)throw Error('Incomplete decoder output');
  return rows;
}
export function fileHash(path){return digest(readFileSync(path))}
const validTime=t=>filled(t)&&Number.isFinite(Date.parse(t))&&Date.parse(t)<=Date.now()+300000;
function validScreen(r){
  return Number.isInteger(r.width)&&r.width>0&&Number.isInteger(r.height)&&r.height>0&&
    Number.isFinite(r.dpr)&&r.dpr>0&&r.dpr<=5;
}
export function verify(run,root){
  const failures=[],add=(stage,message)=>failures.push({stage,message});
  const info={build:false,coverage:[],verified_images:0};
  if(run.version!==3){
    add('prototype','Legacy manifest: evidence unverified. Migrate to the v3 template and attach the current build.');
    return {info,failures};
  }
  if(run.kind!=='project')add('release','Examples and synthetic runs cannot authorize publication.');
  if(typeof run.owner_approval_required!=='boolean')add('critique','Set owner_approval_required explicitly.');
  const stageFor={baseline:'research',asset_review:'direction',design_plan:'direction',prototype:'prototype',
    concept_review:'critique',critique:'critique',owner_approval:'critique',functional_review:'integration',
    preservation_review:'integration',rollback:'release',publish_authorization:'release'};
  for(const [key,stage] of Object.entries(stageFor)){
    if(run[key]?.status!=='pass')continue;
    const item=run[key];
    if(item.revision!==run.revision||item.build_sha256!==run.build?.sha256)add(stage,key+': review must identify this revision and build.');
    try{local(root,item.evidence);if(key==='prototype')info.preview_record=true}catch{add(stage,key+': missing or unreadable local record.')}
  }
  if(run.concept_review?.status!=='pass'||!filled(run.concept_review?.difference))
    add('critique','Review the rendered alternatives and record a meaningful difference.');
  if(!filled(run.revision))add('intake','Identify the current revision.');
  const expected=Object.hasOwn(states,run.page_type)?states[run.page_type]:[];
  if(!expected.length)add('intake','Unknown page type.');
  const required=[...new Set([...expected,...list(run.extra_states).filter(filled)])];
  const build=run.build||{};
  try{
    const current=fingerprint(root,build);
    if(current.sha256!==build.sha256||!validTime(build.sealed_at)||build.revision!==run.revision||
       !filled(run.revision)||current.entry_path!==build.entry_path)throw Error('changed');
    info.build=true;
    if(run.prototype?.url_or_file!==current.entry_path&&!/^https?:\/\//.test(run.prototype?.url_or_file||'')){
      info.preview_record=false;
      add('prototype','Preview path must match the build entry or be a browser URL.');
    }
  }catch{add('prototype','Candidate files missing or changed. Seal a new revision and recapture affected states.')}
  const concepts=list(run.concepts).filter(c=>c&&filled(c.id));
  const selected=concepts.find(c=>c.id===run.selected_concept);
  const contrast=concepts.find(c=>c.id!==run.selected_concept);
  const axes=['focal_point','first_action','reading_order'];
  if(!selected||!contrast||[selected,contrast].some(c=>axes.some(k=>!clean(c[k])))||
      !axes.some(k=>clean(selected[k])!==clean(contrast[k]))||!filled(run.tradeoff))
    add('direction','Compare focus, first action and reading order and record a trade-off. Rewording composition alone is insufficient.');
  for(const state of required){
    const m=list(run.modules).find(x=>x?.state===state);
    if(!m||['question','subject','action','result','implementation','mobile','test'].some(k=>!filled(m[k])))
      add('direction','Missing implementation or test for '+state+'.');
  }
  const queue=[];
  function enqueue(path,stage,label,record){
    try{
      const name=local(root,path);
      if(statSync(name).size>32*1024*1024)throw Error('Oversize');
      if(record&&fileHash(name)!==record.sha256)throw Error('Hash mismatch');
      queue.push({path,name,stage,label,record});
    }catch{add(stage,label+' missing, changed, too large or outside run folder: '+String(path))}
  }
  const observed=list(run.references).filter(x=>x?.status==='observed');
  for(const ref of observed){
    if(!validTime(ref.captured_at))add('research','Missing or invalid capture time for '+ref.url);
    for(const size of ['desktop','mobile'])enqueue(ref[size],'research','Reference '+ref.url+' '+size);
  }
  if(run.mode==='upgrade')for(const size of ['desktop','mobile'])enqueue(run.baseline?.[size],'research','Original '+size);
  for(const c of concepts)enqueue(c.study,'direction','Study '+c.id);
  for(const r of list(run.captures)){
    if(!r||!filled(r.page)||!filled(r.state)||!validScreen(r)||r.revision!==run.revision||
       r.build_sha256!==build.sha256||!validTime(r.captured_at)||Date.parse(r.captured_at)<Date.parse(build.sealed_at)){
      add('prototype','Invalid or stale capture: '+(r?.path||'unknown'));continue;
    }
    enqueue(r.path,'prototype',r.state+' @ '+r.width,r);
  }
  let rows=[];
  try{rows=decode(queue.map(x=>x.name))}catch(e){add('prototype',e.message)}
  const seen=new Map(),good=[];
  rows.forEach((row,i)=>{
    const {path,record:r,stage,label}=queue[i];
    if(row.error){add(stage,label+' failed image decoding: '+path);return}
    if(r&&(row.width!==Math.round(r.width*r.dpr)||row.height!==Math.round(r.height*r.dpr))){
      add(stage,label+': decoded dimensions differ from viewport × DPR.');return;
    }
    if(!r&&((label.endsWith(' desktop')&&row.width<960)||(label.endsWith(' mobile')&&row.width>=row.height))){
      add(stage,label+': check screenshot size or orientation.');return;
    }
    const prior=seen.get(row.pixels);
    // A concept preview may also be its own initial state. Two concepts or two states must remain distinct.
    const sameStudy=prior&&prior.path===path&&r&&selected?.study===path&&prior.label==='Study '+selected.id;
    if(prior&&!sameStudy){
      add(stage,'Identical pixels for '+prior.label+' and '+label+'. Inspect and recapture.');return;
    }
    seen.set(row.pixels,{path,label});info.verified_images++;
    if(r)good.push(r);
  });
  for(const width of widths){
    for(const state of required){
      const r=good.find(x=>x.width===width&&x.state===state);
      if(!r)add('prototype','Missing '+state+' @ '+width);
      else info.coverage.push({state,width,page:r.page});
    }
    const key=width===1440?'desktop':'mobile';
    if(!good.some(x=>x.width===width&&x.path===run.prototype?.[key]&&x.state===expected[0]))
      add('prototype','prototype.'+key+' must point to a verified '+expected[0]+' capture.');
    const flow=list(run.interactions).find(f=>f?.width===width&&f.status==='pass'&&
      f.revision===run.revision&&f.build_sha256===build.sha256&&filled(f.action)&&filled(f.observed)&&
      validTime(f.tested_at)&&Date.parse(f.tested_at)>=Date.parse(build.sealed_at)&&
      good.some(r=>r.path===f.before&&r.width===width)&&
      good.some(r=>r.path===f.after&&r.width===width&&r.state===expected.at(-1))&&f.before!==f.after);
    try{local(root,flow?.evidence)}catch{add('integration','Missing current browser action and result @ '+width)}
  }
  if(list(run.feedback).some(f=>f?.revision===run.revision&&f.decision==='rejected'))
    add('critique','Recorded rejection blocks this revision.');
  return {info,failures};
}
