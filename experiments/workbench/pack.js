'use strict';
const products=[
 ['自立袋','咖啡豆','Ridge','可反复开合的袋口，底部展开后可以站立。','140 × 220 + 70 mm','拉链封口','哑面'],
 ['平底袋','坚果','Fern','平整的袋底和侧面为产品说明留出更多排版空间。','120 × 195 × 80 mm','顶部热封','纸感'],
 ['吸嘴袋','果泥','Mio','顶部带旋盖，方便分次倒出内容物。','105 × 165 + 52 mm','旋盖','亮面']
];
const original=params.get('original')==='1';
let selected=0;
if(original){
 document.body.classList.add('original');
 document.querySelector('.compare').href='pack.html';document.querySelector('.compare').textContent='查看新版';
 document.querySelector('.directions').remove();
 plan('a');
}
function show(){
 const [kind,use,name,description,dim,closure,finish]=products[selected];
 $('kind').textContent=kind;$('chosen').value=kind+' / '+name+' / '+use;
 $('product').innerHTML=illustration(selected);
 $('descr').textContent=description;$('caption').textContent=name+'　/　'+kind+'概念插画';
 $('specs').replaceChildren();
 for(const [k,v] of [['示例内容物',use],['尺寸示例',dim],['封口',closure],['表面处理',finish]]){
  const row=document.createElement('div');row.innerHTML='<dt>'+k+'</dt><dd>'+v+'</dd>';$('specs').append(row);
 }
 [...$('choices').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===selected));
}
function compose(){
 const byUse=document.body.dataset.plan==='b';
 document.querySelector('h1').textContent=original?'产品目录':byUse?'想包装什么？':'先挑一款袋型';
 $('cue').textContent=byUse?'选一种内容物，看看对应的包装样品。':'先看包装的形状和印刷效果，再带着规格询价。';
 $('choices').replaceChildren();
 products.forEach(([kind,use,brand],i)=>{
  const b=document.createElement('button');
  const shape=byUse?['M22 4Q7 0 4 20T23 28T22 4ZM22 4Q7 13 15 18T10 33','M15 3Q-7 27 15 33Q37 27 15 3ZM15 12V28','M15 11C1 2 -5 29 15 32C35 29 29 2 15 11ZM15 11Q19 0 27 4Q24 11 15 11Z'][i]:
  ['M4 4H26L25 23L27 31Q15 35 3 31L5 23ZM4 9H26M5 27H25','M3 4H27V27L23 32H7L3 27ZM3 27H27M7 27V4M23 27V4','M4 11L12 7H18L26 11L25 27L27 32H3L5 27ZM12 7V2H18V7'][i];
  b.innerHTML='<svg viewBox="0 0 30 36" aria-hidden="true"><path d="'+shape+'" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>'+ (byUse?use:kind+'<small>'+brand+'</small>')+'<i></i>';
  b.onclick=()=>{selected=i;show();$('message').textContent=''};$('choices').append(b);
 });
 show();
}
window.addEventListener('layoutchange',compose);compose();
document.querySelector('form').onsubmit=e=>{
 e.preventDefault();
 if(!$('qty').checkValidity()){
  $('message').textContent='请输入 1 到 99,999,999 之间的整数。';$('qty').setAttribute('aria-invalid','true');$('qty').focus();return;
 }
 $('message').textContent='';$('qty').removeAttribute('aria-invalid');
 const item=products[selected];
 $('result').textContent=['折野包装 · 询价草稿（未发送）',$('chosen').value,item.slice(4).join(' / '),'预估数量 '+$('qty').valueAsNumber+' 个','补充要求 '+($('memo').value.trim()||'无')].join('\n');
 $('draft').showModal();
};
$('saveDraft').onclick=()=>download($('result').textContent,'text/plain;charset=utf-8','foldwild.txt');