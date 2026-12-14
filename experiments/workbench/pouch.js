'use strict';
// Original, diagrammatic print studies. No manufacturing or environmental claims.
function illustration(i){
 const [sky,floor,stock,ink,trail,sun,brand,sub]=[
  ['#eedac0','#d7b990','#ed542d','#25271b','#a4251c','#ffdc64','Ridge','Whole bean coffee'],
  ['#d7dfba','#b4c690','#17382f','#ffefa1','#426c4c','#f7d455','Fern','Roasted almonds'],
  ['#efd6b3','#e2b490','#ffce33','#502717','#ef6238','#ffe9ba','Mio','Peach purée']
 ][i];
 const cut=i===2?'M-143,-182 L-48,-236 Q-20,-243 41,-239 L144,-200 L142,-170 Q116,-8 142,195 L149,222 Q0,255 -148,222 L-142,196 Q-119,0 -141,-171Z':i===1?'M-162,-228L161,-228 L155,-184 L148,-160 L154,194 L161,221 L139,237 L-147,237 L-161,216 L-153,-161 L-159,-181Z':'M-158,-234 Q0,-231 158,-234 L155,-182 L158,-175 Q132,20 154,169 L160,222 Q0,252 -160,222 L-152,168 Q-132,0 -158,-175 L-155,-182Z';
 const repeat=(count,draw)=>Array.from({length:count},(_,n)=>draw(n)).join('');
 const wave=(d,c,y)=>'<path d="'+d+' V280H-185Z" fill="'+c+'" transform="translate(0 '+y+')"/>';
 const land=i===0?
 '<circle cx="0" cy="19" r="83" fill="'+sun+'"/>'+
 wave('M-185 12L-120 -10L-42 47L32 14L110 49L185 8','#ed812d',0)+
 wave('M-185 15L-105 57L-59 27L48 81L140 15L185 32',trail,14)+
 wave('M-185 118Q-94 54 13 112T185 83',ink,0)+
 repeat(16,n=>'<path d="M-190 '+(129+n*8)+' Q-71 '+(78+n*6)+' 19 '+(127+n*6)+' T190 '+(97+n*7)+'" stroke="'+stock+'" fill="none" stroke-width="1.3"/>'):
 i===1?'<circle cy="41" r="95" fill="'+sun+'"/>'+repeat(16,n=>'<path d="M0 90 Q-8 -91 35 -72 Q80 -41 0 90Z" transform="rotate('+n*22.5+' 0 90)" fill="'+(n%2?stock:trail)+'" stroke="'+ink+'" stroke-width="1.1"/>'):
 '<path fill="#618143" d="M0 6Q-14 -78 100 -70Q72 1 0 6"/><ellipse rx="108" ry="96" cy="88" fill="'+trail+'"/><path fill="#ffa477" d="M10 5 Q-50 -20 -79 36T-65 139Q-79 50 10 5"/><ellipse cx="39" cy="86" rx="62" ry="82" fill="#ff8955"/><path stroke="'+ink+'" fill="none" stroke-width="3" d="M4 6Q60 55 5 148"/>';
 const grad=(id,stops,vertical=false)=>'<linearGradient id="'+id+'" '+(vertical?'x1="0" x2="0" y1="0" y2="1"':'')+'>'+stops.map(([pos,c,a])=>'<stop offset="'+pos+'%" stop-color="'+c+'" stop-opacity="'+a+'"/>').join('')+'</linearGradient>';
 const light=grad('gleam',[[0,'black',.23],[3,'white',.3],[5,'black',.14],[10,'white',.16],[20,'white',.05],[32,'white',.12],[55,'white',0],[76,'black',.08],[89,'black',.21],[93,'white',.1],[96,'black',.2],[99,'white',.25],[100,'black',.24]]);
 const seam=grad('crimp',[[0,'black',.22],[20,'white',.34],[47,'black',.18],[80,'white',.18],[100,'black',.09]],true);
 const finish=grad('finish',[[0,'white',.12],[7,'black',.08],[13,'white',.16],[23,'white',0],[75,'black',0],[93,'black',.09],[97,'white',.1],[100,'black',.14]],true);
 const cap=i===2?'<path d="M-28 -230v-38h56v38" fill="#fcfbe7"/><rect x="-39" y="-285" width="78" height="48" rx="7" fill="'+ink+'"/>'+repeat(12,n=>'<path d="M'+(n*6-33)+' -280v40" stroke="#ffffff" opacity=".22" stroke-width="2"/>'):'';
 return '<svg viewBox="0 0 650 630" role="img" aria-label="'+brand+' 包装概念插画" xmlns="http://www.w3.org/2000/svg">'+
 '<defs><clipPath id="bag"><path d="'+cut+'"/></clipPath>'+light+seam+finish+
 '<filter id="soft"><feGaussianBlur stdDeviation="13"/></filter><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs>'+
 '<rect x="-1200" y="-1200" width="3000" height="3000" fill="'+sky+'"/>'+
 '<path d="M-700 170L1100 465V1200H-700Z" fill="'+floor+'"/><path d="M-300 -200L85 -200L815 655L590 744Z" fill="#fff5d7" opacity=".37" filter="url(#soft)"/>'+
 '<ellipse cx="382" cy="540" rx="192" ry="25" fill="#311a0a" opacity=".38" filter="url(#soft)"/>'+
 '<path d="M173 528L525 374L800 520L478 557Z" fill="#39221b" opacity=".22" filter="url(#soft)"/>'+
 '<g transform="translate(318 '+(i===2?324:304)+') rotate('+(i===1?5:-6)+')">'+cap+
 '<g clip-path="url(#bag)"><rect x="-165" y="-247" width="330" height="510" fill="'+stock+'"/>'+land+
 '<g text-anchor="middle" fill="'+ink+'" font-family="Georgia,serif"><text y="-105" font-size="78" font-weight="bold" letter-spacing="-4">'+brand+'</text><text y="-69" font-family="Arial,sans-serif" font-size="15" font-weight="bold" letter-spacing="1">'+sub+'</text></g>'+
 '<path d="M-164 -202H164M-164 -172H164" stroke="#0a0603" opacity=".18" stroke-width="2"/>'+
 '<rect x="-165" y="-170" width="330" height="12" fill="url(#crimp)"/>'+
 repeat(8,n=>'<path d="M-166 '+(-227+n*2.2)+'H166M-164 '+(215+n*2.2)+'H164" stroke="#211709" opacity=".13"/>')+
 '<path d="M-154 -168L-109 -74L-136 -154L-145 -88L-138 0L-124 137L-155 202L-90 162L-151 223H-180V-168" fill="#000" opacity=".08"/>'+
 '<path d="M153 -163L127 -122L147 -138L124 -20L143 8L143 190L83 128L122 174L145 221H166V-163" fill="#090909" opacity=".1"/>'+
 '<rect x="-165" y="-247" width="330" height="500" fill="url(#gleam)"/><rect x="-165" y="-247" width="330" height="500" fill="url(#finish)"/>'+
 '<path d="M-155 203Q-60 220 155 206" stroke="white" opacity=".2" stroke-width="3" fill="none"/></g>'+
 '<path d="'+cut+'" fill="none" stroke="#32180e" stroke-width="1.2" opacity=".24"/></g>'+
 '<rect x="-900" y="-400" width="2500" height="1500" filter="url(#grain)" opacity=".085" style="mix-blend-mode:multiply"/></svg>';
}
