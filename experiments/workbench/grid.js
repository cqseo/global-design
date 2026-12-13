'use strict';
// Factory palette is deliberately proprietary to this demo. Codes are not vendor matches.
const palette = ('22223c 514259 90405a d53542 fb6342 f38a30 ffb84a ffe772 fff7d8 ffffff '+
 'ebc0af ff919b e64984 6a438b 9753c2 be9aed 334397 3861ce 4ba7e0 87d9ec '+
 'b6efee 124b59 118b81 52bc95 98da64 b6b04a 914933 c77e53 73758b a9abb7 '+
 '4b302d d0d6e0 182646 c3e7ff a9b7d8 e7bb88').split(' ').map(s=>[0,2,4].map(i=>parseInt(s.slice(i,i+2),16)));
function code(n){return String.fromCharCode(65+Math.floor(n/9))+(n%9+1)}
function rgb(n){return '#'+palette[n].map(i=>i.toString(16).padStart(2,'0')).join('')}
function closest(r,g,b){
 let dist=Infinity,choice=0;
 palette.forEach(([x,y,z],i)=>{
  const d=2*(x-r)**2+3*(y-g)**2+1.5*(z-b)**2;
  if(d<dist){choice=i;dist=d}
 });
 return choice;
}
function gridFromPixels(bytes,w,h){
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>128||h>128||bytes.length!==w*h*4)throw Error('尺寸无效');
 const pixels=Array.from({length:w*h},(_,i)=>bytes[4*i+3]<100?-1:closest(...bytes.subarray(4*i,4*i+3)));
 return summarize(pixels,w,h);
}
function summarize(pixels,w,h){
 const counts=new Map();
 for(const i of pixels)if(i!==-1)counts.set(i,(counts.get(i)||0)+1);
 const total=Array.from(counts.values()).reduce((s,n)=>s+n,0);
 if(total===0)throw Error('这张图完全透明，请换一张图。');
 return {pixels,w,h,total,counts:[...counts].sort((a,b)=>b[1]-a[1])};
}
function csvFor(g){
 const rows=Array.from({length:g.h},(_,y)=>g.pixels.slice(y*g.w,(y+1)*g.w).map(i=>i<0?'':code(i)).join(','));
 return '\ufeff'+rows.join('\r\n')+'\r\n';
}
// Hand-drawn integer sprites. The unfilled squares really are empty.
function motif(which,size){
 const inside=(x,y,p)=>{
  let yes=false;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[c,d]=p[j];
   if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)yes=!yes;
  }
  return yes;
 };
 function pixel(x,y){
  const disk=(u,v,a,b=a)=>((x-u)/a)**2+((y-v)/b)**2<=1;
  const poly=(...p)=>inside(x,y,p);
  const star=(u,v,r)=>Math.abs(x-u)+Math.abs(y-v)<=r&&(x===u||y===v||r>=4&&Math.abs(x-u)+Math.abs(y-v)<3);
  if(which===1){
   let c=disk(20,20,19)?21:-1;
   if(disk(20,20,18))c=23;
   if(disk(20,20,17))c=22;
   if(star(10,11,3)||star(30,25,3)||star(11,27,2))c=7;
   if(poly([18,9],[21,10],[24,23],[20,24]))c=21;
   if(disk(24,11,6,3))c=24;
   const d=Math.hypot(x-20,y-21);
   const angle=Math.atan2(y-21,x-20);
   const edge=11+1.8*Math.cos(8*angle);
   if(d<=edge+1)c=0;
   if(d<=edge)c=y>25?35:9;
   if(disk(20,21,7))c=0;
   if(disk(20,21,6))c=y>23?6:7;
   if(disk(18,20,1,1.8)||disk(22,20,1,1.8)||y===24&&x>=19&&x<=21||y===23&&Math.abs(x-20)===2)c=0;
   return c;
  }
  if(which===2){
   let c=disk(20,20,19)?0:-1;
   if(disk(20,20,18))c=16;
   if(star(11,10,3)||star(30,13,2)||star(23,34,2))c=9;
   const u=(x-20)*.924-(y-20)*.382,v=(x-20)*.382+(y-20)*.924;
   const ring=(u/20)**2+(v/5.4)**2;
   if(ring<1&&ring>.47)c=10;
   if(disk(20,20,12))c=0;
   if(disk(20,20,11))c=v< -6?9:v< -3?7:v<0?6:v<4?4:v<7?3:2;
   if(ring<1&&ring>.47&&v>0)c=8;
   return c;
  }
  // Ginger cat on a field of blue, with a red scarf.
  let c=disk(19.5,19.5,19.6)?17:-1;
  if(disk(19.5,19.5,18.6))c=y>24?19:18;
  if(c!==-1&&(star(6,16,3)||star(31,8,2)||star(34,24,2)||star(15,4,2)))c=7;
  if(c!==-1&&(disk(5,25,5,2)||disk(3,23,3,2)||disk(34,18,4,2)))c=9;
  if(disk(19.5,19.5,19)&&(disk(19,37,11,9)))c=0;
  if(disk(19.5,19.5,18)&&(disk(19,37,9,8)))c=8;
  if(poly([9,25],[30,25],[26,33],[18,36],[11,32]))c=0;
  if(poly([11,26],[29,26],[25,32],[18,34],[12,31]))c=3;
  const head=disk(20,21,13.7,10.4)||poly([7,20],[8,5],[17,12],[23,12],[32,5],[33,21]);
  const inner=disk(20,21,12.4,9)||poly([9,18],[9,7],[17,13],[23,13],[31,7],[31,19]);
  if(head)c=0;
  if(inner){
   c=6;
   if(poly([10,15],[10,9],[15,14])||poly([30,15],[30,9],[25,14]))c=11;
   if((Math.abs(x-20)<2&&y<=16)||(Math.abs(x-20)===4&&y<=15))c=5;
   if(y>=25||disk(17,25,4)||disk(23,25,4)||disk(20,21,1.6,2.4))c=8;
   if((x<12||x>28)&&(y===19||y===21))c=5;
   if(disk(15,20,1.5,2.4)||disk(25,20,1.5,2.4))c=0;
   if((x===15||x===25)&&y===19)c=9;
   if(disk(12,23,1.9,1.1)||disk(28,23,1.9,1.1))c=11;
   if(y===22&&Math.abs(x-20)<2||y===23&&x===20||y===24&&[18,19,21,22].includes(x)||y===23&&[17,23].includes(x))c=0;
  }
  if((y===24||y===26)&&(x>=5&&x<=10||x>=30&&x<=35))c=0;
  return c;
 }
 return summarize(Array.from({length:size*size},(_,i)=>pixel(Math.floor((i%size+.5)*40/size),Math.floor((Math.floor(i/size)+.5)*40/size))),size,size);
}
