'use strict';
let size=40, example=0, source=null, grid, request=0;
const names=['橘猫','笑脸花','小行星'];
const ink='#162046',paper='#ffffff';
function paint(cv,g,labels=false,cell=24){
 cv.width=g.w*cell;cv.height=g.h*cell;
 const ctx=cv.getContext('2d');
 const tile=new Map();
 for(const [n] of g.counts){
  const t=document.createElement('canvas');t.width=t.height=cell;
  const c=t.getContext('2d'),r=cell/2;
  if(labels){
   c.fillStyle=rgb(n);c.fillRect(0,0,cell,cell);
   c.strokeStyle='#17284a42';c.strokeRect(.5,.5,cell-1,cell-1);
   c.textAlign='center';c.textBaseline='middle';c.font='bold '+Math.floor(cell*.53)+'px system-ui';
   const [a,b,d]=palette[n];c.fillStyle=(a*3+b*6+d)/10>145?ink:paper;
   c.fillText(code(n),r,r);
  }else{
   c.translate(r,r);
   const circle=(s,fill,dy=0)=>{c.beginPath();c.arc(0,dy,r*s,0,2*Math.PI);c.fillStyle=fill;c.fill()};
   circle(.97,rgb(n),r*.05);circle(.98,'#00000039',r*.05);circle(.93,rgb(n),-r*.06);
   const grd=c.createLinearGradient(-.22*r,-r,.45*r,r);
   grd.addColorStop(0,'#ffffff8a');grd.addColorStop(.3,'#ffffff12');grd.addColorStop(.76,'#00000005');grd.addColorStop(1,'#0000003f');
   circle(.93,grd,-r*.06);circle(.37,'#ffffff88');circle(.36,rgb(n),-r*.09);circle(.36,'#00000082',-r*.09);
  }
  tile.set(n,t);
 }
 g.pixels.forEach((n,i)=>{
  const x=i%g.w*cell,y=Math.floor(i/g.w)*cell;
  if(n>=0)ctx.drawImage(tile.get(n),x,y);
  else if(labels){ctx.fillStyle=paper;ctx.fillRect(x,y,cell,cell);ctx.strokeStyle='#ccd2dc';ctx.strokeRect(x+.5,y+.5,cell-1,cell-1)}
 });
}
function convert(image){
 const scale=size/Math.max(image.naturalWidth,image.naturalHeight);
 const c=document.createElement('canvas');
 c.width=Math.max(1,Math.round(image.naturalWidth*scale));c.height=Math.max(1,Math.round(image.naturalHeight*scale));
 const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,c.width,c.height);
 return gridFromPixels(ctx.getImageData(0,0,c.width,c.height).data,c.width,c.height);
}
function render(){
 paint($('art'),grid,$('labels').checked,32);
 $('art').setAttribute('aria-label',(source?'上传图片':names[example])+'，'+grid.w+' × '+grid.h+' 格，'+grid.total+' 颗彩豆');
 $('dims').textContent=grid.w+' × '+grid.h+' 格　'+grid.total+' 颗　'+grid.counts.length+' 色';
 document.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===size));
 [...$('samples').children].forEach((b,i)=>b.setAttribute('aria-pressed',!source&&i===example));
}
function status(msg,bad=false){$('hint').textContent=msg;$('hint').classList.toggle('error',bad)}
function select(i){
 ++request;source=null;example=i;grid=motif(i,size);render();
 status('也可拖入 JPG、PNG 或 WebP 图片');
}
names.forEach((name,i)=>{
 const b=document.createElement('button'),c=document.createElement('canvas');
 b.setAttribute('aria-label','使用样图 '+name);b.title=name;paint(c,motif(i,40),false,8);b.append(c);b.onclick=()=>select(i);$('samples').append(b);
});
async function load(file){
 if(!file)return;
 const ticket=++request;
 let url;
 try{
  if(!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('请选择 JPG、PNG 或 WebP 图片。');
  if(file.size>16*1024*1024)throw Error('图片超过 16 MB，请压缩后重试。');
  status('正在生成图纸…');const img=new Image();url=URL.createObjectURL(file);img.src=url;
  try{await img.decode()}catch{throw Error('无法读取图片，请换一张重试。')}
  if(ticket!==request)return;
  const next=convert(img);source=img;grid=next;render();
  status('已生成图纸。可调整格数，或放大查看色号。');
  if(innerWidth<761&&document.body.dataset.plan==='a')document.querySelector('.workspace').scrollIntoView({block:'nearest'});
 }catch(e){if(ticket===request)status(e.message+' 仍显示上一张图。',true)}
 finally{if(url)URL.revokeObjectURL(url)}
}
$('choose').onclick=()=>$('file').click();
$('file').onchange=()=>{load($('file').files[0]);$('file').value=''};
window.ondragover=e=>{e.preventDefault();document.body.classList.add('drag')};
window.ondragleave=e=>{if(!e.relatedTarget)document.body.classList.remove('drag')};
window.ondrop=e=>{e.preventDefault();document.body.classList.remove('drag');load(e.dataTransfer.files[0])};
document.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{
 const old=size;size=+b.dataset.size;
 try{grid=source?convert(source):motif(example,size);render()}catch(e){size=old;status(e.message,true)}
});
$('labels').onchange=render;
$('expand').onclick=()=>{paint($('detail'),grid,true,32);$('zoom').showModal()};
$('list').onclick=()=>{
 $('inventory').replaceChildren();
 for(const [n,count] of grid.counts){
  const row=document.createElement('div');row.innerHTML='<i style="background:'+rgb(n)+'"></i><b>'+code(n)+'</b>'+rgb(n)+'<span>'+count+' 颗</span>';$('inventory').append(row);
 }
 $('sheet').showModal();
};
$('csv').onclick=()=>download(csvFor(grid),'text/csv;charset=utf-8','beads-'+grid.w+'x'+grid.h+'.csv');
function chart(g){
 const map=document.createElement('canvas');paint(map,g,true,36);
 const out=document.createElement('canvas');out.width=Math.max(map.width+80,870);
 const cols=Math.floor((out.width-64)/190);out.height=map.height+152+Math.ceil(g.counts.length/cols)*46;
 const ctx=out.getContext('2d');ctx.fillStyle=paper;ctx.fillRect(0,0,out.width,out.height);
 ctx.fillStyle=ink;ctx.font='bold 27px system-ui';ctx.fillText('豆格    /    '+g.w+' × '+g.h+' 格     '+g.total+' 颗     '+g.counts.length+' 色    ·    站内色号',40,53);
 ctx.drawImage(map,(out.width-map.width)/2,90);
 ctx.font='23px system-ui';
 g.counts.forEach(([n,c],i)=>{
  const x=40+i%cols*190,y=map.height+122+Math.floor(i/cols)*46;
  ctx.fillStyle=rgb(n);ctx.fillRect(x,y,28,28);ctx.strokeStyle=ink;ctx.strokeRect(x,y,28,28);
  ctx.fillStyle=ink;ctx.fillText(code(n)+'  × '+c,x+38,y+23);
 });
 return out;
}
$('save').onclick=()=>{
 const g=grid;chart(g).toBlob(b=>b?download(b,b.type,'beads-'+g.w+'x'+g.h+'.png'):status('导出失败，请减小格数并重试。',true),'image/png');
};
function adjust(){
 const inspect=document.body.dataset.plan==='b';
 document.querySelector('h1').innerHTML=inspect?'先看图纸，<br>再换成你的照片':'把照片拼成<br>一颗颗彩豆';
 document.querySelector('#choose span').textContent=inspect?'换成我的照片':'选择照片';
}
window.addEventListener('layoutchange',adjust);adjust();select(0);
