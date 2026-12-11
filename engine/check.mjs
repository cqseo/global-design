import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
function route(run){
 const mode=run.mode;
 const lead=mode==="upgrade"?(run.requested_skill==="hallmark"?"hallmark":"frontend-design"):(mode==="create"?(run.requested_skill==="frontend-design"?"frontend-design":"hallmark"):null);
 return {mode,lead,review:"impeccable",workflow:mode==="upgrade"?"workflows/upgrade.md":mode==="create"?"workflows/create.md":null};
}
function evaluate(run){
 const failures=[];const add=(stage,msg)=>failures.push({stage,message:msg});const filled=x=>typeof x==="string"&&x.trim().length>0;const list=x=>Array.isArray(x)?x:[];const rev=run.revision;
 const same=x=>x&&filled(rev)&&x.revision===rev;
 const good=x=>same(x)&&x.status==="pass"&&filled(x.evidence);
 const stageOrder=["intake","research","direction","prototype","critique","integration","release"];
 const selected=route(run);
 if(!selected.lead)add("intake","Choose upgrade or create explicitly.");
 for(const key of ["target","audience","locale","primary_job","brand_truth","scope"])if(!filled(run[key]))add("intake","Missing "+key);
 if(!filled(rev))add("intake","Missing candidate revision.");
 if(run.mode==="upgrade"&&!good(run.baseline))add("research","Capture incumbent desktop/mobile and route/function baseline for this revision.");
 const refs=list(run.references).filter(r=>r&&filled(r.url)&&/^https?:\/\//.test(r.url)&&filled(r.captured_at)&&filled(r.desktop)&&filled(r.mobile)&&filled(r.observation)&&r.status==="observed");
 const unique=new Set(refs.map(r=>r.url.replace(/\/$/,"")));
 if(unique.size<3)add("research","Need three distinct observed visual references, desktop and mobile evidence with notes.");
 const sources=list(run.skills);
 if(!sources.some(s=>s&&s.id===selected.lead&&filled(s.revision)&&filled(s.path)&&filled(s.guidance)&&s.status==="read"))add("direction","Read the routed lead's actual pinned source and record applied guidance.");
 const concepts=list(run.concepts).filter(c=>c&&filled(c.id)&&filled(c.composition)&&filled(c.subject)&&filled(c.rationale)&&filled(c.assets));
 if(new Set(concepts.map(c=>c.id)).size<2||new Set(concepts.map(c=>c.composition)).size<2)add("direction","Compare two content-led compositions, not recolors.");
 if(!concepts.some(c=>c.id===run.selected_concept)||!filled(run.selection_reason))add("direction","Select a concept with a reason tied to the brief.");
 if(!good(run.asset_review))add("direction","Verify asset provenance, relevance, crop and rights.");
 if(!good(run.design_plan))add("direction","Record revision-specific DESIGN.md and tokens.");
 if(!good(run.prototype)||!filled(run.prototype?.desktop)||!filled(run.prototype?.mobile)||!filled(run.prototype?.url_or_file))add("prototype","Need runnable prototype and actual desktop/mobile captures.");
 const critique=run.critique||{};
 if(!good(critique)||!filled(critique.reviewer)||critique.reviewer==="builder-self"||!["independent-agent","human"].includes(critique.reviewer_type)||!list(critique.findings).length||critique.open_blockers!==0)add("critique","Require separate rendered review, explicit findings and zero unresolved visual blockers.");
 if(run.owner_feedback==="rejected")add("critique","Owner rejected visual direction; revise before proceeding.");
 if(run.owner_approval_required===true&&!(same(run.owner_approval)&&run.owner_approval.status==="pass"&&filled(run.owner_approval.evidence)))add("critique","Required owner acceptance is absent for this revision.");
 if(!good(run.functional_review))add("integration","Verify interactions, responsive layout, accessibility and performance scope.");
 if(run.mode==="upgrade"&&!good(run.preservation_review))add("integration","Verify original routes, booking/payment, SEO, analytics and data against baseline as applicable.");
 if(!good(run.rollback))add("release","Record rollback or reversible handoff.");
 if(!(same(run.publish_authorization)&&run.publish_authorization.status==="pass"&&filled(run.publish_authorization.evidence)))add("release","Explicit authorization for production release is absent.");
 const next=stageOrder.find(s=>failures.some(f=>f.stage===s))||"ready-for-authorized-release";
 const previewBlockers=failures.filter(f=>stageOrder.indexOf(f.stage)<stageOrder.indexOf("release"));
 return {route:selected,next,preview_ready:previewBlockers.length===0,release_ready:failures.length===0,failures,notice:"Manifest assertions only. Verify evidence contents and actual site separately; this program does not judge beauty, invoke skills, edit or publish."};
}
export {route,evaluate};
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
 try {const path=process.argv[2];if(!path)throw Error('Usage: node engine/check.mjs <manifest.json>');const run=JSON.parse(readFileSync(path,'utf8'));if(!run||Array.isArray(run)||typeof run!=='object')throw Error('Expected object');const result=evaluate(run);console.log(JSON.stringify(result,null,2));process.exitCode=result.release_ready?0:2;}catch(e){console.error(e.message);process.exitCode=1;}
}
