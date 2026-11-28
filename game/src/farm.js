// Persistent, deterministic farm simulation. Coordinates are the turkey's feet.
export const WIDTH = 1200, HEIGHT = 800;
export const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
export const inside = (p,r,pad=0) => p.x>r.x-pad && p.x<r.x+r.w+pad && p.y>r.y-pad && p.y<r.y+r.h+pad;
export const cover = [{x:430,y:290,w:95,h:42},{x:565,y:390,w:100,h:42},{x:945,y:430,w:105,h:42},{x:410,y:610,w:110,h:40}];
export const walls = [
  {x:62,y:180,w:235,h:12}, {x:62,y:180,w:12,h:205}, {x:62,y:380,w:235,h:12},
  {x:290,y:180,w:12,h:115}, {x:290,y:352,w:12,h:40},
  {x:730,y:150,w:365,h:14}, {x:1085,y:150,w:14,h:215},
  {x:730,y:150,w:14,h:65}, {x:730,y:310,w:14,h:55},
  {x:80,y:490,w:230,h:12}, {x:80,y:490,w:12,h:185}, {x:80,y:665,w:230,h:12},
  {x:300,y:490,w:12,h:40}, {x:300,y:590,w:12,h:85},
  {x:1130,y:130,w:14,h:400}, {x:1130,y:630,w:14,h:80},
  {x:435,y:350,w:105,h:28}, {x:810,y:184,w:95,h:28},
  {x:965,y:201,w:89,h:76},
];
export const objectives = [
  ['twine','Peck the coop twine'], ['coop','Weight the coop plate'], ['gobble','Send the farmer chasing a gobble'],
  ['shortcut','Push the yard crate aside'], ['chaos','Make a kitchen catastrophe'], ['key','Borrow the dinner key'],
  ['equipment','Weight the equipment plate'], ['route','Clear the pumpkin track'], ['machine','Build the escape machine'], ['escaped','Leave dinner behind'],
];
export const patrolRoute=[{x:1000,y:395},{x:700,y:410},{x:570,y:240},{x:930,y:240}];
const targets = [
  {id:'twine',x:146,y:268,label:'Peck twine',kind:'peck'},
  {id:'shortcut',x:580,y:330,label:'Push crate aside',kind:'push'},
  {id:'kitchen',x:754,y:268,label:'Peck the pumpkin wedge',kind:'peck'},
  {id:'route',x:865,y:570,label:'Push track crate',kind:'push'},
  {id:'release',x:754,y:578,label:'Peck the release rope',kind:'peck'},
  {id:'lock',x:1100,y:590,label:'Open the exit lock',kind:'peck'},
];

