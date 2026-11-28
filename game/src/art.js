import { cover, objectives, WIDTH, HEIGHT, distance } from './farm.js';
export const palette={ink:'#302e2b',cream:'#fff0cc',gold:'#edbd60',red:'#a44837',green:'#52684b'};
export class Brush {
  constructor(c){this.c=c;}
  box(x,y,w,h,color,r=0){const c=this.c;c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
  ellipse(x,y,rx,ry,color,angle=0){const c=this.c;c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);c.fill();}
  line(points,color,width=2){const c=this.c;c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}
  poly(points,color){const c=this.c;c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
  text(s,x,y,size=16,color=palette.cream,align='left',font='Georgia'){const c=this.c;c.font=`${font==='Georgia'?'bold':'600'} ${size}px ${font}`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y);}
  at(x,y,scale,fn){this.c.save();this.c.translate(x,y);this.c.scale(scale,scale);fn(this);this.c.restore();}
}
function rand(n){return ((Math.sin(n*127.1+311.7)*43758.5453)%1+1)%1;}
function shadow(b,x,y,w=25,h=8){b.ellipse(x+7,y+5,w,h,'#302b2540');}
export function pumpkin(b,x,y,s=1,turn=0){b.at(x,y,s,g=>{shadow(g,0,0,22,7);g.ellipse(0,-14,23,19,'#7f3926');for(let i=-2;i<=2;i++)g.ellipse(i*7,-15,9-Math.abs(i),18-Math.abs(i)*2,['#d76a2b','#ed8b36','#f6a545','#e57e2d','#b85327'][i+2],turn);g.line([[-2,-32],[1,-40],[6,-42]],'#5c6340',5);g.line([[0,-33],[9,-35],[12,-31]],'#84905a',2);});}
export function hay(b,x,y,w=70,h=36){shadow(b,x+w/2,y+h,w*.6,9);b.box(x,y,w,h,'#8e6a36',5);b.box(x,y-8,w,h,'#d3ac58',5);b.box(x+3,y-8,w-6,8,'#edce7b',4);for(let i=0;i<20;i++){const px=x+rand(i+x)*w;b.line([[px,y+2],[px+4,y+h-13]],'#b58a43',1);}for(const dx of [w*.24,w*.75])b.line([[x+dx,y-7],[x+dx,y+h-10]],'#77643a',4);}
function fence(b,x,y,w){b.line([[x,y-20],[x+w,y-20]],'#553b30',8);b.line([[x,y-7],[x+w,y-7]],'#8a6245',7);for(let a=x;a<=x+w;a+=28){b.box(a-3,y-33,7,39,'#684933',2);b.poly([[a-3,y-33],[a,y-38],[a+4,y-33]],'#a78353');b.line([[a-1,y-29],[a-1,y]],'#b38b58',1);}}
function tree(b,x,y,s,color){b.at(x,y,s,g=>{shadow(g,5,8,47,13);g.line([[0,0],[2,-64],[-18,-91]],'#604431',13);g.line([[1,-40],[27,-74]],'#604431',9);for(let i=0;i<32;i++){const angle=i*2.4,r=10+rand(i+x)*40;g.ellipse(Math.cos(angle)*r,-83+Math.sin(angle)*r*.65,20,17,i%3?color:'#b8562f');}for(let i=0;i<23;i++)g.ellipse((rand(i+50+x)-.5)*76,-90+(rand(i+80+y)-.5)*55,3,2,'#f3c16490');});}
function floor(b,x,y,w,h){b.box(x+8,y+12,w,h,'#473b3040',5);b.box(x,y,w,h,'#b89566',3);for(let xx=x;xx<x+w;xx+=25){b.line([[xx,y],[xx,y+h]],'#8e704e',1);for(let yy=y+15;yy<y+h;yy+=41)b.line([[xx+3,yy],[xx+18,yy-1]],'#c6a575',1);}}
function roof(b,x,y,w,label,color){b.box(x+3,y+8,w,35,'#3e332c50',2);b.poly([[x-12,y],[x+w/2,y-58],[x+w+12,y],[x+w+7,y+20],[x-7,y+20]],'#543d32');b.poly([[x-12,y],[x+w/2,y-58],[x+w+12,y],[x+w,y+9],[x,y+9]],color);for(let i=0;i<7;i++){let yy=y-i*7;b.line([[x+i*18,yy],[x+w-i*18,yy]],'#f2bc6a40',2);for(let xx=x+i*18+10;xx<x+w-i*18;xx+=29)b.line([[xx,yy],[xx+1,yy+5]],'#452f2635',1);}const sw=Math.min(w-10,label.length*7.4+24);b.box(x+w/2-sw/2,y-5,sw,27,'#f3d59c',3);b.text(label,x+w/2,y+9,13,'#5f442e','center','Arial');}
function leaf(b,x,y,size,angle,color){b.at(x,y,size,g=>{g.c.rotate(angle);g.poly([[0,-5],[2,-2],[5,-3],[4,0],[7,2],[2,4],[0,7],[-2,4],[-6,2],[-3,0],[-4,-3],[-1,-2]],color);g.line([[0,-3],[0,8]],'#634d3540',.7);});}
function homesteadDetails(b){
  // Layered pen straw, eggs, and a very unhelpful chicken.
  for(let i=0;i<70;i++){const x=92+rand(i+142)*178,y=290+rand(i+324)*77;b.line([[x,y],[x+8,y-3]],i%2?'#e0bd76':'#a7824b',1);}
  b.ellipse(244,231,24,12,'#967747');for(let i=0;i<16;i++)b.line([[224+rand(i)*40,227+rand(i+20)*9],[229+rand(i)*40,222+rand(i+20)*9]],'#e6c27d',2);
  for(const x of [234,244,253])b.ellipse(x,226,5,7,'#f5e4b7',-.2);
  b.ellipse(258,276,15,11,'#e7d2a1');b.ellipse(270,264,7,9,'#f6e5bd');b.poly([[275,264],[283,267],[275,269]],'#d59b41');b.ellipse(272,262,1.4,1.8,'#413c2d');b.ellipse(271,255,4,3,'#ab4b38');b.line([[252,285],[250,290],[255,290]],'#a97939',2);b.line([[263,285],[263,290],[267,290]],'#a97939',2);
  // A workbench at the back of the shed: tools remain human-sized scenery.
  b.box(104,514,175,13,'#9d7749',3);b.box(108,527,8,28,'#654b36');b.box(267,527,8,28,'#654b36');
  for(let i=0;i<4;i++){b.line([[135+i*32,496],[135+i*32,531]],'#654b36',3);if(i%2)b.poly([[128+i*32,529],[143+i*32,529],[139+i*32,542],[133+i*32,542]],'#858c78');else b.line([[127+i*32,499],[144+i*32,499]],'#b0b69b',5);}
  b.ellipse(261,598,21,21,'#574d38');b.ellipse(261,598,16,16,'#bda373');for(let i=0;i<6;i++){const a=i*Math.PI/3;b.line([[261,598],[261+Math.cos(a)*16,598+Math.sin(a)*16]],'#786446',3);}b.ellipse(261,598,4,4,'#4b4834');
  // Harvest prep: checked cloth, pie, herbs and jars, all drawn here.
  b.box(915,170,39,44,'#b78657',3);b.box(911,167,47,11,'#d7ba85',3);b.box(917,177,35,24,'#d5ca9c');for(let i=0;i<5;i++)b.line([[919+i*7,179],[919+i*7,201]],'#a65d4735',3);b.ellipse(934,174,17,7,'#8f5933');b.ellipse(934,171,15,6,'#e0ad5d');for(let i=-1;i<2;i++)b.line([[928+i*6,168],[934+i*6,174]],'#95633b',1);
  for(let i=0;i<3;i++){b.box(764+i*16,179,10,16,['#a65f3f','#b0a55d','#8c985f'][i],2);b.box(763+i*16,177,12,4,'#d4c28e',1);}
  b.line([[930,133],[930,156]],'#6c5a3b',2);for(let i=0;i<9;i++)b.ellipse(930+(i%3-1)*4,146+i*1.4,3,7,'#687b4e',i*.4);
  b.line([[812,309],[899,309]],'#7e6041',6);b.line([[816,309],[816,332]],'#6c5037',4);b.line([[896,309],[896,332]],'#6c5037',4);
  b.text('AUTO-CARVER',856,302,8,'#7b5038','center','Arial');
  // Welcome barrel and a harvest wreath, far from any collision path.
  b.ellipse(394,229,18,9,'#503f2e');b.box(377,201,34,28,'#88623e',5);b.ellipse(394,201,17,7,'#c49a5e');for(const y of [206,221])b.line([[378,y],[410,y]],'#55543d',3);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;leaf(b,394+Math.cos(a)*12,191+Math.sin(a)*7,.8,a,i%2?'#c97d3b':'#e3ae51');}
  // A long rake rests by the patch, and the earth carries small roots and pebbles.
  b.line([[624,506],[631,549]],'#b99460',3);b.line([[623,502],[638,500]],'#60664c',3);for(let x=624;x<640;x+=4)b.line([[x,500],[x,493]],'#60664c',2);
  for(let i=0;i<140;i++){const x=rand(i+9321)*1200,y=190+rand(i+429)*510;if(x<60||x>1120||i%4===0)leaf(b,x,y,.6+rand(i)*.6,rand(i+9)*6,['#c8863c','#ad5834','#d7aa51'][i%3]);}
}
function sign(b,x,y,text){b.box(x-2,y-8,5,28,'#674b36');b.box(x-64,y-31,128,27,'#73523b',4);b.line([[x-58,y-28],[x+58,y-28]],'#b78c58',1);b.text(text,x,y-17,11,'#f8dfaa','center','Arial');}
export function background(canvas){
  const b=new Brush(canvas.getContext('2d'));
  b.box(0,0,WIDTH,HEIGHT,'#68724b');
  // Deterministic ground stipple, leaf litter, and a broad worn farm lane.
  for(let i=0;i<3800;i++){const x=rand(i)*1200,y=rand(i+4000)*800;b.ellipse(x,y,1+rand(i+90)*2,.8,i%3?'#a5a66b35':'#334d3830');}
  b.line([[170,350],[370,410],[635,445],[1000,400],[1100,590],[1170,590]],'#73704a',108);
  b.line([[170,350],[370,410],[635,445],[1000,400],[1100,590],[1170,590]],'#b49a68',91);
  b.line([[370,410],[365,575],[630,620],[780,575],[1100,590]],'#b49a68',70);
  b.line([[645,440],[680,270],[800,235],[1030,230]],'#b49a68',65);
  for(let i=0;i<900;i++){const x=rand(i+8000)*1200,y=rand(i+9000)*800;if(y<160||y>715)continue;b.ellipse(x,y,2+rand(i)*2,1,['#d7b26b','#d17d3b','#a75b32','#dbb86e'][i%4],rand(i+2)*6);}
  // The creek and cutaway rooms share the same physical map.
  b.line([[925,470],[939,528],[943,580],[972,666],[1020,715]],'#515b4c',25);
  b.line([[925,470],[939,528],[943,580],[972,666],[1020,715]],'#859c8b',13);
  for(let i=0;i<17;i++)b.line([[932+i*2,490+i*11],[940+i*2,488+i*11]],'#c5c5a1',1);
  floor(b,68,188,228,197);floor(b,736,160,354,198);floor(b,86,497,220,174);
  for(let x=650;x<910;x+=44){b.line([[x,487],[x+20,650]],'#695c3b',18);for(let y=506;y<660;y+=36)b.line([[x+4,y],[x-5,y-10],[x+7,y-4],[x+15,y-14]],'#7d814a',3);}
  for(const [x,y,s] of [[674,513,.65],[708,625,.7],[880,516,.72],[830,651,.7],[642,590,.55]])pumpkin(b,x,y,s);
  fence(b,64,390,230);fence(b,64,194,230);fence(b,80,676,224);
  for(let y=190;y<380;y+=27)fence(b,63,y,7);
  for(let y=180;y<706;y+=28){if(y<530||y>630)fence(b,1135,y,10);}
  for(let y=180;y<294;y+=26)fence(b,295,y,6);fence(b,295,380,6);
  b.box(733,150,366,18,'#75503c');b.box(1085,150,14,214,'#835a40');
  roof(b,72,177,220,'01 / THE COOP','#a9533c');roof(b,739,147,347,'02 / THANKSGIVING KITCHEN','#944632');
  roof(b,86,486,217,'THE TOOL SHED','#63745a');
  b.box(810,178,95,32,'#654931',5);b.box(805,172,105,15,'#d8b886',5);
  for(let i=0;i<5;i++)b.line([[827+i*17,167],[827+i*17,187]],'#413e35',2);
  b.box(967,201,84,76,'#513e33',5);b.box(963,191,92,18,'#8c7861',4);b.box(978,221,60,37,'#261f1b',4);b.line([[980,217],[1035,217]],'#bd9b64',3);
  for(let i=0;i<4;i++)b.ellipse(979+i*21,199,7,4,'#332e27');b.box(1026,116,22,73,'#8d5e43');
  hay(b,433,345,103,30);hay(b,95,614,59,32);hay(b,210,620,65,30);
  b.box(83,205,78,73,'#926e41',3);for(let i=0;i<7;i++)b.line([[86+i*11,205],[86+i*11,275]],'#b29358',3);
  sign(b,460,226,'KEEP OFF THE MENU');sign(b,798,693,'03 / THE GREAT ESCAPE');sign(b,1090,700,'WOODS →');
  // Pumpkin rail, machine counterweight and its unmistakable rope connection.
  b.line([[754,567],[1046,567]],'#625039',4);b.line([[754,585],[1046,585]],'#625039',4);
  for(let x=760;x<1050;x+=23)b.line([[x,563],[x,588]],'#baa379',3);
  b.line([[1045,578],[1070,515],[1136,515],[1136,546]],'#5f4834',4);
  b.ellipse(1070,515,12,12,'#544d3b');b.ellipse(1070,515,6,6,'#bc9a5b');
  b.box(1063,476,14,107,'#765336',3);b.box(1060,480,20,7,'#bc9360',2);
  for(const r of cover){for(let i=0;i<30;i++){const x=r.x+rand(i+r.x)*r.w,y=r.y+rand(i+r.y)*r.h;b.line([[x,y+10],[x-6,y-16],[x,y-7],[x+6,y-23]],i%2?'#62794e':'#7e8e5b',4);}b.text('HIDE',r.x+r.w/2,r.y+r.h+14,9,'#e7dda4','center','Arial');}
  for(const [x,y,s,c] of [[30,210,1,'#d4943d'],[355,201,1.05,'#c77336'],[582,170,.85,'#bd5936'],[1165,230,1,'#ce8736'],[37,620,1.1,'#a95735'],[570,706,.85,'#cf8d3c'],[1190,730,1.1,'#9f5535']])tree(b,x,y,s,c);
  homesteadDetails(b);
  // Perimeter vignette keeps the playable farm like a warm illustrated page.
  const c=b.c,gradient=c.createRadialGradient(600,400,260,600,400,780);gradient.addColorStop(0,'#ffcc7710');gradient.addColorStop(1,'#302e2960');c.fillStyle=gradient;c.fillRect(0,90,1200,650);
}
export function turkey(b,x,y,time,face=1,scale=1,peck=0,moving=false){
  b.at(x,y,scale,g=>{shadow(g,0,0,21,7);g.c.scale(face,1);const bounce=moving?Math.sin(time*15)*2:Math.sin(time*3)*.8;
    g.c.translate(0,bounce);
    for(let i=0;i<7;i++){const a=-2.5+i*.25;const xx=-12+Math.cos(a)*17,yy=-17+Math.sin(a)*20;g.ellipse(xx,yy,7,20,'#643e31',a-1.6);g.ellipse(xx-3,yy-5,5,12,i%2?'#d99e4b':'#b66b37',a-1.6);g.ellipse(xx-4,yy-9,3,5,'#eed08a',a-1.6);}
    const stride=moving?Math.sin(time*15)*5:0;
    g.line([[-7,-8],[-9+stride,0],[-4+stride,1]],'#e7b359',3);g.line([[7,-8],[8-stride,1],[13-stride,2]],'#e7b359',3);
    g.ellipse(0,-19,18,18,'#594335',-.15);g.ellipse(3,-24,14,13,'#866044',-.2);g.ellipse(-3,-20,11,8,'#b08752',.35);g.line([[-10,-24],[0,-19],[5,-22]],'#dfb26b',1.4);
    const lean=peck?8:0;g.line([[11,-24],[15+lean,-39+lean]],'#5d8c89',10);g.ellipse(16+lean,-43+lean,10,12,'#82aaa0');g.ellipse(18+lean,-45+lean,8,8,'#a9c5ad');
    g.poly([[23+lean,-42+lean],[35+lean,-38+lean],[23+lean,-35+lean]],'#edbb52');g.ellipse(22+lean,-32+lean,4,8,'#b94f3e',-.3);g.ellipse(18+lean,-46+lean,3.7,4.6,'#fff0cd');g.ellipse(19+lean,-46+lean,1.8,2.6,'#272e2c');g.line([[15+lean,-53+lean],[23+lean,-51+lean]],'#49362f',2);
    g.ellipse(20+lean,-51+lean,3,4,'#c95d48');
  });
}
export function farmer(b,f,t){b.at(f.x,f.y,1,g=>{shadow(g,0,0,23,8);const stride=Math.sin(t*(f.state==='chase'?13:7))*5;g.line([[-8,-18],[-9+stride,-2],[-17+stride,-2]],'#443d36',8);g.line([[8,-18],[9-stride,-2],[16-stride,-2]],'#443d36',8);g.box(-17,-55,34,35,'#994f38',8);for(let i=0;i<4;i++)g.line([[-16,-50+i*7],[16,-50+i*7]],'#d3915b',2);g.box(-12,-34,24,19,'#515d55',4);g.line([[-10,-49],[-8,-21],[8,-21],[10,-49]],'#6e7d68',5);g.ellipse(0,-64,13,16,'#dca76c');g.ellipse(5,-59,12,8,'#d1c4a0');g.box(-9,-61,18,6,'#e8d2a1',4);g.ellipse(-5,-66,1.5,2,'#312f2a');g.ellipse(5,-66,1.5,2,'#312f2a');g.ellipse(0,-76,26,6,'#594a35');g.box(-15,-92,30,18,'#887343',6);g.box(-14,-78,28,4,'#4d4a34');g.line([[-18,-48],[-25,-29]],'#dba46b',7);g.line([[18,-48],[25,-32]],'#dba46b',7);g.box(20,-33,13,18,'#5c5136',3);g.box(23,-30,7,10,'#f7cf72',2);});}
export function object(b,o,time){const {x,y,id}=o;shadow(b,x,y,17,5);if(id==='corn'){b.ellipse(x,y-13,15,20,'#c8b27c');b.ellipse(x-2,y-16,12,16,'#e1cb92');b.line([[x-7,y-31],[x+7,y-31]],'#806643',3);b.text('CORN',x,y-14,7,'#806243','center','Arial');}
  if(id==='stone'){b.poly([[x-16,y-3],[x-12,y-24],[x+4,y-30],[x+17,y-13],[x+13,y]],'#72796b');b.poly([[x-12,y-24],[x+4,y-30],[x+10,y-17],[x-3,y-12]],'#a0a48b');}
  if(id==='bucket'){b.poly([[x-15,y-24],[x+15,y-24],[x+11,y],[x-10,y]],'#a4aaa0');b.ellipse(x,y-24,15,5,'#d3cfb6');b.ellipse(x,y-24,11,3,'#55615a');b.line([[x-12,y-22],[x-13,y-36],[x+10,y-36],[x+13,y-22]],'#53615b',2);b.line([[x-5,y-18],[x-4,y-4]],'#e3dcc2',2);}
  if(id==='plank'){b.box(x-30,y-10,60,12,'#b18855',2);b.line([[x-26,y-7],[x+25,y-5]],'#efd09b',2);for(const dx of [-23,23])b.ellipse(x+dx,y-5,1.5,1.5,'#514537');}
  if(id==='key'){b.ellipse(x-6,y-10,7,7,'#edc45f');b.ellipse(x-6,y-10,3.5,3.5,'#82653b');b.line([[x,y-10],[x+16,y-10],[x+16,y-4]],'#edc45f',4);b.line([[x+10,y-10],[x+10,y-5]],'#edc45f',3);}
  if(!o.fixed){b.ellipse(x+20,y-28,2,2,'#ffe4a5');b.line([[x+20,y-34],[x+20,y-22]],'#ffe4a580',1);}
}
function plate(b,x,y,active,label){b.ellipse(x,y+3,27,14,'#4d4837');b.ellipse(x,y,25,12,active?'#acbb74':'#b49b65');b.ellipse(x,y,18,8,active?'#d2dfa0':'#806d4e');b.text(label,x,y+24,10,active?'#f3edba':'#f8dfb3','center','Arial');}
function crate(b,x,y){shadow(b,x,y,23,7);b.box(x-20,y-38,40,38,'#755134',3);b.box(x-18,y-37,36,31,'#ac8050',2);for(let i=0;i<4;i++)b.line([[x-17,y-34+i*8],[x+17,y-34+i*8]],'#654b35',1);b.line([[x-15,y-33],[x+15,y-10]],'#d0a267',5);b.line([[x+15,y-33],[x-15,y-10]],'#d0a267',5);}
export function paintFarm(b,game,back,time){
  b.c.drawImage(back,0,0);
  plate(b,245,320,game.coopOpen,'WEIGHT');plate(b,365,558,game.equipmentOpen,'WEIGHT');plate(b,1045,579,game.flags.machine,'COUNTERWEIGHT');
  b.line([[245,320],[270,320],[295,295]],'#ebcf89',2);b.line([[365,558],[323,558],[307,529]],'#ebcf89',2);
  for(const [x,y,open] of [[295,323,game.coopOpen],[306,558,game.equipmentOpen]]){b.line([[x,y-28],[x+(open?-30:0),y+28]],open?'#95aa6d':'#dab878',7);if(!open)b.line([[x-5,y-22],[x+5,y+22]],'#784d34',2);}
  if(!game.flags.twine){b.line([[87,238],[159,267],[87,268],[159,237]],'#f4d495',3);b.ellipse(146,268,5,5,'#f5d696');}
  crate(b,game.flags.shortcut?614:580,game.flags.shortcut?300:340);
  crate(b,game.flags.route?890:865,game.flags.route?525:583);
  b.ellipse(815,265,22,13,'#f0d28c50');b.text('BUCKET',815,290,9,'#fff1c9','center','Arial');
  b.line([[751,273],[817,265],[844,210]],'#e5ca8e',2);
  pumpkin(b,754+Math.min(Math.max(game.kitchenRoll,0)/1.1,1)*62,268,.74,game.kitchenRoll*3);
  if(game.kitchenRoll<0)b.poly([[740,275],[749,258],[755,275]],'#654c31');
  if(!game.flags.chaos)for(let i=0;i<5;i++)b.ellipse(827+i*17,191,7,8,i%2?'#aaa58b':'#6e7770');
  if(game.flags.chaos){const fall=Math.min(1,(game.kitchenRoll-1.1)/.9);for(let i=0;i<5;i++){const x=827+i*13+Math.sin(fall*5+i)*7,y=192+fall*(103+Math.sin(i)*11);b.ellipse(x,y,8,5,'#b7bca9',fall*5);b.line([[x,y],[x-7,y-6]],'#6e786e',3);}b.ellipse(830,303,45*fall,12*fall,'#d8cda270');if(fall<1)b.text('CLATTER!',838,227-fall*20,18,'#fff0bd','center');}
  const hot=game.time%5<2.8;
  b.box(960,282,94,61,hot?'#e8863860':'#b4b28630',9);b.text(hot?'HOT':'COOL',1007,332,10,hot?'#ffe1a0':'#e2dfb6','center','Arial');
  for(let i=0;i<6;i++){b.ellipse(986+i*8,246,4,7+Math.sin(time*9+i)*4,hot?'#efa346':'#996735');if(hot)b.line([[978+i*13,306],[982+i*13,296],[980+i*13,287]],'#ffd18c80',2);}
  b.ellipse(855,320,54,19,'#b74e3830');const kx=855+Math.sin(game.time*2.6)*30;
  b.at(kx,320,1,g=>{g.c.rotate(Math.sin(game.time*2.6)*.6);g.box(-5,-41,10,20,'#644736',3);g.poly([[-4,-22],[9,-22],[8,4],[-3,15]],'#dce0cc');g.line([[8,-20],[8,3],[-3,15]],'#f4f4dc',2);});
  b.text('CARVING ZONE',855,353,9,'#624132','center','Arial');
  if(game.flags.bridge){for(let dy=-8;dy<=8;dy+=8){b.box(923,570+dy,43,7,'#c7a06c',1);b.line([[927,573+dy],[960,573+dy]],'#ead1a1',1);}}
  else {b.line([[922,561],[962,561],[962,589],[922,589],[922,561]],'#f6e5ad',1);b.text('PLANK',942,608,9,'#fff1c9','center','Arial');}
  const roll=Math.min(Math.max(game.finalRoll,0)/3.2,1);
  pumpkin(b,774+roll*269,578,1.1,roll*12);
  if(game.finalRoll<0){b.line([[750,584],[765,547],[786,553]],'#ead292',3);b.ellipse(754,578,4,4,'#f9d18b');}
  const lift=game.flags.machine?Math.min(1,(game.finalRoll-3.2)/.6):0;
  b.box(1098,535+lift*45,23,28,'#75674b',4);b.line([[1109,535+lift*45],[1070,515]],'#dac184',2);
  b.line([[1136,630],[1136+lift*36,533+lift*5]],'#d5bb86',10);
  if(!game.flags.machine)for(let y=540;y<630;y+=16)b.line([[1131,y],[1141,y+8]],'#a04e3b',5);
  if(!game.flags.unlocked){b.line([[1123,571],[1146,607]],'#675437',5);b.box(1092,582,18,19,'#d7ac51',3);b.ellipse(1101,580,6,8,'#d7ac51');b.ellipse(1101,590,2,3,'#645238');}
  if(game.flags.coop){const f=game.farmer;b.c.save();b.c.globalAlpha=f.state==='chase'?.2:.11;b.c.fillStyle=f.state==='chase'?'#e9613b':'#fff0b0';b.c.beginPath();b.c.moveTo(f.x,f.y);b.c.arc(f.x,f.y,190,f.angle-.68,f.angle+.68);b.c.closePath();b.c.fill();b.c.restore();}
  const sprites=game.items.filter(o=>o.id!==game.held&&!(o.id==='key'&&o.fixed)&&!(o.id==='plank'&&o.fixed)).map(o=>({y:o.y,draw:()=>{
    if(o.id==='bucket'&&game.flags.chaos&&distance(o,{x:815,y:265})<24){b.at(o.x,o.y,1,g=>{g.c.rotate(Math.min(1,Math.max(0,game.kitchenRoll-1.1))*1.1);object(g,{...o,x:0,y:0},time);});}
    else if(o.id==='key'&&!game.flags.chaos){b.line([[o.x,176],[o.x,198]],'#e6d4a1',2);object(b,{...o,y:207},time);}
    else object(b,o,time);
  }}));
  sprites.push({y:game.farmer.y,draw:()=>farmer(b,game.farmer,time)});
  sprites.push({y:game.player.y,draw:()=>{if(game.hidden)b.c.globalAlpha=.55;turkey(b,game.player.x,game.player.y,time,game.player.face,1,game.player.peck,game.player.moving);b.c.globalAlpha=1;if(game.held)object(b,{id:game.held,x:game.player.x+game.player.face*26,y:game.player.y-28},time);}});
  sprites.sort((a,c)=>a.y-c.y).forEach(s=>s.draw());
  if(game.flags.coop){const f=game.farmer;const label=f.state==='chase'?'!':f.state==='investigate'?'?':f.state==='search'?'…':'';if(label){b.ellipse(f.x,f.y-112,14,14,f.state==='chase'?'#bd4d38':'#ecd18c');b.text(label,f.x,f.y-111,20,'#453b2f','center');}if(f.alert>0){b.box(f.x-22,f.y-104,44,5,'#463f33',2);b.box(f.x-22,f.y-104,44*f.alert,5,'#ec9c53',2);}}
  for(let i=0;i<12;i++){const phase=(time*.018+rand(i+15))%1;const x=rand(i+76)*1200+Math.sin(time*.6+i)*15,y=100+phase*620;leaf(b,x,y,.55,Math.sin(time+i),i%2?'#e1ad5490':'#b6673a80');}
  for(let i=0;i<4;i++){const phase=(time*.35+i*.25)%1;b.ellipse(1038+Math.sin(time+i)*6,112-phase*37,5+phase*8,4+phase*6,`rgba(224,210,171,${(1-phase)*.2})`);}
  for(const e of game.effects){b.c.strokeStyle='#ffe8a6';b.c.lineWidth=2;b.c.beginPath();b.c.ellipse(e.x,e.y,10+(1.5-e.t)*65,5+(1.5-e.t)*30,0,0,Math.PI*2);b.c.stroke();}
  if(game.path.length){const p=game.path[game.path.length-1];b.ellipse(p.x,p.y,6,3,'#ffedb6');}
  const near=game.nearest();if(game.mode==='play'&&near){b.box(game.player.x-88,game.player.y+19,176,25,'#303b32ed',6);b.text((near.kind==='carry'?'SPACE · ':'E · ')+(near.label||near.id),game.player.x,game.player.y+32,11,'#ffebbb','center','Arial');}
}
export function interfacePaint(b,g,muted,time){
  const done=objectives.filter(([id])=>g.flags[id]).length;
  b.box(0,0,1200,88,'#293b32');b.box(0,85,1200,3,'#bc955b');
  b.text('OPERATION: NO DINNER',30,29,25,'#f6e2b2');b.text('ONE TURKEY. AN ENTIRE FARM OF POSSIBILITIES.',31,57,10,'#b6c29a','left','Arial');
  const stage=!g.flags.coop?'01  ESCAPE THE COOP':!g.flags.key?'02  KITCHEN CHAOS':!g.flags.machine?'03  THE GREAT ESCAPE':'04  FLY THE COOP. AGAIN.';
  b.text(stage,530,25,14,'#efcb7f','left','Arial');for(let i=0;i<10;i++)b.box(531+i*25,46,19,7,i<done?'#dfb963':'#52634a',3);
  b.text(done+'/10',800,49,12,'#eed9a4','left','Arial');
  const status=g.hidden?'HIDDEN IN SAGE':g.farmer.state==='chase'?'RUN! HE SEES YOU':g.farmer.state==='investigate'?'FOLLOWING A SOUND':g.flags.coop?'FARMER SEARCHING':'FARMER UNAWARE';
  b.ellipse(881,30,4,4,g.hidden?'#a9ce90':g.farmer.state==='chase'?'#ed7b52':'#d3b16a');b.text(status,894,30,12,'#ecdfb3','left','Arial');
  b.text('Z · INSPECT',1130,24,10,'#c5c69d','center','Arial');b.text('M · '+(muted?'SOUND OFF':'SOUND ON'),1130,60,10,'#c5c69d','center','Arial');
  b.box(0,730,1200,70,'#293b32');b.box(0,730,1200,2,'#bc955b');
  b.text(g.toastTime>0?g.toast:hint(g),30,752,15,'#f3dfb1','left','Arial');
  b.text('WASD / ARROWS  walk     SPACE  carry / drop     E  peck / push     G  gobble     R  restart',30,780,11,'#bfcba8','left','Arial');
  // Large persistent mouse controls make every mechanic available without keyboard.
  for(const [i,label] of ['CARRY','PECK','GOBBLE'].entries()){const x=912+i*91;b.box(x,747,84,38,'#53684e',6);b.text(label==='GOBBLE'&&g.cooldown>0?Math.ceil(g.cooldown)+'s':label,x+42,767,11,'#fff0c8','center','Arial');}
  if(g.mode==='title')title(b,time);
  if(g.mode==='caught'||g.mode==='escaped')ending(b,g,time);
}
function hint(g){if(!g.flags.twine)return 'The corn sack is tied up. A sharp beak should take care of that.';if(!g.flags.coop)return 'Stand on the brass plate. Then find something heavy to leave behind.';if(!g.flags.chaos)return 'A bucket beneath the kitchen pans would make a spectacular racket.';if(!g.flags.key)return 'The key is on the kitchen’s right side. Watch the oven and carving knife.';if(!g.flags.equipment)return 'The shed has a pressure gate too. That mill stone looks useful.';if(!g.flags.bridge)return 'Carry the shed plank to the gap in the pumpkin track.';if(!g.flags.route)return 'A crate is blocking the pumpkin. Give it a push.';if(!g.flags.machine)return 'Peck the rope at the start of the pumpkin track. Gravity will do the rest.';return g.flags.unlocked?'Both barriers open. Follow the path into the woods!':'Bring the borrowed key to the brass lock beside the exit.';}
function title(b,time){
  b.box(0,88,1200,642,'#26372d55');b.box(47,143,540,541,'#f3dfb3',15);b.box(57,153,520,521,'#e9d0a0',12);b.line([[79,183],[550,183]],'#aa7846',1);b.text('A THANKSGIVING ESCAPE CAPER',88,210,12,'#8b5637','left','Arial');
  b.text('OPERATION:',86,273,43,'#354739');b.text('NO DINNER',82,334,66,'#a34f34');b.text('One turkey. One farm.',88,392,24,'#664d35');b.text('No intention of becoming dinner.',88,425,23,'#664d35');
  b.text('Outwit the farmer. Borrow his key.',88,479,16,'#4f5741','left','Arial');b.text('Turn the harvest into your escape machine.',88,506,16,'#4f5741','left','Arial');
  b.box(87,546,422,59,'#334f3f',9);b.text('ENTER THE FARM   →',298,577,20,'#ffe8b5','center','Arial');b.text('Click or press Enter · Desktop keyboard & mouse',88,636,12,'#7c6546','left','Arial');
  turkey(b,848,578,time,-1,4.2,0,false);b.text('“I have other plans.”',856,658,21,'#ffedbc','center');
}
function ending(b,g,time){const won=g.mode==='escaped';b.box(0,88,1200,642,'#1d302dc9');b.box(265,202,670,420,'#f1d9aa',16);b.text(won?'DINNER IS CANCELLED.':'A FOWL TURN OF EVENTS.',600,258,34,won?'#35513c':'#9a4935','center');b.text(won?'For you, anyway.':'The farmer has a reservation for one.',600,304,20,'#766044','center');turkey(b,600,427,time,1,1.8,0,won);if(won){b.text('The farm became a machine. You became a legend.',600,465,18,'#4e593f','center');b.text(`${objectives.filter(([id])=>g.flags[id]).length}/10 objectives · ${Math.floor(g.time/60)}m ${Math.floor(g.time%60)}s · One very annoyed farmer`,600,497,13,'#79613f','center','Arial');}else b.text(g.death,600,472,13,'#72513b','center','Arial');b.box(390,538,420,51,'#365340',8);b.text('TRY ANOTHER ESCAPE   ↻',600,565,17,'#ffebbb','center','Arial');}
