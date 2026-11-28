import { Chase, FINISH, RUNNER_X, LANES, district } from './chase.js';
import { Draw, W, H, ink, paper } from './draw.js';
import { farmer, obstacle, turkey } from './actors.js';
import { gate, landscape } from './landscape.js';
import { hud, title, ending } from './display.js';
import { bindControls } from './controls.js';
import { Sound } from './sound.js';

class Getaway extends Phaser.Scene {
  create() {
    this.chase = new Chase();
    this.soundtrack = new Sound();
    this.texture = this.textures.createCanvas('illustration',W,H);
    this.drawing = new Draw(this.texture.getContext());
    this.add.image(0,0,'illustration').setOrigin(0);
    this.best = Number(localStorage.getItem('gravy-break-best')) || 0;
    bindControls(this,(key,pointer) => this.act(key,pointer));
  }

  act(key,pointer) {
    const chase = this.chase;
    if (key === 'mute' || (key === 'click' && chase.mode !== 'title' && pointer.y >= 564 && pointer.x >= 937)) {
      this.soundtrack.muted = !this.soundtrack.muted;
      this.soundtrack.wake();
      return;
    }
    const titleClick = chase.mode === 'title' && pointer?.x >= 80 && pointer.x <= 362 && pointer.y >= 431 && pointer.y <= 482;
    const endClick = chase.mode !== 'title' && pointer?.x >= 392 && pointer.x <= 688 && pointer.y >= 400 && pointer.y <= 451;
    if (key === 'restart' || (chase.mode !== 'run' && (key === 'start' || titleClick || endClick))) {
      this.soundtrack.wake();
      this.soundtrack.play('start');
      chase.reset();
    } else if (chase.mode === 'run') {
      if (key === 'jump' && chase.jump()) this.soundtrack.play('jump');
      if (key === 'up' || key === 'down') {
        chase.steer(chase.lane + (key === 'up' ? -1 : 1));
        this.soundtrack.play('move');
      }
      if (key === 'click' && pointer.y >= 321 && pointer.y < 542) {
        const lane = Math.max(0, Math.min(2, Math.floor((pointer.y-321)/72)));
        if (lane === chase.lane && chase.jump()) this.soundtrack.play('jump');
        chase.steer(lane);
      }
    }
  }

  update(time,delta) {
    const chase = this.chase;
    if (chase.mode === 'run') {
      chase.step(Math.min(delta/1000,0.05),cue => this.soundtrack.play(cue));
      if (chase.mode === 'escaped' && chase.berries + chase.stunts > this.best) {
        this.best = chase.berries + chase.stunts;
        localStorage.setItem('gravy-break-best',String(this.best));
      }
    }
    this.paint(time/1000);
  }

  paint(time) {
    const chase = this.chase;
    const g = this.drawing;
    const distance = chase.distance;
    landscape(g,district(distance),distance,time);
    if (chase.mode === 'title') {
      title(g,time);
    } else {
      gate(g,RUNNER_X+FINISH-distance);
      this.paintChase(g,chase,time);
      hud(g,chase,this.soundtrack.muted);
      if (chase.mode === 'escaped' || chase.mode === 'caught') ending(g,chase,this.best);
    }
    this.texture.refresh();
  }

  paintChase(g,chase,time) {
    const y = LANES[0] + chase.track*72;
    const pursuerX = RUNNER_X - 57 - chase.life*37;
    const pursuerY = LANES[0]+chase.farmerTrack*72;
    const sprites = [
      { y:pursuerY, draw:() => farmer(g,pursuerX,pursuerY,0.91,time) },
      { y, draw:() => {
        if (chase.lift > 0) g.oval(RUNNER_X-8,y,32-chase.lift/7,6,'#302a2870');
        if (chase.grace > 0 && Math.floor(time*13)%2) g.c.globalAlpha = 0.58;
        turkey(g,RUNNER_X,y-chase.lift,0.86,time,chase.lift > 0);
        g.c.globalAlpha = 1;
      } },
    ];
    for (const piece of chase.pieces) {
      const x = RUNNER_X+piece.at-chase.distance;
      if ((piece.spent && piece.kind === '*') || x < -60 || x > W+65) continue;
      const laneY = LANES[piece.lane];
      sprites.push({ y:laneY, draw:() => obstacle(g,piece.kind,x,laneY,time) });
    }
    for (const sprite of sprites.sort((a,b) => a.y-b.y)) sprite.draw();
    if (chase.noticeTime > 0) {
      const top = Math.max(84,y-chase.lift-114);
      g.round(RUNNER_X-102,top,204,28,7,chase.notice.startsWith('FARMER') ? '#71353a' : ink);
      g.text(chase.notice,RUNNER_X,top+14,13,paper,{ align:'center' });
    }
  }
}

new Phaser.Game({
  type: Phaser.CANVAS,
  width: W,
  height: H,
  parent: 'stage',
  backgroundColor: '#203632',
  banner: false,
  audio: { noAudio:true },
  scale: { mode:Phaser.Scale.FIT, autoCenter:Phaser.Scale.CENTER_BOTH },
  scene: Getaway,
});