export class Farm {
  constructor() { this.reset(); this.mode='title'; }
  reset() {
    this.patrolRoute=patrolRoute;
    this.mode='play'; this.time=0; this.player={x:180,y:320,face:1,moving:false,peck:0};
    this.farmer={x:1000,y:395,angle:Math.PI,state:'patrol',alert:0,wait:0,waypoint:0,lost:0};
    this.flags={}; this.held=null; this.path=[]; this.cooldown=0; this.noise=null;
    this.items=[{id:'corn',x:122,y:230,home:[122,230],weight:1,label:'Corn sack'},
      {id:'bucket',x:650,y:355,home:[650,355],weight:0,label:'Tin bucket'},
      {id:'stone',x:445,y:500,home:[445,500],weight:1,label:'Mill stone'},
      {id:'plank',x:185,y:580,home:[185,580],weight:0,label:'Bridge plank'},
      {id:'key',x:1066,y:230,home:[1066,230],weight:0,label:'Dinner key'}];
    this.toast='A place at the table? Politely decline.'; this.toastTime=5;
    this.kitchenRoll=-1; this.finalRoll=-1; this.effects=[]; this.events=[]; this.death='';
  }
  say(text) { this.toast=text; this.toastTime=4.5; }
  emit(kind) { this.events.push(kind); }
  mark(id,text) { if (!this.flags[id]) { this.flags[id]=true; this.emit('solve'); if(text)this.say(text); } }
  plate(x,y) {
    return distance(this.player,{x,y})<22 || this.items.some(o=>o.id!==this.held && o.weight && distance(o,{x,y})<23);
  }
  get coopOpen() { return this.plate(245,320); }
  get equipmentOpen() { return this.plate(365,558); }
  get hidden() { return cover.some(r=>inside(this.player,r)); }
  solids() {
    const s=[...walls];
    if(!this.coopOpen)s.push({x:290,y:294,w:12,h:59});
    if(!this.equipmentOpen)s.push({x:300,y:530,w:12,h:60});
    if(!this.flags.shortcut)s.push({x:561,y:309,w:38,h:40});
    if(!this.flags.route)s.push({x:846,y:552,w:39,h:37});
    if(!this.flags.unlocked || !this.flags.machine)s.push({x:1130,y:530,w:14,h:100});
    return s;
  }
  free(p,pad=10) { return p.x>35 && p.x<1180 && p.y>170 && p.y<705 && !this.solids().some(r=>inside(p,r,pad)); }
  lineOfSight(a,b) {
    const n=Math.ceil(distance(a,b)/8);
    for(let i=1;i<n;i++) {
      const p={x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n};
      if(this.solids().some(r=>inside(p,r,2)) || cover.some(r=>inside(p,r)))return false;
    }
    return true;
  }
  // Grid A* is shared by click-to-walk and the farmer. No teleporting through fences.
  navigate(from,to) {
    const step=16, key=(x,y)=>x+','+y;
    const start={x:Math.round(from.x/step),y:Math.round(from.y/step),g:0};
    const goal={x:Math.round(to.x/step),y:Math.round(to.y/step)};
    const open=[start], seen=new Map([[key(start.x,start.y),start]]), closed=new Set();
    let best=start;
    for(let count=0;open.length && count<3500;count++) {
      open.sort((a,b)=>(a.g+Math.hypot(a.x-goal.x,a.y-goal.y))-(b.g+Math.hypot(b.x-goal.x,b.y-goal.y)));
      const p=open.shift(), k=key(p.x,p.y); if(closed.has(k))continue; closed.add(k);
      if(Math.hypot(p.x-goal.x,p.y-goal.y)<Math.hypot(best.x-goal.x,best.y-goal.y))best=p;
      if(p.x===goal.x && p.y===goal.y){best=p;break;}
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        const x=p.x+dx,y=p.y+dy,k2=key(x,y),g=p.g+1;
        if(closed.has(k2)||!this.free({x:x*step,y:y*step},11))continue;
        if(!seen.has(k2)||seen.get(k2).g>g){const q={x,y,g,parent:p};seen.set(k2,q);open.push(q);}
      }
    }
    const path=[]; for(let p=best;p.parent;p=p.parent)path.unshift({x:p.x*step,y:p.y*step});
    if(this.free(to,11)&&distance(best?{x:best.x*step,y:best.y*step}:from,to)<25)path.push({...to});
    return path;
  }
  walkTo(x,y) { this.path=this.navigate(this.player,{x,y}); }
  nearest() {
    const choices=targets.filter(t=>!this.flags[t.id] && !(t.id==='twine' && this.flags.twine) && !(t.id==='release' && this.flags.machine));
    choices.push(...this.items.filter(o=>o.id!==this.held && !(o.id==='corn'&&!this.flags.twine)&&!(o.id==='key'&&!this.flags.chaos)&&!o.fixed).map(o=>({...o,kind:'carry'})));
    return choices.filter(o=>distance(o,this.player)<47).sort((a,b)=>distance(a,this.player)-distance(b,this.player))[0];
  }
  carry() {
    if(this.mode!=='play')return;
    if(this.held) {
      const o=this.items.find(o=>o.id===this.held), p=this.player;
      let pos={x:p.x+this.player.face*19,y:p.y+4};
      if(!this.free(pos,6))pos={x:p.x,y:p.y};
      for(const socket of [{x:245,y:320,kind:'weight'},{x:365,y:558,kind:'weight'},
        {x:815,y:265,kind:'bucket'},{x:942,y:570,kind:'plank'}]) {
        if(distance(p,socket)<42 && (socket.kind===o.id || socket.kind==='weight'&&o.weight))pos=socket;
      }
      o.x=pos.x; o.y=pos.y; this.held=null; this.emit('drop');
      if(o.id==='plank'&&distance(o,{x:942,y:570})<12){o.fixed=true;this.mark('bridge','A bridge! Now clear the track and peck the release rope.');}
      this.say(o.fixed?'The plank bridges the drainage ditch.':o.label+' set down.');
    } else {
      const o=this.items.filter(o=>!o.fixed&&distance(o,this.player)<45&&!(o.id==='corn'&&!this.flags.twine)&&!(o.id==='key'&&!this.flags.chaos)).sort((a,b)=>distance(a,this.player)-distance(b,this.player))[0];
      if(o){this.held=o.id;this.emit('pick');if(o.id==='key')this.mark('key','One borrowed key. Two obstacles at the farm exit.');}
      else this.say(distance(this.player,{x:1066,y:230})<50&&!this.flags.chaos?'The key hangs too high. A crashing pan rack might shake it loose.':'Get close to a loose object to carry it.');
    }
  }
  interact() {
    if(this.mode!=='play')return;
    this.player.peck=.3;
    const t=this.nearest();
    if(!t){this.say('Look for rope, crates, and objects with a little gold glint.');return;}
    if(t.kind==='carry'){this.carry();return;}
    this.emit('peck');
    if(t.id==='twine')this.mark('twine','Twine undone. The corn sack can hold that pressure plate.');
    if(t.id==='shortcut') {this.mark('shortcut','A shortcut through the yard.');this.disturb(t,4);}
    if(t.id==='route') {this.mark('route','Track clear. A plank will bridge the ditch.');this.disturb(t,3);}
    if(t.id==='kitchen') {
      const bucket=this.items.find(o=>o.id==='bucket');
      if(this.held==='bucket'||distance(bucket,{x:815,y:265})>24){this.say('The pumpkin needs something noisy to hit. Put the bucket under the pans.');return;}
      if(this.kitchenRoll<0){this.kitchenRoll=0;this.mark('kitchen');this.say('Pumpkin → bucket → pans. Dinner is experiencing delays.');}
    }
    if(t.id==='release') {
      if(!this.flags.bridge||!this.flags.route){this.say(!this.flags.route?'A crate blocks the pumpkin track.':'The pumpkin would fall in the ditch. Find a bridge plank.');return;}
      if(this.finalRoll<0){this.finalRoll=0;this.mark('release');this.say('Stand back. Gravity is now in charge.');}
    }
    if(t.id==='lock') {
      if(this.held!=='key'){this.say('A proper lock. The kitchen key should fit.');return;}
      this.held=null;this.items.find(o=>o.id==='key').fixed=true;
      this.mark('lock');this.mark('unlocked',this.flags.machine?'Both barriers open. Run for the trees!':'Lock open. The striped barrier still needs a counterweight.');
    }
  }
  gobble() {
    if(this.mode!=='play'||this.cooldown>0)return;
    this.cooldown=5;this.mark('gobble');this.disturb({...this.player},6);this.emit('gobble');
    this.effects.push({x:this.player.x,y:this.player.y,t:1.5,kind:'sound'});
    this.say('GOBBLE! He will check here. Be somewhere else.');
  }
  disturb(p,duration) {
    if(!this.flags.coop)return;
    this.noise={x:p.x,y:p.y,time:duration};
    if(this.farmer.state!=='chase'){this.farmer.state='investigate';this.farmer.path=[];this.farmer.wait=0;}
  }
  lose(reason) { this.mode='caught';this.death=reason;this.emit('caught');this.path=[]; }
  move(actor,dx,dy) {
    const x={x:actor.x+dx,y:actor.y}, y={x:actor.x,y:actor.y+dy};
    if(this.free(x))actor.x=x.x;
    if(this.free(y))actor.y=y.y;
  }
  step(dt,input={x:0,y:0}) {
    if(this.mode!=='play')return;
    this.time+=dt;this.toastTime-=dt;this.cooldown=Math.max(0,this.cooldown-dt);this.player.peck=Math.max(0,this.player.peck-dt);
    this.effects.forEach(e=>e.t-=dt);this.effects=this.effects.filter(e=>e.t>0);
    let {x:dx,y:dy}=input;
    if(dx||dy)this.path=[];
    else if(this.path.length) {
      const p=this.path[0],d=distance(p,this.player);
      if(d<5)this.path.shift();else {dx=(p.x-this.player.x)/d;dy=(p.y-this.player.y)/d;}
    }
    const length=Math.hypot(dx,dy), speed=this.held?(this.items.find(o=>o.id===this.held).weight?67:80):112;
    this.player.moving=length>0;
    if(length){this.move(this.player,dx/length*speed*dt,dy/length*speed*dt);if(dx)this.player.face=Math.sign(dx);}
    if(this.held){const o=this.items.find(o=>o.id===this.held);o.x=this.player.x;o.y=this.player.y;}
    if(this.player.x>317&&!this.flags.coop)this.mark('coop','Free of the coop. Stay out of his lantern light.');
    if(this.player.x<285&&this.player.y>510)this.mark('equipment','A bridge plank. The pumpkin track ends at a drainage ditch.');
    if(this.kitchenRoll>=0&&this.kitchenRoll<3) {
      this.kitchenRoll+=dt;
      if(this.kitchenRoll>=1.1&&!this.flags.chaos){this.mark('chaos','CRASH! The farmer is busy. Slip around the oven and borrow his key.');this.disturb({x:803,y:310},24);this.emit('crash');}
    }
    if(this.finalRoll>=0&&this.finalRoll<3.8) {
      this.finalRoll+=dt;
      if(this.finalRoll>=3.2&&!this.flags.machine){this.mark('machine','The counterweight drops. The escape barrier lifts!');this.disturb({x:1040,y:570},8);this.emit('crash');}
    }
    if(this.noise){this.noise.time-=dt;if(this.noise.time<=0)this.noise=null;}
    this.updateFarmer(dt);
    // The bright floor tiles, not decorative oven or table sprites, are danger zones.
    const ovenHot=this.time%5<2.8;
    if(ovenHot&&inside(this.player,{x:961,y:284,w:92,h:58}))this.lose('The oven is hot. Cross when its floor glow fades, or go around.');
    const knifeX=855+Math.sin(this.time*2.6)*30;
    if(distance(this.player,{x:knifeX,y:320})<19)this.lose('That carving knife has no vegetarian setting. Take the upper kitchen path.');
    if(this.player.x>1150&&this.flags.machine&&this.flags.unlocked){this.mark('escaped');this.mode='escaped';this.emit('win');}
  }
  updateFarmer(dt) {
    const f=this.farmer,p=this.player;if(!this.flags.coop)return;
    const d=distance(f,p),a=Math.atan2(p.y-f.y,p.x-f.x),diff=Math.atan2(Math.sin(a-f.angle),Math.cos(a-f.angle));
    const sees=!this.hidden&&d<190&&(Math.abs(diff)<.68||d<42)&&this.lineOfSight(f,p);
    f.alert=Math.max(0,Math.min(1,f.alert+dt*(sees?1.25:-.6)));
    if(sees&&f.alert>=1){if(f.state!=='chase')this.emit('alert');f.state='chase';f.lost=0;f.last={x:p.x,y:p.y};}
    if(f.state==='chase') {
      if(sees){f.lost=0;f.last={x:p.x,y:p.y};}else f.lost+=dt;
      if(f.lost>2.2){f.state='search';f.wait=3;f.path=[];}
      if(d<24&&!this.hidden&&this.lineOfSight(f,p)){this.lose('Caught! Break his sight behind fences or hide among the tall sage.');return;}
    }
    let target;
    if(f.state==='chase')target=f.last;
    else if(this.noise){f.state='investigate';target=this.noise;}
    else if(f.state==='search'&&f.wait>0){f.wait-=dt;f.angle+=dt*.9;return;}
    else {
      f.state='patrol';const route=this.patrolRoute;
      target=route[f.waypoint];if(distance(f,target)<22){f.waypoint=(f.waypoint+1)%route.length;f.wait=1.4;}
      if(f.wait>0){f.wait-=dt;return;}
    }
    if(!target)return;
    if(distance(f,target)<18){f.angle+=dt*.4;return;}
    f.repath=(f.repath||0)-dt;
    if(f.repath<=0||!f.path?.length){f.path=this.navigate(f,target);f.repath=.65;}
    const next=f.path[0];if(!next)return;
    const nd=distance(f,next);if(nd<6){f.path.shift();return;}
    const speed=f.state==='chase'?104:52,dx=(next.x-f.x)/nd,dy=(next.y-f.y)/nd;
    f.angle=Math.atan2(dy,dx);this.move(f,dx*speed*dt,dy*speed*dt);
  }
}
