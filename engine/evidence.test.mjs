// Isolated, synthetic records, generated images and a throwaway local project. No site access.
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,readdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync,spawnSync} from 'node:child_process';
import {start,intake} from './start.mjs';
import {inspectRun} from './check.mjs';
import {states,widths,fileHash} from './evidence.mjs';
import {record} from './record.mjs';

const tmp=mkdtempSync(join(tmpdir(),'gd-test-'));
const results=[];
function test(label,fn){
  try{fn();results.push(label)}
  catch(e){throw new Error(label+': '+e.message,{cause:e})}
}
try{
  test('audit never writes, even with upgrade intent',()=>{
    assert.equal(start(['--mode=upgrade','仅分析 https://pack.example/'],tmp).read_only,true);
    assert.deepEqual(readdirSync(tmp),[]);
  });
  test('Chinese product brief',()=>assert.equal(intake('做个拼豆工具').page_type,'utility'));
  test('URL as reference with explicit new site',()=>assert.equal(intake('参考 https://example.org/ 新建站点').mode,'create'));
  test('existing website',()=>assert.equal(intake('改版 https://example.org/ ，不要修改线上').mode,'upgrade'));
  test('read-only English',()=>assert.equal(intake('Audit only: https://example.org').mode,'audit'));
  test('plain critique stays read-only',()=>{
    for(const text of ['评价这个站哪里不好。','帮我看看 https://example.org/ 有什么问题','Review this page https://example.org/','先分析一下这个网站']){
      assert.equal(start([text],tmp).mode,'audit');
    }
    assert.deepEqual(readdirSync(tmp),[]);
  });
  test('analysis plus explicit implementation',()=>assert.equal(intake('分析一下 https://example.org/ 然后帮我改版').mode,'upgrade'));
  test('no-write review phrased informally',()=>{
    for(const text of ['只点评页面，暂时不写代码，给个评价。','只给我分析这个站','只看看这个新站','帮我看看改版效果，别写代码']){
      assert.equal(start([text],tmp).mode,'audit');
    }
    assert.deepEqual(readdirSync(tmp),[]);
  });
  test('explicit design checkpoint writes nothing',()=>{
    for(const text of ['先给我看方案，我确认后再写代码','只看两个设计方向','改版 https://pack.example/ 只给线框，不要改站','Wireframes only for https://pack.example/']){
      const result=start([text],tmp);
      assert.equal(result.plan_only,true);
      assert.equal(result.manifest,undefined);
    }
    assert.deepEqual(readdirSync(tmp),[]);
    assert.equal(intake('先给两个方案，然后直接实现').plan_only,false);
  });
  test('local update keeps existing project',()=>{
    assert.equal(intake('只改中段和底部，保留首屏').mode,'upgrade');
    assert.equal(intake('帮我重做页尾').mode,'upgrade');
  });
  test('URLs do not override user intent',()=>{
    assert.equal(intake('参考 https://example.org/redesign 做一个新网站').mode,'create');
    assert.equal(intake('https://example.org/audit-only').mode,'upgrade');
  });
  test('minimal URL',()=>assert.equal(intake('https://example.org').mode,'upgrade'));
  test('reject invalid page type',()=>assert.throws(()=>start(['--type=missing','website'],tmp)));
  const f=start(['升级包装站 https://example.org/'],tmp).manifest;
  const dir=dirname(f), put=(name,bytes)=>writeFileSync(join(dir,name),bytes);
  const read=()=>JSON.parse(readFileSync(f,'utf8'));
  put('candidate/index.html','<!doctype html><h1>Synthetic sample</h1>');
  put('candidate/site.js','// demo');
  put('review.md','Synthetic regression fixture. No actual human approval.');
  const sealed=record(f,'seal','test-1');
  test('immutable record',()=>assert.throws(()=>record(f,'seal','test-2')));
  // Use a different marker in every view. Identical screenshots must be detected even after re-encoding.
  const names=[...states.b2b,'ref1','ref2','ref3','original','study','alt'];
  execFileSync(process.env.GD_PYTHON||'python3',['-I','-c',`
from PIL import Image
import sys
for i,name in enumerate(sys.argv[1:],1):
 for width,height in [(1440,900),(390,844)]:
  image=Image.new("RGB",(width,height),(231,238,240))
  image.putpixel((20,50),(i,i+80,130))
  image.save(f"{name}{width}.png")
  if name=="catalog" and width==390:
   image.save("repacked.png",compress_level=1)
`,...names],{cwd:dir});
  test('registration rejects false DPR',()=>assert.throws(()=>record(f,'shot','spec','spec390.png','390','844','/','2')));
  for(const w of widths){
    for(const state of states.b2b)record(f,'shot',state,state+w+'.png',String(w),w===1440?'900':'844','/');
    record(f,'flow',String(w),'error'+w+'.png','recovery'+w+'.png','correct quantity','draft includes product','review.md');
  }
  const run=read();
  const pass={status:'pass',revision:run.revision,build_sha256:sealed.build_sha256,evidence:'review.md'};
  const time=new Date().toISOString();
  Object.assign(run,{
    audience:'buyer',locale:'zh-CN',primary_job:'inquire',brand_truth:'synthetic',scope:'homepage',
    references:[1,2,3].map(i=>({url:'https://ref'+i+'.example/',captured_at:time,observation:'synthetic',status:'observed',desktop:'ref'+i+'1440.png',mobile:'ref'+i+'390.png'})),
    skills:[{id:'frontend-design',revision:'fixture',path:'SKILL.md',status:'read',guidance:'test'}],
    concepts:['shape','application'].map((id,i)=>({id,composition:id,subject:'bag',assets:'original',rationale:'test',
      first_action:'choose '+id,focal_point:'product',reading_order:'see then select',study:i?'alt1440.png':'study1440.png'})),
    selected_concept:'shape',selection_reason:'trade buyer',tradeoff:'less guidance',
    concept_review:{...pass,difference:'first selection criterion'},baseline:{...pass,desktop:'original1440.png',mobile:'original390.png'},
    modules:states.b2b.map(state=>({state,question:'what',subject:'bag',action:'choose',result:'next',implementation:'button',mobile:'list',test:'click'})),
    prototype:{...run.prototype,...pass},asset_review:pass,design_plan:pass,owner_approval:pass,
    critique:{...pass,reviewer_type:'human',reviewer:'fixture',open_blockers:0,findings:['test']},
    functional_review:pass,preservation_review:pass,rollback:pass,publish_authorization:pass
  });
  // Intentionally exercise a complete success path in memory only. No publish operation exists.
  test('complete evidence contract',()=>{
    const r=inspectRun(run,dir);assert.deepEqual(r.failures,[]);assert.equal(r.release_ready,true);
  });
  function blocked(name,change,pattern,extra=()=>{}){
    test(name,()=>{
      const r=structuredClone(run);change(r);const report=inspectRun(r,dir);
      assert.equal(report.release_ready,false);assert.match(JSON.stringify(report.failures),pattern);extra(report);
    });
  }
  blocked('legacy unverified',r=>delete r.version,/Legacy/);
  blocked('fixture release denied',r=>r.kind='fixture',/synthetic/);
  blocked('opening only',r=>r.captures=r.captures.filter(x=>x.state==='catalog'),/spec @ 1440/);
  blocked('mobile result missing',r=>r.captures.pop(),/recovery @ 390/);
  blocked('blank path',r=>r.captures[0].path='',/missing, changed/);
  blocked('missing screenshot',r=>r.captures[0].path='absent.png',/absent.png/);
  blocked('missing reference',r=>r.references[0].desktop='unreadable.png',/unreadable/);
  blocked('outside project',r=>r.critique.evidence='../anything',/critique: missing/);
  blocked('false pixel ratio',r=>r.captures[1].dpr=2,/dimensions/);
  blocked('wrong digest',r=>r.captures[0].sha256='wrong',/missing, changed/);
  blocked('wrong build',r=>r.captures[0].build_sha256='wrong',/stale/);
  blocked('stale capture',r=>r.captures[0].revision='old',/stale/);
  blocked('capture predates build',r=>r.captures[0].captured_at='2000-01-01',/stale/);
  blocked('reused pixels with different encoding',r=>{
    const s=r.captures.find(c=>c.path==='spec390.png');s.path='repacked.png';s.sha256=fileHash(join(dir,s.path));
  },/Identical pixels/);
  put('bad.png','not an image');
  blocked('undecodable image',r=>r.concepts[1].study='bad.png',/failed image decoding/);
  blocked('same study',r=>r.concepts[1].study=r.concepts[0].study,/Identical pixels/);
  blocked('new adjective alone',r=>{r.concepts[1].first_action=r.concepts[0].first_action;r.concepts[1].composition='larger product'},/Rewording/);
  blocked('missing state plan',r=>r.modules.pop(),/implementation or test/);
  blocked('stale review',r=>r.critique.revision='old',/review must identify/);
  blocked('self review',r=>r.critique.reviewer_type='builder',/separate rendered/);
  blocked('feedback rejection',r=>r.feedback=[{revision:r.revision,decision:'rejected'}],/rejection/,p=>assert.equal(p.status.visual,'rejected'));
  blocked('candidate before approval',r=>delete r.owner_approval,/acceptance/,p=>assert.equal(p.status.candidate,'available'));
  blocked('no interaction',r=>r.interactions=[],/browser action/);
  blocked('unverified business preservation',r=>delete r.preservation_review,/original routes/);
  blocked('no publish authorization',r=>delete r.publish_authorization,/authorization/,p=>assert.equal(p.preview_ready,true));
  put('candidate/site.js','// changed');
  blocked('changed build script',()=>{},/Candidate files/);
  const cli=fileURLToPath(new URL('check.mjs',import.meta.url));
  const code=file=>spawnSync(process.execPath,[cli,file]).status;
  test('CLI exit codes',()=>{
    assert.equal(code(f),2);
    put('malformed.json','{');assert.equal(code(join(dir,'malformed.json')),1);
    put('audit.json','{"mode":"audit"}');assert.equal(code(join(dir,'audit.json')),0);
  });
  console.log(JSON.stringify({synthetic:true,passed:results.length,tests:results},null,2));
}finally{rmSync(tmp,{recursive:true,force:true})}
