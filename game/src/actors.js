import { ink, paper } from './draw.js';

export function turkey(d,x,y,s,time,jump = false) {
  d.at(x,y,s,g => {
    const step = jump ? 9 : Math.sin(time*18)*9;
    g.oval(-5,-3,43,8,'#2b242270');
    g.c.translate(0,jump ? -3 : -Math.abs(step)*0.46);
    g.line([[-12,-25],[-13+step,-6],[-5+step,-5]],ink,8);
    g.line([[8,-23],[12-step,-4],[23-step,-3]],ink,8);
    g.line([[-12,-25],[-13+step,-6],[-5+step,-5]],'#e6a746',4);
    g.line([[8,-23],[12-step,-4],[23-step,-3]],'#f4b54a',4);
    const colors = ['#ae4f39','#d16943','#ef9950','#f3bd63','#df824c'];
    colors.forEach((color,index) => {
      const angle = -1.48 + index*0.31 + Math.sin(time*11)*0.04;
      const tx = -26 + 35*Math.sin(angle), ty = -39 - 37*Math.cos(angle);
      g.oval(tx,ty,14,37,ink,angle);
      g.oval(tx,ty-2,11,33,color,angle);
      g.oval(tx + 13*Math.sin(angle),ty - 13*Math.cos(angle),9,13,paper,angle);
    });
    g.oval(-6,-43,42,32,ink,-0.16);
    g.oval(-6,-44,38,28,'#875049',-0.16);
    g.oval(-14,-40,24,16,'#c97756',-0.34 + (jump ? -0.42 : Math.sin(time*18)*0.10));
    g.line([[-31,-38],[-22,-37],[-14,-41]],'#f2a56a',2.6);
    g.line([[-23,-31],[-15,-32],[-7,-36]],'#f2a56a',2.6);
    g.oval(20,-62,13,27,ink,0.25);
    g.oval(22,-63,10,23,'#79a8a8',0.25);
    g.oval(27,-84,19,16,ink);
    g.oval(27,-85,16,13,'#9cc2b7');
    g.oval(32,-88,9,10,'#fff3cf');
    g.oval(36,-87,3.8,5,ink);
    g.oval(39,-69,6,11,'#c94243',0.21);
    g.poly([[39,-86],[57,-79],[39,-74]],ink);
    g.poly([[42,-84],[53,-79],[42,-76]],'#ffbc59');
    g.poly([[10,-57],[33,-55],[29,-47],[8,-50],[-7,-43],[-3,-56]],'#ef664b');
    g.oval(12,-54,4,4,paper);
  });
}

export function farmer(d,x,y,s,time) {
  d.at(x,y,s,g => {
    const step = Math.sin(time*14)*13;
    g.oval(0,-3,37,8,'#2b24227a');
    g.line([[-14,-32],[-14+step,-7],[-3+step,-5]],ink,14);
    g.line([[13,-32],[13-step,-8],[24-step,-6]],ink,14);
    g.oval(0,-57,30,36,ink,0.18);
    g.oval(0,-57,26,32,'#305d52',0.18);
    g.line([[-17,-79],[-14,-45],[14,-40],[15,-79]],'#6a9b75',7);
    g.round(-18,-65,35,27,5,'#6a9b75');
    g.line([[13,-65],[31,-53],[49,-62+step*0.5]],ink,13);
    g.line([[13,-65],[31,-53],[49,-62+step*0.5]],'#e4905d',8);
    g.oval(49,-63+step*0.5,7,7,'#efb077');
    g.line([[48,-63],[61,-118]],ink,4);
    for (const t of [-6,0,6]) g.line([[61+t,-135],[61+t,-117],[61,-115]],ink,3);
    g.oval(9,-93,23,23,ink);
    g.oval(10,-93,20,20,'#efb077');
    g.oval(29,-92,8,6,'#d47b55');
    g.oval(15,-88,4,6,ink);
    g.line([[9,-96],[23,-93]],ink,3);
    g.oval(18,-80,14,6,'#713c32',-0.09);
    g.round(-8,-127,34,23,6,ink);
    g.round(-5,-124,28,20,6,'#d9a252');
    g.oval(7,-107,34,8,ink,0.14);
    g.oval(7,-109,31,5,'#f2ca75',0.14);
  });
}

export function pumpkin(g,x,y,s) {
  g.at(x,y,s,d => {
    d.oval(0,0,22,4,'#392c2a72');
    d.oval(0,-11,19,13,'#734137');
    d.oval(-8,-12,9,11,'#df763c');
    d.oval(9,-12,9,11,'#e98b42');
    d.oval(0,-12,9,12,'#f6a451');
    d.line([[0,-22],[2,-26],[6,-26]],'#3f6450',4);
  });
}

export function obstacle(d,kind,x,y,t) {
  d.at(x,y,1,g => {
    if (kind === '*') {
      g.oval(0,-1,16,5,'#30272777');
      g.c.translate(0,Math.sin(t*7+x*0.013)*4-18);
      g.oval(0,-4,15,15,'#ffc66a');
      g.oval(-4,-3,8,8,'#982942');
      g.oval(4,-6,8,8,'#c74353');
      g.oval(1,-1,8,8,'#e95a60');
      g.oval(3,-4,2,2,paper);
      g.line([[1,-13],[5,-18]],'#346350',3);
    } else if (kind === 'o') {
      g.oval(0,0,38,10,'#2f24268c');
      g.round(-32,-66,64,64,8,ink);
      g.round(-28,-63,56,49,5,'#61796e');
      g.round(-26,-44,52,35,4,'#43292f');
      g.round(-21,-38,42,24,4,'#ec6846');
      for (let i=0;i<4;i++) g.oval(i*9-13,-22,4,8+Math.sin(t*12+i)*4,'#ffc063');
      g.line([[-18,-41],[18,-41]],paper,3);
      for (const x of [-16,0,16]) g.oval(x,-53,3,3,paper);
    } else if (kind === 'k') {
      g.oval(0,0,35,8,'#2f24268c');
      g.round(-33,-12,66,11,4,'#8e513c');
      g.poly([[-31,-15],[-23,-59],[20,-40],[11,-11]],ink);
      g.poly([[-25,-17],[-19,-53],[16,-38],[8,-17]],'#dae8d8');
      g.poly([[-25,-17],[8,-18],[16,-38],[17,-29],[11,-13],[-28,-12]],'#86a99f');
      g.line([[16,-43],[29,-48],[42,-47]],ink,10);
      g.line([[22,-46],[40,-47]],'#c47148',5);
    } else {
      g.oval(0,0,37,8,'#2f24268c');
      g.round(-34,-42,68,40,8,'#71443b');
      g.round(-31,-39,62,35,7,'#dba050');
      for (let i=0;i<11;i++) {
        const y = -35 + (i*7)%29;
        g.line([[-27+i%4*4,y],[26-i%3*5,y-2]],i%2 ? '#efbd68' : '#b77c42',1.5);
      }
      g.line([[-15,-38],[-16,-4]],'#855039',4);
      g.line([[14,-38],[13,-4]],'#855039',4);
    }
  });
}
