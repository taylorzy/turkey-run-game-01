import { createStorybook } from './storybook.js';
const painters=new WeakMap();
function story(b){if(!painters.has(b.c))painters.set(b.c,createStorybook(b.c));return painters.get(b.c);}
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
function shadow(b,x,y,w=25,h=8){b.ellipse(x+7,y+5,w,h,'#293a2855');}
export function pumpkin(b,x,y,s=1,turn=0){story(b).pumpkin(x,y,s,turn);}
export function hay(b,x,y,w=70,h=36){story(b).hay(x,y,w,h);}
function leaf(b,x,y,size,angle,color){story(b).leaf(x,y,size,color,angle);}
export function background(canvas){createStorybook(canvas.getContext('2d')).background();}
export function turkey(b,x,y,time,face=1,scale=1,peck=0,moving=false){story(b).turkey(x,y,time,face,scale,peck,moving);}
export function farmer(b,f,t){story(b).farmer(f.x,f.y,t,f.state);}
export function object(b,o,time){const {x,y,id}=o;shadow(b,x,y,17,5);if(id==='corn'){b.ellipse(x,y-13,15,20,'#c8b27c');b.ellipse(x-2,y-16,12,16,'#e1cb92');b.line([[x-7,y-31],[x+7,y-31]],'#806643',3);b.text('CORN',x,y-14,7,'#806243','center','Arial');}
  if(id==='stone'){b.poly([[x-16,y-3],[x-12,y-24],[x+4,y-30],[x+17,y-13],[x+13,y]],'#72796b');b.poly([[x-12,y-24],[x+4,y-30],[x+10,y-17],[x-3,y-12]],'#a0a48b');}
  if(id==='bucket')story(b).bucket(x,y);
  if(id==='plank'){b.box(x-30,y-10,60,12,'#b18855',2);b.line([[x-26,y-7],[x+25,y-5]],'#efd09b',2);for(const dx of [-23,23])b.ellipse(x+dx,y-5,1.5,1.5,'#514537');}
  if(id==='key'){b.ellipse(x-6,y-10,7,7,'#edc45f');b.ellipse(x-6,y-10,3.5,3.5,'#82653b');b.line([[x,y-10],[x+16,y-10],[x+16,y-4]],'#edc45f',4);b.line([[x+10,y-10],[x+10,y-5]],'#edc45f',3);}
  if(!o.fixed){b.ellipse(x+20,y-28,2,2,'#ffe4a5');b.line([[x+20,y-34],[x+20,y-22]],'#ffe4a580',1);}
}
function plate(b,x,y,active,label){story(b).plate(x,y,label,active);}
function crate(b,x,y){story(b).crate(x,y);}
export function paintFarm(b,game,back,time){
  b.c.drawImage(back,0,0);
  plate(b,245,320,game.coopOpen,'WEIGHT');plate(b,365,558,game.equipmentOpen,'WEIGHT');plate(b,1045,579,game.flags.machine,'COUNTERWEIGHT');
  b.line([[245,320],[270,320],[295,295]],'#ebcf89',2);b.line([[365,558],[323,558],[307,529]],'#ebcf89',2);
  for(const [x,y,open] of [[295,323,game.coopOpen],[306,558,game.equipmentOpen]]){b.line([[x,y-28],[x+(open?-30:0),y+28]],open?'#95aa6d':'#dab878',7);if(!open)b.line([[x-5,y-22],[x+5,y+22]],'#784d34',2);}
  if(!game.flags.twine){b.line([[87,238],[159,267],[87,268],[159,237]],'#f4d495',3);b.ellipse(146,268,5,5,'#f5d696');}
  crate(b,game.flags.shortcut?614:580,game.flags.shortcut?300:340);
  crate(b,game.flags.route?890:865,game.flags.route?525:583);
  b.ellipse(815,265,22,13,'#f0d28c50');story(b).label('BUCKET',815,290,58);
  b.line([[751,273],[817,265],[844,210]],'#f5d9a1',2);
  pumpkin(b,754+Math.min(Math.max(game.kitchenRoll,0)/1.1,1)*62,268,.74,game.kitchenRoll*3);
  if(game.kitchenRoll<0)b.poly([[740,275],[749,258],[755,275]],'#654c31');
  if(!game.flags.chaos)for(let i=0;i<5;i++)b.ellipse(827+i*17,191,7,8,i%2?'#aac6bd':'#668c8c');
  if(game.flags.chaos){const fall=Math.min(1,(game.kitchenRoll-1.1)/.9);for(let i=0;i<5;i++){const x=827+i*13+Math.sin(fall*5+i)*7,y=192+fall*(103+Math.sin(i)*11);b.ellipse(x,y,8,5,'#b7bca9',fall*5);b.line([[x,y],[x-7,y-6]],'#6e786e',3);}b.ellipse(830,303,45*fall,12*fall,'#d8cda270');if(fall<1)b.text('CLATTER!',838,227-fall*20,18,'#fff0bd','center');}
  const hot=game.time%5<2.8;
  b.box(960,282,94,61,hot?'#e8863860':'#b4b28630',9);story(b).label(hot?'HOT':'COOL',1034,290,38);
  for(let i=0;i<6;i++){b.ellipse(986+i*8,246,4,7+Math.sin(time*9+i)*4,hot?'#efa346':'#996735');if(hot)b.line([[978+i*13,306],[982+i*13,296],[980+i*13,287]],'#ffd18c80',2);}
  b.ellipse(855,320,54,19,'#b74e3830');const kx=855+Math.sin(game.time*2.6)*30;
  b.at(kx,320,1,g=>{g.c.rotate(Math.sin(game.time*2.6)*.6);g.box(-5,-41,10,20,'#644736',3);g.poly([[-4,-22],[9,-22],[8,4],[-3,15]],'#dce0cc');g.line([[8,-20],[8,3],[-3,15]],'#f4f4dc',2);});
  story(b).label('CARVING ZONE',855,353,102);
  if(game.flags.bridge){for(let dy=-8;dy<=8;dy+=8){b.box(923,570+dy,43,7,'#c7a06c',1);b.line([[927,573+dy],[960,573+dy]],'#ead1a1',1);}}
  else {b.line([[922,561],[962,561],[962,589],[922,589],[922,561]],'#f6e5ad',1);story(b).label('PLANK',942,608,52);}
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
  if(game.flags.coop){const f=game.farmer;const label=f.state==='chase'?'!':f.state==='investigate'?'?':f.state==='search'?'…':'';if(label){b.ellipse(f.x,f.y-130,14,14,f.state==='chase'?'#bd4d38':'#ecd18c');b.text(label,f.x,f.y-129,20,'#453b2f','center');}if(f.alert>0){b.box(f.x-22,f.y-116,44,5,'#463f33',2);b.box(f.x-22,f.y-116,44*f.alert,5,'#ec9c53',2);}}
  for(let i=0;i<12;i++){const phase=(time*.018+rand(i+15))%1;const x=rand(i+76)*1200+Math.sin(time*.6+i)*15,y=100+phase*620;leaf(b,x,y,.55,Math.sin(time+i),['#d949328c','#ed8c2995','#efbc4090'][i%3]);}
  for(let i=0;i<4;i++){const phase=(time*.35+i*.25)%1;b.ellipse(1038+Math.sin(time+i)*6,112-phase*37,5+phase*8,4+phase*6,`rgba(224,210,171,${(1-phase)*.2})`);}
  for(let i=0;i<3;i++){const yy=490+i*20,xx=932+i*3;b.line([[xx,yy],[xx+5,yy-1]],`rgba(246,242,194,${.16+.1*Math.sin(time*1.2+i)})`,1);}
  for(const e of game.effects){b.c.strokeStyle='#ffe8a6';b.c.lineWidth=2;b.c.beginPath();b.c.ellipse(e.x,e.y,10+(1.5-e.t)*65,5+(1.5-e.t)*30,0,0,Math.PI*2);b.c.stroke();}
  if(game.path.length){const p=game.path[game.path.length-1];b.ellipse(p.x,p.y,6,3,'#ffedb6');}
  const near=game.nearest();if(game.mode==='play'&&near){b.box(game.player.x-88,game.player.y+19,176,25,'#303b32ed',6);b.text((near.kind==='carry'?'SPACE · ':'E · ')+(near.label||near.id),game.player.x,game.player.y+32,11,'#ffebbb','center','Arial');}
}
export function interfacePaint(b,g,muted,time){
  const done=objectives.filter(([id])=>g.flags[id]).length;
  b.box(0,0,1200,88,'#fff0d2');b.box(0,85,1200,3,'#b98946');
  b.text('OPERATION: NO DINNER',30,29,25,'#4c3027');b.text('ONE TURKEY. AN ENTIRE FARM OF POSSIBILITIES.',31,57,10,'#827052','left','Arial');
  const stage=!g.flags.coop?'01  ESCAPE THE COOP':!g.flags.key?'02  KITCHEN CHAOS':!g.flags.machine?'03  THE GREAT ESCAPE':'04  FLY THE COOP. AGAIN.';
  b.text(stage,530,25,14,'#724328','left','Arial');for(let i=0;i<10;i++)b.box(531+i*25,46,19,7,i<done?'#b87528':'#d4c28e',3);
  b.text(done+'/10',800,49,12,'#62482f','left','Arial');
  const status=g.hidden?'HIDDEN IN SAGE':g.farmer.state==='chase'?'RUN! HE SEES YOU':g.farmer.state==='investigate'?'FOLLOWING A SOUND':g.flags.coop?'FARMER SEARCHING':'FARMER UNAWARE';
  b.ellipse(881,30,4,4,g.hidden?'#a9ce90':g.farmer.state==='chase'?'#ed7b52':'#d3b16a');b.text(status,894,30,12,'#5c4932','left','Arial');
  b.text('Z · INSPECT',1130,24,10,'#7c795f','center','Arial');b.text('M · '+(muted?'SOUND OFF':'SOUND ON'),1130,60,10,'#7c795f','center','Arial');
  b.box(0,730,1200,70,'#fff0d2');b.box(0,730,1200,2,'#b98946');
  b.text(g.toastTime>0?g.toast:hint(g),30,752,15,'#593a29','left','Arial');
  b.text('WASD / ARROWS  walk     SPACE  carry / drop     E  peck / push     G  gobble     R  restart',30,780,11,'#7e7158','left','Arial');
  // Large persistent mouse controls make every mechanic available without keyboard.
  for(const [i,label] of ['CARRY','PECK','GOBBLE'].entries()){const x=912+i*91;b.box(x,747,84,38,'#63724b',17);b.text(label==='GOBBLE'&&g.cooldown>0?Math.ceil(g.cooldown)+'s':label,x+42,767,11,'#fff0c8','center','Arial');}
  if(g.mode==='title')title(b,time);
  if(g.mode==='caught'||g.mode==='escaped')ending(b,g,time);
}
function hint(g){if(!g.flags.twine)return 'The corn sack is tied up. A sharp beak should take care of that.';if(!g.flags.coop)return 'Stand on the brass plate. Then find something heavy to leave behind.';if(!g.flags.chaos)return 'A bucket beneath the kitchen pans would make a spectacular racket.';if(!g.flags.key)return 'The key is on the kitchen’s right side. Watch the oven and carving knife.';if(!g.flags.equipment)return 'The shed has a pressure gate too. That mill stone looks useful.';if(!g.flags.bridge)return 'Carry the shed plank to the gap in the pumpkin track.';if(!g.flags.route)return 'A crate is blocking the pumpkin. Give it a push.';if(!g.flags.machine)return 'Peck the rope at the start of the pumpkin track. Gravity will do the rest.';return g.flags.unlocked?'Both barriers open. Follow the path into the woods!':'Bring the borrowed key to the brass lock beside the exit.';}
function pageCorners(b,x,y,w,h){
  b.line([[x+24,y+15],[x+w-24,y+15]],'#b8844850',1);
  b.line([[x+24,y+h-15],[x+w-24,y+h-15]],'#b8844850',1);
  for(const [cx,cy,flip] of [[x+23,y+24,1],[x+w-23,y+h-24,-1]]){
    b.line([[cx,cy],[cx+flip*27,cy+flip*11],[cx+flip*42,cy+flip*8]],'#8f6f4150',1);
    for(let i=0;i<5;i++)leaf(b,cx+flip*(i*9),cy+flip*(i%2?13:2),.65,flip*(i*.8),['#b1442e','#d87729','#e6aa38'][i%3]);
  }
}
function title(b,time){
  b.box(0,88,1200,642,'#293d2d40');b.box(47,143,540,541,'#fff0d2',15);b.box(57,153,520,521,'#f8e5bf',12);pageCorners(b,57,153,520,521);b.line([[79,183],[550,183]],'#aa784650',1);b.text('A THANKSGIVING ESCAPE CAPER',88,210,12,'#8b5637','left','Arial');
  b.text('OPERATION:',86,273,43,'#354739');b.text('NO DINNER',82,334,66,'#a93e29');b.text('One turkey. One farm.',88,392,24,'#664d35');b.text('No intention of becoming dinner.',88,425,23,'#664d35');
  b.text('Outwit the farmer. Borrow his key.',88,479,16,'#4f5741','left','Arial');b.text('Turn the harvest into your escape machine.',88,506,16,'#4f5741','left','Arial');
  b.box(87,546,422,59,'#586b37',9);b.text('ENTER THE FARM   →',298,577,20,'#ffe8b5','center','Arial');b.text('Click or press Enter · Desktop keyboard & mouse',88,636,12,'#7c6546','left','Arial');
  turkey(b,848,578,time,-1,4.2,0,false);b.text('“I have other plans.”',856,658,21,'#ffedbc','center');
}
function ending(b,g,time){const won=g.mode==='escaped';b.box(0,88,1200,642,'#253a2ba8');b.box(265,202,670,420,'#fff0d2',16);pageCorners(b,265,202,670,420);b.text(won?'DINNER IS CANCELLED.':'A FOWL TURN OF EVENTS.',600,258,34,won?'#35513c':'#9a4935','center');b.text(won?'For you, anyway.':'The farmer has a reservation for one.',600,304,20,'#766044','center');turkey(b,600,435,time,1,1.55,0,won);if(won){b.text('The farm became a machine. You became a legend.',600,465,18,'#4e593f','center');b.text(`${objectives.filter(([id])=>g.flags[id]).length}/10 objectives · ${Math.floor(g.time/60)}m ${Math.floor(g.time%60)}s · One very annoyed farmer`,600,497,13,'#79613f','center','Arial');}else b.text(g.death,600,472,13,'#72513b','center','Arial');b.box(390,538,420,51,'#586b37',8);b.text('TRY ANOTHER ESCAPE   ↻',600,565,17,'#ffebbb','center','Arial');}
