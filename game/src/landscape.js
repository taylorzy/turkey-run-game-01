import { W, H, paper } from './draw.js';
import { pumpkin } from './actors.js';

const scenes = [
  ['#f4b46d','#f7d78f','#ad6b56','#775d4e','#bb744e','#c78459'],
  ['#426d64','#abc190','#537b68','#31574f','#985c51','#aa6a58'],
  ['#537481','#d7ae87','#5f8886','#335c59','#676a5b','#777a66'],
];
const fraction = value => value - Math.floor(value);
const noise = n => fraction(Math.sin(n*43.31+1.43)*32768.71);
const wrap = (x,width) => ((x % width) + width) % width;

function barn(g,x) {
  g.poly([[x-16,233],[x+100,133],[x+220,229],[x+220,292],[x-16,292]],'#633d37');
  g.poly([[x,223],[x+99,151],[x+201,225],[x+201,292],[x,292]],'#b55d44');
  for (let i=0;i<18;i++) g.rect(x+i*11,227,2,64,'#9e503e');
  g.poly([[x-28,226],[x+99,123],[x+235,229],[x+215,239],[x+99,151],[x-10,239]],'#3b4140');
  g.rect(x+67,226,66,66,'#edb477');
  g.rect(x+73,233,54,59,'#71433a');
  g.line([[x+75,235],[x+125,288],[x+125,235],[x+75,288]],'#d28b61',5);
  g.round(x+83,176,32,30,4,'#683f37');
  g.rect(x+87,181,24,20,'#ffe7a7');
  g.line([[x+99,181],[x+99,201]],'#955246',3);
}

function tree(g,x,y,s,color) {
  g.at(x,y,s,d => {
    d.poly([[-8,0],[-2,-96],[7,-102],[8,0]],'#69493d');
    d.oval(-24,-77,34,31,color);
    d.oval(0,-102,36,40,color);
    d.oval(25,-73,35,30,color);
    d.oval(-8,-113,22,16,'#ffdc8a34');
    d.line([[0,-38],[0,-91],[-15,-104]],'#69493d85',3);
  });
}

function kitchen(g, scroll) {
  g.rect(0,83,W,212,'#a9b58b');
  for (let i=0;i<19;i++) {
    const x = wrap(i*63-scroll*0.24,1197)-68;
    g.rect(x,83,2,211,'#60796345');
  }
  for (let i=0;i<4;i++) {
    const x = wrap(i*350-scroll*0.28,1400)-220;
    g.round(x,113,143,112,6,'#344e48');
    g.round(x+6,119,131,100,4,'#efbf77');
    g.oval(x+101,155,22,22,'#ffe1a2');
    g.poly([[x+6,202],[x+40,152],[x+90,198],[x+112,175],[x+137,200],[x+137,219],[x+6,219]],'#9f8365');
    g.rect(x+68,120,5,100,'#476454');
    g.rect(x+6,167,131,5,'#476454');
    for (let j=0;j<3;j++) {
      const px = x+182+j*42;
      g.line([[px,106],[px,158+j%2*11]],'#4a5e51',2);
      g.oval(px,172+j%2*11,16,21,'#604641');
      g.oval(px,170+j%2*11,12,17,'#c47850');
      g.oval(px-3,167+j%2*11,7,9,'#e29c63');
    }
  }
  g.rect(0,231,W,64,'#466755');
  g.rect(0,231,W,8,'#754e40');
  for (let i=0;i<18;i++) {
    const x = wrap(i*70-scroll*0.6,1260)-76;
    g.round(x,243,63,53,5,'#354e46');
    g.round(x+4,247,55,47,4,'#57755f');
    g.line([[x+18,253],[x+45,253]],'#ddae6d',3);
  }
}

