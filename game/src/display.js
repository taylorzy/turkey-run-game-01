import { W, H, ink, paper } from './draw.js';
import { FINISH, district, places } from './chase.js';
import { farmer, turkey } from './actors.js';

const green = '#203632';
const orange = '#ec8050';
const soft = '#d4b98c';
const serif = { face:'Georgia', weight:'bold' };
const centered = { align:'center' };
const right = { align:'right' };

export function action(g,label,x,y,w) {
  g.round(x,y+4,w,47,8,'#111e1dc9');
  g.round(x,y,w,47,8,orange);
  g.text(label,x+w/2,y+24,17,ink,centered);
}

function frame(g) {
  g.rect(8,8,W-16,2,'#f0cb8fb0');
  g.rect(8,H-10,W-16,2,'#f0cb8fb0');
  g.rect(8,8,2,H-16,'#f0cb8fb0');
  g.rect(W-10,8,2,H-16,'#f0cb8fb0');
}

export function title(g,time) {
  g.round(37,35,536,529,17,'#1c302cf5');
  g.round(43,41,524,517,13,'#27413a');
  g.rect(78,113,444,2,'#b88d62');
  g.text('THE THANKSGIVING GETAWAY',78,89,19,'#edbb7e');
  g.text('GRAVY',72,179,94,paper,serif);
  g.text('BREAK',69,278,109,orange,serif);
  g.text('Dinner is gaining on you.',80,355,24,paper,serif);
  g.text('Outrun the farmer. Make it to the river.',80,390,19,soft);
  action(g,'START RUN  •  ENTER',80,431,282);
  g.text('↑ ↓  SWITCH LANES     SPACE  JUMP',80,520,17,paper);
  farmer(g,639,456,1.37,time);
  turkey(g,919,499+Math.sin(time*3)*5,2.23,time);
  frame(g);
}

export function hud(g,chase,muted) {
  const zone = district(chase.distance);
  g.rect(0,0,W,76,green);
  g.rect(0,74,W,3,'#e6b779');
  g.text('GRAVY BREAK',26,25,23,paper,serif);
  g.text(places[zone].toUpperCase(),27,53,14,'#ffc18b');
  const progressX = 288;
  const progressW = 415;
  g.text('ESCAPE ROUTE',progressX,20,12,soft);
  g.text(chase.meters + ' m to river',progressX+progressW,20,15,paper,right);
  g.round(progressX,33,progressW,9,4,'#506961');
  g.round(progressX,33,Math.max(2,progressW*chase.distance/FINISH),9,4,'#f69b60');
  for (const marker of [2750,6050]) g.rect(progressX+marker/FINISH*progressW,31,2,13,'#1b312d');
  g.text('YARD',progressX,58,11,soft);
  g.text('KITCHEN',progressX+169,58,11,soft);
  g.text('RIVER',progressX+progressW,58,11,soft,right);
  g.text('BERRIES / STUNTS',753,25,13,soft);
  g.text(chase.berries + ' / ' + chase.stunts,753,51,24,paper);
  g.text('FEATHERS',926,25,13,soft);
  for (let i=0;i<3;i++) {
    const x = 931+i*33;
    g.oval(x,49,6,12,i < chase.life ? '#f0aa67' : '#52665d',0.55);
    g.line([[x-5,58],[x+3,44]],green,1.4);
  }
  g.round(13,564,W-26,31,4,'#203632ed');
  g.text('↑ ↓  MOVE    /    SPACE  JUMP    /    CLICK A LANE TO MOVE',27,579,13,paper);
  g.text(muted ? 'M   SOUND OFF' : 'M   SOUND ON',W-27,579,13,paper,right);
}

export function ending(g,chase,best) {
  const escaped = chase.mode === 'escaped';
  g.rect(0,76,W,H-76,'#14242188');
  g.round(271,121,538,398,16,'#182824');
  g.round(278,128,524,384,12,green);
  g.text(escaped ? 'RIVER GATE CLEARED' : 'THE FARMER CAUGHT UP',540,169,16,'#ecb77b',centered);
  g.text(escaped ? 'You escaped!' : 'Dinner bell!',540,224,62,paper,{ ...serif, ...centered });
  g.text(escaped ? 'Thanksgiving is off the menu.' : 'One more run before supper?',540,285,21,'#d9c8a6',centered);
  g.rect(320,319,440,2,'#576b57');
  g.text((chase.berries + chase.stunts) + ' POINTS',422,351,17,paper,centered);
  g.text('BEST ESCAPE  ' + best,651,351,17,paper,centered);
  action(g,'RUN AGAIN  •  ENTER',392,400,296);
  g.text(chase.berries + ' cranberries  +  ' + chase.stunts + ' knife stunts',540,476,15,soft,centered);
}
