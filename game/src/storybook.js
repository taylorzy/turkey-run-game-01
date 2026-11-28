// A2 storybook materials and silhouettes, ported from the approved local concept.
// Rendering only: this module never receives or mutates the simulation.
export function createStorybook(c){
const A=true,B=false,C=false; // Only the approved A2 art direction is shipped.
const P=A?{grass:'#687c35',light:'#a9ad45',path:'#deb47b',ink:'#4c3027',wood:'#c88d50',roof:'#ac3e27',leaf:['#8b2930','#c4402b','#e66b22','#ef9e22','#f9c442'],ui:'#fff0cf',dark:'#4b4930'}:B?{grass:'#84986a',light:'#a1b684',path:'#c9b28f',ink:'#453b31',wood:'#bd976f',roof:'#a44e37',leaf:['#a95b31','#c97a37','#df9b45','#e8b45e','#edd29a'],ui:'#f1e6d3',dark:'#344a44'}:{grass:'#5c9972',light:'#82b97d',path:'#f4cf91',ink:'#253f47',wood:'#edbf81',roof:'#c94f35',leaf:['#a73b38','#d35138','#ed813b','#ffb343','#ffd66b'],ui:'#f6eedc',dark:'#203e4a'};
let seed=1847;function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
const TAU=Math.PI*2;
function path(pts){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));}
function line(pts,col,w=1){path(pts);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function poly(pts,col,stroke=null,w=1){path(pts);c.closePath();c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function box(x,y,w,h,col,r=0,stroke=null,lw=1){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
function el(x,y,rx,ry,col,rot=0,stroke=null,lw=1){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
function text(t,x,y,s,col=P.ink,align='left',font='Arial',weight=600){c.font=`${weight} ${s}px ${font}`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y);}
function grad(x,y,r,inner,outer){const g=c.createRadialGradient(x-r*.32,y-r*.38,r*.04,x,y,r);g.addColorStop(0,inner);g.addColorStop(1,outer);return g;}
function at(x,y,s,fn){c.save();c.translate(x,y);c.scale(s,s);fn();c.restore();}
function shadow(x,y,rx,ry){c.save();if(B){c.shadowColor='#26342d55';c.shadowBlur=10;}el(x+11,y+7,rx,ry,B?'#26342d40':'#293a2855',.12);c.restore();}
function label(t,x,y,w=100){box(x-w/2,y-9,w,18,B?'#f9eedb':A?'#f8dfaa':'#23414ae8',A?2:6);text(t,x,y,8,C?'#fff0c6':P.ink,'center','Arial',700);}
function leaf(x,y,s,col,angle=0){at(x,y,s,()=>{c.rotate(angle);poly([[0,-6],[3,-2],[6,-3],[5,1],[7,3],[2,5],[0,8],[-2,5],[-6,3],[-4,0],[-5,-3],[-1,-2]],col);if(A)line([[0,-4],[0,9]],'#70502970',.55);});}
function pumpkin(x,y,s=1,turn=0){at(x,y,s,()=>{shadow(0,0,22,6);if(C){el(0,-14,23,19,'#f17b2e',0,P.ink,2);for(const xx of [-10,0,10])el(xx,-14,7,17,xx<0?'#ffa93e':'#e96c2c');line([[-14,-23],[-8,-27],[0,-28]],'#ffe090',3);}else{for(let i=-2;i<=2;i++)el(i*7,-15,10-Math.abs(i),18-Math.abs(i)*2,grad(i*7,-15,22,'#ffb844',['#9b3620','#d45216','#f78616','#e66719','#a83e20'][i+2]),Math.sin(turn)*.08);if(A)for(let i=0;i<16;i++)el(Math.sin(i*2.4)*16,-6-(i*7%23),.7,1.2,'#ffdc8145');}line([[0,-32],[2,-40],[7,-42]],'#526645',5);line([[2,-35],[10,-37],[15,-33],[10,-29]],'#849047',1.5);});}
function wood(x,y,w,h,col=P.wood){box(x,y,w,h,col,1,C?P.ink:null,C?2:1);for(let xx=x+7;xx<x+w;xx+=B?18:23){line([[xx,y+1],[xx,y+h-1]],'#62412e40',1);line([[xx+2,y+2],[xx+2,y+h-2]],'#ffe5b54a',1);for(let j=0;j<(A?4:2);j++){let yy=y+rnd()*h;line([[xx+4,yy],[Math.min(xx+15,x+w),yy-1]],'#79513b35',.7);if(j===0&&w>30){el(xx+8,yy,2.2,.9,'#8a5d3c35');line([[xx+2,yy+2],[Math.min(xx+16,x+w),yy+1]],'#f9d79c30',.7);}}}}
function fence(x,y,w){shadow(x+w/2,y,w*.6,5);for(const yy of [y-21,y-8]){box(x,yy,w,6,B?'#987554':'#a87a4d',1,C?P.ink:null,1.4);line([[x,yy],[x+w,yy]],'#e7be81',1.3);}for(let xx=x;xx<=x+w;xx+=27){poly([[xx-4,y+3],[xx-4,y-34],[xx,y-40],[xx+5,y-34],[xx+5,y+3]],B?'#b9946a':'#815b3e',C?P.ink:null,1.5);line([[xx-2,y-32],[xx-2,y]],'#d7ae75',1.5);}}
function room(x,y,w,h,name,shed=false){
shadow(x+w*.55,y+h-2,w*.54,16);poly([[x,y+h-2],[x+w,y+h-2],[x+w+6,y+h+7],[x+6,y+h+7]],'#885a3a');
if(B){poly([[x,y+h],[x+w,y+h],[x+w+12,y+h+13],[x+12,y+h+13]],'#866345');poly([[x+w,y],[x+w+12,y+10],[x+w+12,y+h+13],[x+w,y+h]],'#7b5c44');}
wood(x,y,w,h,B?'#cdac82':A?'#cda16a':'#e6ba7f');
if(A){for(let i=0;i<120;i++){let xx=x+rnd()*w,yy=y+rnd()*h;line([[xx,yy],[xx+4,yy+1]],'#fff2bd25',.7);}}
const wall=B?43:C?33:26;
wood(x,y-wall,w,wall,B?'#e1c5a0':A?'#aa653b':'#bf7952');
if(B){
poly([[x,y-wall],[x-8,y-wall-8],[x+w+5,y-wall-8],[x+w,y-wall]],'#f4ddb8');
// Actual wall-height shading and exposed miniature wall cross sections.
const ao=c.createLinearGradient(0,y,0,y+38);ao.addColorStop(0,'#513a3166');ao.addColorStop(1,'#513a3100');box(x+2,y,w-4,38,ao);
function side(sx,a,b){poly([[sx,a-20],[sx+10,a-12],[sx+10,b],[sx,b-8]],'#9e7957');poly([[sx,a-20],[sx-5,a-25],[sx-5,b-13],[sx,b-8]],'#d6b78c');poly([[sx-5,a-25],[sx+5,a-18],[sx+10,a-12],[sx,a-20]],'#f2ddba');line([[sx+1,a-15],[sx+1,b-10]],'#f5d7a850',1);poly([[sx+10,a-12],[sx+28,a+3],[sx+28,b+7],[sx+10,b]],'#4d40341f');}
if(x===736){side(x, y, y+54);side(x,y+150,y+h);side(x+w-10,y,y+h);}else{side(x,y,y+h);side(x+w-6,y,y+(shed?33:106));side(x+w-6,y+(shed?93:164),y+h);}
for(let xx=x+14;xx<x+w;xx+=21){el(xx,y+8,1,1,'#674b3c80');el(xx,y+h-9,1,1,'#674b3c80');}
}
line([[x+1,y+h-1],[x+w-1,y+h-1]],'#f1c888',2);
if(A){const shade=c.createLinearGradient(0,y,0,y+36);shade.addColorStop(0,'#5c342746');shade.addColorStop(1,'#5c342700');box(x,y,w,36,shade);line([[x+2,y],[x+2,y+h]],'#edc18b',2);}
// Rear roof stays above the play floor: cutaway architecture, unchanged footprints.
const ry=y-wall-5, rise=B?42:A?48:53;
poly([[x-10,ry],[x+w*.48,ry-rise],[x+w+12,ry],[x+w+7,ry+12],[x-7,ry+12]],'#624335',C?P.ink:null,2);
poly([[x-12,ry],[x+w*.48,ry-rise],[x+w+13,ry],[x+w,ry+3],[x,ry+3]],shed?(C?'#427582':'#526b3d'):P.roof,C?P.ink:null,2);
poly([[x+w*.48,ry-rise+1],[x+w+10,ry],[x+w,ry+3],[x+w*.48,ry-rise+7]],'#5b2e2330');line([[x-10,ry+4],[x+w+10,ry+4]],'#efab6f80',1.5);
if(B){poly([[x+w*.48,ry-rise],[x+w+13,ry],[x+w+13,ry+7],[x+w*.48,ry-rise+5]],'#773c32');}
for(let i=0;i<6;i++){const yy=ry-i*7,dx=(i*7/rise)*w*.5;line([[x+dx-5,yy],[x+w-dx+5,yy]],A?'#f0a76c90':B?'#e5a07780':'#f3915f',B?2:1.4);for(let xx=x+dx+10;xx<x+w-dx;xx+=27)line([[xx,yy],[xx+5,yy+5]],'#633a2e55',1);}
const signW=name.length>22?218:152;
box(x+w*.5-signW/2,ry+3,signW,24,A?'#fbe4ae':B?'#f4e7cf':'#fff1ce',B?1:5,C?P.ink:'#906444',C?2:1);
text(name,x+w*.5,ry+15,10,P.ink,'center',A?'Georgia':'Arial',700);
}
function tree(x,y,s,index){at(x,y,s,()=>{
shadow(3,3,48,13);
const families=[
 ['#7c2830','#a9322d','#d54a29','#ef7d2e','#ffae43'],
 ['#8c3423','#bb461c','#e76d1e','#f79b27','#ffd05b'],
 ['#7e4821','#b97618','#e9a822','#f7c83d','#ffe077'],
 ['#7b2b2d','#ab332c','#d44b25','#ed8028','#f9b44a'],
 ['#732b30','#a82e2c','#d44329','#e76d25','#f5a13b'],
 ['#97531c','#be771d','#e7a128','#f8be38','#ffdb69'],
 ['#6f252e','#a52c31','#cb4230','#e56b2b','#f4a83c']];
const col=families[index];
if(A){line([[0,2],[0,-52],[-10,-88]],'#624329',10);line([[0,-36],[27,-70]],'#624329',6);line([[0,-45],[-30,-67]],'#624329',6);line([[-2,0],[-4,-51]],'#cb9250',2);
// Organic overlapping leaf masses: shade lower/right, sunlit upper/left.
for(let i=0;i<150;i++){const a=rnd()*TAU,r=Math.sqrt(rnd())*51,xx=Math.cos(a)*r,yy=-84+Math.sin(a)*r*.72;
 const lit=Math.max(0,Math.min(4,Math.floor(2.1-xx/45-(yy+84)/30+rnd()*1.3)));
 el(xx,yy,7+rnd()*9,5+rnd()*8,col[lit],rnd());}
for(let i=0;i<140;i++){let xx=(rnd()-.5)*88,yy=-84+(rnd()-.5)*55;
 const lit=Math.max(0,Math.min(4,Math.floor(2.3-xx/40-(yy+84)/28+rnd()*1.5)));
 leaf(xx,yy,.35+rnd()*.65,col[lit],rnd()*6);}
line([[0,-41],[-12,-70],[-29,-80]],'#723b2b80',2);
}else if(B){line([[0,0],[1,-74]],'#8d6c4c',11);line([[0,-42],[-20,-66]],'#8d6c4c',6);for(const [xx,yy,r,k] of [[-28,-76,28,1],[27,-76,29,2],[0,-98,35,3],[-8,-68,29,2],[25,-101,20,3]]){c.save();c.shadowColor='#68472845';c.shadowBlur=5;el(xx,yy,r,r*.82,grad(xx,yy,r,col[Math.min(4,k+1)],col[k-1]));c.restore();for(let i=0;i<95;i++){const a=rnd()*TAU,rr=Math.sqrt(rnd())*r*.92;el(xx+Math.cos(a)*rr,yy+Math.sin(a)*rr*.82,.65,.5,i%2?'#fff1bf35':'#76543425');}}}
else{line([[0,2],[1,-70]],P.ink,13);line([[0,-4],[1,-69]],'#b67543',7);line([[0,-40],[-24,-67]],P.ink,7);const pts=[[-48,-71],[-39,-102],[-18,-111],[-5,-130],[20,-117],[39,-108],[50,-78],[30,-55],[-5,-48],[-34,-54]];poly(pts,col[2],P.ink,2.5);poly([[-39,-102],[-18,-111],[-5,-130],[20,-117],[27,-94],[-10,-79],[-48,-71]],col[4]);poly([[-10,-79],[27,-94],[50,-78],[30,-55],[-5,-48]],col[1]);for(let i=0;i<15;i++)leaf((rnd()-.5)*65,-70-rnd()*36,.5,col[3],rnd()*6);}
for(let i=0;i<14;i++)leaf((rnd()-.5)*86,2+rnd()*15,.45+rnd()*.35,col[i%5],rnd()*6);
});}
function hay(x,y,w,h){shadow(x+w/2,y+h,w*.55,8);box(x,y,w,h,B?grad(x+w/2,y+h/2,w,'#f5dba0','#b9904e'):'#d9ad54',5,C?P.ink:null,2);poly([[x,y],[x+7,y-8],[x+w+3,y-8],[x+w,y]],'#f8d981');for(let i=0;i<50;i++){let xx=x+rnd()*w,yy=y+rnd()*h;line([[xx,yy],[xx+2,Math.min(y+h-2,yy+8)]],'#9b783940',.8);}for(let xx of [x+w*.22,x+w*.76])line([[xx,y-7],[xx-3,y+h-1]],'#81633d',3);}
function crate(x,y){seed=580;shadow(x,y,25,7);if(B)poly([[x+20,y-36],[x+27,y-43],[x+27,y-7],[x+20,y]],'#79553c');wood(x-20,y-36,40,36,'#ba8955');poly([[x-20,y-36],[x-13,y-43],[x+27,y-43],[x+20,y-36]],'#e5bc7d');line([[x-17,y-33],[x+17,y-3]],'#efd098',5);line([[x+17,y-33],[x-17,y-3]],'#efd098',5);for(const dx of [-15,15])for(const yy of [-30,-5])el(x+dx,y+yy,1,1,P.ink);}
function plate(x,y,t,active=false){shadow(x,y,28,8);el(x,y+3,26,12,'#53402b');el(x,y,26,12,B?grad(x,y,30,'#ead4a2','#a78c58'):'#edb64a',0,C?P.ink:null,2);el(x,y,18,7,active?'#91ac54':'#725a30');line([[x-12,y-4],[x+12,y-4]],'#f8dda0',1);label(t,x,y+23,t==='COUNTERWEIGHT'?103:58);}
function bucket(x,y){shadow(x,y,17,6);poly([[x-15,y-25],[x+15,y-25],[x+10,y],[x-10,y]],B?grad(x,y-13,25,'#e0e3d9','#737f7c'):'#5e959a',C?P.ink:'#637a74',2);el(x,y-25,15,5,'#d9e5d5',0,'#57716b',1);el(x,y-25,11,3,'#476566');line([[x-13,y-22],[x-13,y-39],[x+12,y-39],[x+13,y-22]],'#596763',2);line([[x-6,y-19],[x-5,y-5]],'#eff2d5',2);}
function turkey(x,y,time=0,face=1,scale=1,peck=0,moving=false){at(x,y,scale,()=>{
c.scale(face,1);
shadow(0,0,24,8);c.translate(0,moving?Math.sin(time*15)*1.8:Math.sin(time*3)*.65);
if(A){for(let i=0;i<9;i++){let a=-2.9+i*.21;const xx=-10+Math.cos(a)*23,yy=-18+Math.sin(a)*24;el(xx,yy,7,22,'#4e2b29',a-1.6);el(xx-2,yy-7,5,13,i%2?'#cb6b28':'#f0ae42',a-1.6);for(let j=-2;j<3;j++)line([[xx-3,yy+j*3],[xx+3,yy+j*3-1]],'#f5d99c70',.7);}}
else if(B){for(let i=0;i<7;i++){const a=-2.7+i*.23,xx=-10+Math.cos(a)*22,yy=-21+Math.sin(a)*24;el(xx,yy,8,21,grad(xx,yy,22,'#e2b367','#814b30'),a-1.6);el(xx-2,yy-8,5,7,'#e5c380',a-1.6);}}
else{for(let i=0;i<6;i++){const a=-2.8+i*.25,xx=-11+Math.cos(a)*23,yy=-21+Math.sin(a)*24;el(xx,yy,9,23,'#b66334',a-1.6,P.ink,2);el(xx-2,yy-9,6,9,'#ffd986',a-1.6);}}
for(const dx of [-8,8]){const step=moving?Math.sin(time*15)*(dx<0?4:-4):0;line([[dx,-10],[dx+step,0],[dx+step+6,2]],'#f6bd54',3);}
el(0,-22,19,21,B?grad(0,-22,25,'#bc8b5a','#6b4b38'):C?'#78463a':'#603125',-.25,C?P.ink:null,2);
el(-3,-23,14,10,B?grad(-3,-23,17,'#deb27b','#997045'):C?'#df9548':'#ce7e2b',.35);
if(A)for(let i=0;i<4;i++)line([[-13+i*4,-26],[-8+i*4,-20]],'#efd39b',1);
c.save();if(peck){c.translate(9,4);c.rotate(.2);}
line([[11,-27],[15,-43]],C?'#49b5b8':'#218e9c',11);el(16,-47,C?12:10,13,B?grad(16,-47,15,'#c7dacf','#69978c'):C?'#72d3cc':'#5ec2c3',-.12,C?P.ink:null,1.5);
poly([[25,-46],[38,-41],[25,-37]],'#ffc45c',C?P.ink:null,1.5);el(24,-32,4,9,'#d92e35',-.2);
el(21,-49,4.5,5.4,'#fff8dd');el(23,-49,2,3,P.ink);el(23,-50,0.8,1,'white');line([[17,-57],[25,-55]],P.ink,2);
el(20,-59,4,4,'#e23939');c.restore();if(C){line([[-10,-34],[-3,-37],[1,-37]],'#ffe6aa',2);line([[9,-12],[13,-17]],'#f4b76b',2);}
});}
function farmer(x,y,time=0,state='patrol'){at(x,y,1,()=>{shadow(0,0,24,8);const outline=C?P.ink:null;
const stride=Math.sin(time*(state==='chase'?13:7))*5;line([[-8,-24],[-11+stride,-4],[-19+stride,-3]],P.ink,9);line([[9,-24],[10-stride,-3],[18-stride,-3]],P.ink,9);
box(-18,-61,36,39,B?grad(0,-45,30,'#c9845e','#985138'):'#b54d30',9,outline,2);for(let i=0;i<4;i++)line([[-16,-54+i*8],[16,-54+i*8]],'#edb47580',2);for(const dx of [-10,3,12])line([[dx,-58],[dx,-24]],'#5c3e3a50',2);
box(-12,-37,25,18,'#2f6478',4,outline,1.5);line([[-11,-56],[-9,-24],[9,-24],[11,-56]],'#4c8c9d',5);for(const dx of [-9,9])el(dx,-33,1.8,1.8,'#f8d47b');
el(0,-72,15,18,B?grad(0,-72,20,'#ffe3b5','#c49263'):'#edbd88',0,outline,1.5);el(3,-65,15,8,'#f4dfb0');el(0,-72,5,4,'#d59b69');el(-6,-77,1.6,2,P.ink);el(7,-77,1.6,2,P.ink);line([[-9,-83],[-3,-82]],P.ink,2);line([[4,-82],[10,-84]],P.ink,2);
el(0,-88,28,7,'#6b5c39',-.05,outline,2);box(-17,-109,34,22,B?grad(0,-98,30,'#c6b077','#7f754e'):'#737536',7,outline,2);box(-16,-92,33,5,'#536047',1);leaf(12,-100,.7,'#eab452',.5);
line([[-19,-51],[-28,-30]],'#e4b17e',8);line([[19,-51],[27,-31]],'#e4b17e',8);box(22,-32,13,20,'#4f5c4e',3,outline,1);box(25,-28,7,11,'#ffe1a0',2);});}

function background(){
seed=1847;
// Ground and immutable path geometry.
box(0,0,1200,800,B?'#e9e1d3':P.ui);
c.save();box(0,88,1200,642,P.grass);
if(B){box(16,110,1168,606,'#596a47',18);box(16,102,1168,603,'#a8b78a',18);box(24,108,1152,590,P.grass,14);}
let gg=c.createLinearGradient(0,90,1000,720);gg.addColorStop(0,A?'#f4cb6525':C?'#b5d58470':'#d1dcb130');gg.addColorStop(1,A?'#263d2c35':C?'#1e697442':'#4d644c20');box(0,88,1200,642,gg);
const paths=[[[170,350],[370,410],[635,445],[1000,400],[1100,590],[1170,590]],[[370,410],[365,575],[630,620],[780,575],[1100,590]],[[645,440],[680,270],[800,235],[1030,230]]];
paths.forEach((p,i)=>{line(p,B?'#66734d':A?'#8e8b4c':'#4d8057',[103,80,75][i]);line(p,P.path,[91,70,65][i]);if(B)line(p,'#e3ccaa50',[76,56,53][i]);});
for(const [pi,p] of paths.entries())for(let j=1;j<p.length;j++){const a=p[j-1],b=p[j],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);for(let d=8;d<len;d+=7){const t=d/len;for(const side of [-1,1]){const edge=([45.5,35,32.5][pi]+(rnd()-.5)*8)*side,xx=a[0]+dx*t-dy/len*edge,yy=a[1]+dy*t+dx/len*edge;el(xx,yy,1.5+rnd()*3,.8+rnd(),rnd()>.4?'#d6ac70':'#8f8a46',rnd()*3);}}}
for(let i=0;i<(A?4300:B?2700:1100);i++){let x=rnd()*1200,y=100+rnd()*625;el(x,y,.4+rnd()*1.5,.4,A?'#e2c77826':B?'#273e251b':'#d4ec9d25',rnd()*3);}
if(A){for(let i=0;i<160;i++){const x=rnd()*1200,y=110+rnd()*600;line([[x,y],[x+2,y-4]],'#40592d25',.6);}}
// A2: textured grass margins and cast foliage shadows; clear lanes stay quiet.
function distSeg(x,y,a,b){const vx=b[0]-a[0],vy=b[1]-a[1],q=Math.max(0,Math.min(1,((x-a[0])*vx+(y-a[1])*vy)/(vx*vx+vy*vy)));return Math.hypot(x-a[0]-q*vx,y-a[1]-q*vy);}
function quiet(x,y){if((x>52&&x<320&&y>110&&y<400)||(x>720&&y<375)||(x<325&&y>440)||(x>620&&y>470))return false;
if([[430,290,95,60],[565,390,100,70],[945,430,105,75],[410,610,110,65]].some(([a,b,w,h])=>x>a-10&&x<a+w+10&&y>b-15&&y<b+h))return false;
return !paths.some((p,i)=>p.slice(1).some((b,j)=>distSeg(x,y,p[j],b)<[56,46,43][i]));}
for(let i=0;i<2200;i++){const x=rnd()*1200,y=110+rnd()*610;if(!quiet(x,y))continue;const h=2+rnd()*5;line([[x,y],[x-1,y-h]],i%3?'#b7b95a52':'#344d2b5e',.7);if(i%8===0)leaf(x,y,.25+rnd()*.25,P.leaf[i%5],rnd()*6);}
for(const [x,y,r] of [[30,210,50],[355,201,50],[582,170,42],[1165,230,50],[37,620,55],[570,706,42]]){
 c.save();c.translate(x+27,y+6);c.rotate(.34);const sh=c.createRadialGradient(10,0,4,10,0,r);sh.addColorStop(0,'#24371e38');sh.addColorStop(1,'#24371e00');el(10,0,r,r*.42,sh);c.restore();}
// Creek, crop rows and all three cutaway buildings.
const creek=[[925,470],[939,528],[943,580],[972,666],[1020,715]];
line(creek,B?'#6f6953':'#54755e',27);line(creek,B?'#659b9d':'#6db6b3',16);line(creek,'#d7e6ba90',3);
for(let i=0;i<17;i++)line([[930+i*2.3,486+i*11],[938+i*2.3,485+i*11]],'#e2eee0aa',1);
for(let x=650;x<910;x+=44){line([[x,487],[x+20,650]],B?'#705842':C?'#735741':'#796642',19);line([[x-3,490],[x+17,647]],'#ba976345',3);for(let y=507;y<660;y+=31){line([[x+5,y],[x-6,y-10]],'#607845',3);el(x-4,y-10,8,3,'#8b9b4e',.6);el(x+10,y-7,8,3,'#9ba452',-.7);}}
room(68,188,228,197,'01 / THE COOP');room(736,160,354,198,'02 / THANKSGIVING KITCHEN');room(86,497,220,174,'THE TOOL SHED',true);
// Kitchen: rack, pie counter, hanging key, oven, danger zones, pumpkin trigger.
for(let i=0;i<5;i++)line([[827+i*17,165],[827+i*17,189]],'#504c40',2);
wood(810,177,95,33,'#987044');box(805,169,105,13,'#e5c595',3);
wood(915,171,40,36);box(911,166,49,9,'#e7c99f',2);box(917,176,34,23,'#f2dfbf');for(let i=0;i<5;i++){line([[920+i*7,178],[920+i*7,198]],'#c06a5055',2);line([[918,179+i*4],[950,179+i*4]],'#c06a5055',2);}el(935,169,15,7,'#9a5732');el(935,167,13,5,'#e6b665');for(let i=-1;i<2;i++)line([[929+i*5,164],[934+i*5,170]],'#9b603c',1);
for(let i=0;i<3;i++){box(763+i*16,176,10,17,['#bc7454','#b6a659','#728a69'][i],2);box(762+i*16,174,12,4,'#e8d2aa',1);}
box(967,201,84,76,B?grad(1000,230,65,'#727d76','#363e3b'):'#384b4b',5,C?P.ink:null,2);box(963,191,92,18,'#8e9b8b',4);for(let i=0;i<4;i++)el(978+i*21,199,7,4,'#344547');box(977,218,62,42,'#233331',4);line([[980,216],[1036,216]],'#e7cba1',3);
wood(1026,113,22,76,'#9c6850');for(let yy=120;yy<187;yy+=12)line([[1027,yy],[1047,yy]],'#d4a88a70',1);
// Shed tools and small Thanksgiving dressing.
wood(103,513,176,12,'#9f754b');for(const xx of [108,268])wood(xx,525,7,26,'#7c5c41');for(let i=0;i<4;i++){line([[132+i*33,499],[132+i*33,534]],'#876546',3);if(i%2)poly([[126+i*33,530],[140+i*33,530],[137+i*33,541],[130+i*33,541]],'#7e928c');else line([[125+i*33,499],[140+i*33,499]],'#abb8a6',4);}
hay(95,614,59,32);hay(210,620,65,30);hay(433,345,103,30);
el(260,594,20,20,'#705b40');el(260,594,15,15,'#bb9b6e');for(let i=0;i<6;i++){const a=i*TAU/6;line([[260,594],[260+Math.cos(a)*15,594+Math.sin(a)*15]],'#725940',3);}
wood(83,205,78,73,'#b18c52');
el(244,230,25,11,'#9e7745');for(let i=0;i<20;i++){const xx=222+rnd()*43;line([[xx,225+rnd()*9],[xx+5,220+rnd()*8]],'#edcf8b',1.4);}for(const xx of [235,245,254])el(xx,225,5,7,'#fff0cf',-.2);
el(259,277,14,10,'#eee2ba');el(271,265,7,9,'#fff1cf');el(273,262,1.4,1.4,P.ink);poly([[277,265],[284,267],[276,269]],'#dfa64d');el(272,257,4,3,'#c14e3a');line([[254,285],[252,291],[258,291]],'#b98c48',2);
// Boundary segments preserve every entrance.
fence(64,390,230);for(let yy=220;yy<380;yy+=28)fence(63,yy,7);for(let yy=215;yy<294;yy+=27)fence(295,yy,6);fence(295,380,6);fence(80,676,224);
for(let yy=181;yy<707;yy+=28)if(yy<530||yy>630)fence(1135,yy,10);
line([[754,567],[1046,567]],'#674f37',4);line([[754,585],[1046,585]],'#674f37',4);for(let xx=760;xx<1050;xx+=23)line([[xx,563],[xx,588]],'#d9b882',3);
line([[1045,578],[1070,515],[1136,515],[1136,546]],'#6c5138',4);wood(1063,476,14,107,'#9d734b');box(1060,480,20,7,'#d6b079',2);el(1070,515,12,12,'#4c5a50');el(1070,515,7,7,'#d8b36f');
for(const p of [[674,513,.65],[708,625,.7],[880,516,.72],[830,651,.7],[642,590,.55]])pumpkin(...p);
// Identical hide zones; stylized sage, never moved to accommodate decoration.
const cover=[{x:430,y:290,w:95,h:42},{x:565,y:390,w:100,h:42},{x:945,y:430,w:105,h:42},{x:410,y:610,w:110,h:40}];
for(const r of cover){for(let i=0;i<32;i++){const xx=r.x+rnd()*r.w,yy=r.y+rnd()*r.h;line([[xx,yy+6],[xx,yy-16]],C?'#286b59':'#5a7853',2);for(let j=0;j<3;j++){el(xx-4,yy-j*6,3,7,B?grad(xx,yy,10,'#b1bf88','#658362'):C?'#82bc87':'#7f994d',-.7);el(xx+4,yy-j*6-3,3,7,C?'#a9cf8a':'#abc263',.7);}}label('HIDE',r.x+r.w/2,r.y+r.h+14,42);}
// Starting items / starting actors, exactly the same state for A, B and C.
for(const [x,y,s,i] of [[30,210,1,0],[355,201,1.05,1],[582,170,.85,2],[1165,230,1,3],[37,620,1.1,4],[570,706,.85,5],[1190,730,1.1,6]])tree(x,y,s,i);
for(const [tx,ty] of [[30,210],[355,201],[582,170],[1165,230],[37,620],[570,706]])for(let i=0;i<45;i++){const a=rnd()*TAU,r=Math.pow(rnd(),1.6)*44;leaf(tx+Math.cos(a)*r,ty+5+Math.sin(a)*r*.32,.25+rnd()*.45,P.leaf[i%5],rnd()*6);}
// Small ornamental signs placed exactly where V2 scenery lives.
function sign(t,x,y,w){wood(x-2,y-12,5,29,'#8a623e');box(x-w/2,y-32,w,25,A?'#805232':B?'#aa835b':'#335d60',3,C?P.ink:null,1);line([[x-w/2+5,y-29],[x+w/2-5,y-29]],'#e7b97d70',1);text(t,x,y-19,9,'#ffe9bc','center',A?'Georgia':'Arial',700);}
sign('KEEP OFF THE MENU',460,226,128);sign('03 / THE GREAT ESCAPE',798,693,156);sign('WOODS →',1090,700,114);
// Welcome barrel and wreath.
wood(377,201,34,28,'#a1794a');el(394,201,17,7,'#dfb57b');for(const yy of [208,222])line([[378,yy],[410,yy]],'#66705b',3);for(let i=0;i<14;i++){const a=i*TAU/14;leaf(394+Math.cos(a)*12,190+Math.sin(a)*8,.7,P.leaf[i%5],a);}
// Style-specific lighting is composited behind UI, at a low opacity to preserve tells.
if(A){let sun=c.createRadialGradient(360,100,10,460,250,700);sun.addColorStop(0,'#ffce5412');sun.addColorStop(.55,'#ffe2a000');sun.addColorStop(1,'#302c2829');box(0,88,1200,642,sun);c.save();c.globalCompositeOperation='screen';poly([[180,91],[260,91],[900,731],[680,731]],'#ffe5a008');poly([[390,91],[430,91],[1080,731],[960,731]],'#ffe5a00a');c.restore();for(let i=0;i<70;i++)leaf(rnd()*1200,100+rnd()*625,.35+rnd()*.4,P.leaf[i%5],rnd()*6);}
if(B){const v=c.createRadialGradient(600,400,220,600,400,710);v.addColorStop(0,'#ffffff00');v.addColorStop(1,'#33423230');box(0,88,1200,642,v);}
if(C){const sun=c.createLinearGradient(0,100,1100,700);sun.addColorStop(0,'#fff3a312');sun.addColorStop(.6,'#ffffff00');sun.addColorStop(1,'#1c5c781c');box(0,88,1200,642,sun);}
c.restore();
}
return {background,pumpkin,hay,crate,plate,bucket,turkey,farmer,leaf,label};
}
