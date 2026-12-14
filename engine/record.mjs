import {readFileSync,writeFileSync,renameSync,statSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {fingerprint,filled,local,fileHash,decode,states,widths} from './evidence.mjs';

export function record(file,op,...args){
  const root=dirname(resolve(file));
  const run=JSON.parse(readFileSync(file,'utf8'));
  if(run.version!==3||!['create','upgrade'].includes(run.mode)||!Object.hasOwn(states,run.page_type))
    throw Error('Expected a v3 create/upgrade run.');
  const build=run.build;
  const snap=fingerprint(root,build);
  if(op==='seal'){
    if(build.sha256||run.captures.length)throw Error('Already sealed. Start a new revision instead of restamping old evidence.');
    run.revision=args[0]||run.revision||snap.sha256.slice(0,16);
    Object.assign(build,{sha256:snap.sha256,sealed_at:new Date().toISOString(),revision:run.revision,entry_path:snap.entry_path});
    if(!run.prototype.url_or_file)run.prototype.url_or_file=snap.entry_path;
  }else{
    if(snap.sha256!==build.sha256||build.revision!==run.revision||build.entry_path!==snap.entry_path||!filled(run.revision))
      throw Error('Unsealed or changed build. Create a fresh revision.');
    const binding={build_sha256:build.sha256,revision:run.revision};
    const now=new Date().toISOString();
    if(op==='shot'){
      const [state,path,w,h,page,d='1']=args;
      const width=Number(w),height=Number(h),dpr=Number(d);
      if(![...states[run.page_type],...run.extra_states].includes(state)||!filled(page)||
         !Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||!(dpr>0&&dpr<=5))
        throw Error('shot STATE RELATIVE_FILE WIDTH HEIGHT PAGE [DPR]');
      if(run.captures.some(r=>r.path===path))throw Error('Use a unique image path.');
      const name=local(root,path);
      const stat=statSync(name);
      if(stat.size>32*1024*1024||stat.mtimeMs+1000<Date.parse(build.sealed_at))throw Error('Old or oversize screenshot.');
      const [row]=decode([name]);
      if(row.error||row.width!==Math.round(width*dpr)||row.height!==Math.round(height*dpr))throw Error('Invalid image or wrong dimensions.');
      run.captures.push({...binding,state,page,width,height,dpr,path,sha256:fileHash(name),captured_at:now});
      if(state===states[run.page_type][0]&&widths.includes(width))run.prototype[width===1440?'desktop':'mobile']=path;
    }else if(op==='flow'){
      const [w,before,after,action,observed,evidence]=args;
      const width=Number(w);
      if(!filled(action)||!filled(observed)||before===after||![before,after].every(path=>run.captures.some(c=>c.path===path&&c.width===width)))
        throw Error('flow WIDTH BEFORE AFTER ACTION OBSERVED LOG_FILE');
      local(root,evidence);
      run.interactions.push({...binding,width,before,after,action,observed,evidence,tested_at:now,status:'pass'});
    }else throw Error('Expected seal, shot or flow.');
  }
  const tmp=file+'.'+process.pid+'.tmp';
  writeFileSync(tmp,JSON.stringify(run,null,2)+'\n',{flag:'wx',mode:0o600});
  renameSync(tmp,file);
  return {revision:run.revision,build_sha256:build.sha256,states:states[run.page_type],captures:run.captures.length,interactions:run.interactions.length};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  try{console.log(JSON.stringify(record(...process.argv.slice(2)),null,2))}
  catch(e){console.error(e.message);process.exitCode=1}
}
