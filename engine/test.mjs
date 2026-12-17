import {evaluate} from './check.mjs';
function fixtures(){
 const rev="candidate-2",pass={revision:rev,status:"pass",evidence:"synthetic fixture only"};
 const complete={
  mode:"upgrade",target:"https://example.com/",audience:"local visitors",locale:"en-US",
  primary_job:"book",brand_truth:"fictional",scope:"visual only",revision:rev,
  baseline:{...pass},
  references:[1,2,3].map(i=>({url:`https://example${i}.com/`,captured_at:"2026-12-11",desktop:i+"-desktop.png",mobile:i+"-mobile.png",observation:"fixture",status:"observed"})),
  skills:[{id:"frontend-design",revision:"fixture",path:"SKILL.md",guidance:"fixture",status:"read"}],
  concepts:[{id:"a",composition:"large photograph",subject:"service",rationale:"fixture",assets:"fixture"},{id:"b",composition:"task directory",subject:"service",rationale:"fixture",assets:"fixture"}],
  selected_concept:"a",selection_reason:"fixture",asset_review:{...pass},design_plan:{...pass},
  prototype:{...pass,desktop:"fixture.png",mobile:"fixture-mobile.png",url_or_file:"fixture.html"},
  critique:{...pass,reviewer:"fixture reviewer",reviewer_type:"human",findings:["fixture"],open_blockers:0},
  functional_review:{...pass},preservation_review:{...pass},
  rollback:{...pass},publish_authorization:{...pass},owner_approval_required:false
 };
 const clone=()=>JSON.parse(JSON.stringify(complete));
 const scenarios=[
  ["complete synthetic",r=>{},r=>r.release_ready],
  ["no screenshots",r=>{r.references=[]},r=>r.next==="research"&&!r.release_ready],
  ["duplicate sources",r=>{r.references=r.references.map(x=>({...x,url:"https://example.com/"}))},r=>r.next==="research"],
  ["skill label only",r=>{r.skills=[]},r=>r.next==="direction"],
  ["whitespace variant",r=>{r.concepts[1].composition=" LARGE PHOTOGRAPH "},r=>r.next==="direction"],
  ["recolor only",r=>{r.concepts[1].composition=r.concepts[0].composition},r=>r.next==="direction"],
  ["missing prototype mobile",r=>{delete r.prototype.mobile},r=>r.next==="prototype"],
  ["owner rejects",r=>{r.owner_feedback="rejected"},r=>r.next==="critique"],
  ["self review",r=>{r.critique.reviewer="builder-self"},r=>r.next==="critique"],
  ["stale review",r=>{r.critique.revision="old"},r=>r.next==="critique"],
  ["missing required approval",r=>{r.owner_approval_required=true},r=>r.next==="critique"],
  ["preservation fails",r=>{r.preservation_review.status="fail"},r=>r.next==="integration"],
  ["no publish permission",r=>{delete r.publish_authorization},r=>r.preview_ready&&!r.release_ready&&r.next==="release"],
  ["new build routing",r=>{r.mode="create";r.skills[0].id="hallmark";delete r.baseline;delete r.preservation_review},r=>r.route.lead==="hallmark"&&r.release_ready],
  ["named Hallmark redesign",r=>{r.requested_skill="hallmark";r.skills[0].id="hallmark"},r=>r.route.lead==="hallmark"&&r.release_ready],
  ["unnamed redesign",r=>{},r=>r.route.lead==="frontend-design"],
  ["one site with different URLs", r=>{r.references[1].url="https://www.example1.com/services?a=1"}, r=>r.next==="research"],
  ["partial reference", r=>{r.references[1].status="partial"}, r=>r.next==="research"],
  ["invalid date", r=>{r.references[1].captured_at="missing"}, r=>r.next==="research"],
  ["repeated screenshot", r=>{r.references[1].mobile=r.references[1].desktop}, r=>r.next==="research"],
  ["repeated prototype", r=>{r.prototype.mobile=r.prototype.desktop}, r=>r.next==="prototype"],
  ["empty review notes", r=>{r.critique.findings=[" ",null]}, r=>r.next==="critique"],
  ["approval setting omitted", r=>{delete r.owner_approval_required}, r=>r.next==="critique"],
  ["nonboolean opt out", r=>{r.owner_approval_required="false"}, r=>r.next==="critique"],
  ["current owner approval", r=>{r.owner_approval_required=true;r.owner_approval={...pass}}, r=>r.release_ready],
  ["normalized reviewer", r=>{r.critique.reviewer=" Builder-Self "}, r=>r.next==="critique"],
  ["normalized rejection", r=>{r.owner_feedback=" Rejected "}, r=>r.next==="critique"],
  ["stale authorization", r=>{r.publish_authorization.revision="old"}, r=>r.preview_ready&&!r.release_ready],
  ["unknown mode", r=>{r.mode="other"}, r=>r.next==="intake"&&!r.release_ready]
 ];
 return scenarios.map(([name,mutate,test])=>{const x=clone();mutate(x);const result=evaluate(x);return{name,pass:!!test(result),next:result.next}});
}
const results=fixtures();console.log(JSON.stringify(results,null,2));if(results.some(x=>!x.pass))process.exitCode=1;