export function landscape(g,zone,scroll,time) {
  const [sky,light,hill,near,road,roadAlt] = scenes[zone];
  const c = g.c;
  const skyFade = c.createLinearGradient(0,40,0,320);
  skyFade.addColorStop(0,sky); skyFade.addColorStop(1,light);
  g.rect(0,0,W,H,skyFade);
  g.oval(878,140,55,55,'#ffe9a389');
  g.oval(878,140,44,44,'#ffe9a7');
  for (let i=0;i<6;i++) {
    const x = wrap(i*235-scroll*0.07,1410)-140;
    const y = 107+noise(i)*85;
    g.oval(x,y,75,6,'#fff2c257',-0.04);
    g.oval(x+35,y-8,38,5,'#fff2c240');
  }
  for (let i=0;i<7;i++) {
    const x = wrap(i*210-scroll*0.12,1470)-175;
    g.oval(x,278,172,38+noise(i+53)*55,hill,-0.08);
  }
  g.rect(0,272,W,42,near);
  if (zone === 1) kitchen(g,scroll);
  else {
    for (let i=0;i<11;i++) {
      const x = wrap(i*132-scroll*0.31,1452)-85;
      tree(g,x,288,0.50+noise(i)*0.54,[hill,near,zone ? '#8e8b61' : '#b36745'][i%3]);
    }
    if (!zone) barn(g,wrap(320-scroll*0.33,1400)-50);
    else {
      g.rect(0,279,W,32,'#80a49a');
      for (let i=0;i<18;i++) {
        const x = wrap(i*74-scroll*0.42-time*25,1332)-45;
        const y = 280+noise(i+47)*23;
        g.line([[x,y],[x+22+noise(i)*30,y]],'#c6c5a3',2);
      }
    }
    for (let i=0;i<24;i++) {
      const x = wrap(i*52-scroll*0.66,1248)-70;
      g.line([[x,279],[x+4,314]],'#473f37',5);
      g.line([[x,288],[x+52,286]],'#e1a56a',3);
      g.line([[x+1,299],[x+52,296]],'#ce8f62',3);
    }
  }
  g.rect(0,310,W,248,road);
  for (let i=0;i<3;i++) g.rect(0,321+i*72,W,68,i%2 ? road : roadAlt);
  g.rect(0,309,W,9,near);
  g.rect(0,313,W,3,light);
  for (let i=0;i<125;i++) {
    const lane = i%3;
    const x = wrap(i*43-scroll,1110);
    const y = 329+lane*72+noise(i)*52;
    g.line([[x,y],[x+3+noise(i+3)*10,y-0.7]],i%4 ? '#402a2b29' : '#ffdd9c59',1.4);
  }
  for (const y of [393,465]) {
    for (let i=0;i<20;i++) {
      const x = wrap(i*61-scroll,1220)-40;
      g.line([[x,y],[x+23,y]],'#ffe4b16e',2);
    }
  }
  g.rect(0,542,W,66,near);
  g.rect(0,541,W,3,light);
  for (let i=0;i<25;i++) {
    const x = wrap(i*52-scroll*1.13,1300)-51;
    if (!zone && i%3 !== 1) pumpkin(g,x,575+noise(i)*22,0.62+noise(i+40)*0.55);
    else {
      g.line([[x,570],[x+8,549]],'#8aa07780',2);
      g.line([[x+4,561],[x-5,556]],'#dfba73b0',2);
    }
  }
  for (let i=0;i<17;i++) {
    const x = wrap(i*73-scroll*0.48-time*(10+i%3*11),1241)-14;
    const y = 96+noise(i+14)*450+Math.sin(i+time*1.7)*11;
    g.oval(x,y,2.5+noise(i)*3,1.5,i%3 ? '#f7d789bc' : '#df694aa0',i+time*1.2);
  }
}

export function gate(g,x) {
  if (x < -160 || x > 1200) return;
  for (const dx of [-56,56]) {
    g.rect(x+dx-8,316,16,216,'#523e36');
    g.rect(x+dx-5,317,5,211,'#bd9164');
  }
  g.round(x-79,301,158,35,5,'#283e3a');
  g.text('RIVER EXIT  →',x,318,15,paper,{ align:'center' });
  for (let y=341;y<536;y+=17) g.rect(x-5,y,10,8,'#ffe3a5');
}
