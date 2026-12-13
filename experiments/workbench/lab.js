'use strict';
const $ = id => document.getElementById(id);
const job=document.body.dataset.job;
const params=new URLSearchParams(location.search);
const switcher=job==='create'?['先上传','先看图纸']:job==='upgrade'?['按袋型','按用途']:null;
$('review').innerHTML='<div class="shell"><span class="lablogo"><svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="14" cy="14" r="12"/><ellipse cx="14" cy="14" rx="5.5" ry="12"/><path d="M2 14h24M4 8h20M4 20h20"/></svg>Global Design</span><nav aria-label="示例项目">'+
[['create','index.html','新建工具'],['upgrade','pack.html','老站改版'],['audit','audit.html','只读审查']].map(([name,to,label])=>'<a '+(job===name?'aria-current="page"':'')+' href="'+to+'">'+label+'</a>').join('')+
'</nav>'+(switcher?'<div class="directions" role="group" aria-label="比较构图">'+switcher.map((t,i)=>'<button data-plan="'+(i?'b':'a')+'">'+(i?'B　':'A　')+t+'</button>').join('')+'</div>':'<span class="study-note">样本仅供内部比较</span>')+'</div>';
function plan(id){
 document.body.dataset.plan=id;
 document.querySelectorAll('[data-plan]:is(button)').forEach(b=>b.setAttribute('aria-pressed',b.dataset.plan===id));
 window.dispatchEvent(new CustomEvent('layoutchange',{detail:id}));
}
if(switcher){
 document.querySelectorAll('button[data-plan]').forEach(b=>b.onclick=()=>plan(b.dataset.plan));
 plan(params.get('plan')==='b'?'b':'a');
}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
function download(content,type,name){
 const blob=content instanceof Blob?content:new Blob([content],{type});
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
}
