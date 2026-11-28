import { Farm, WIDTH, HEIGHT } from './farm.js';
import { Brush, background, paintFarm, interfacePaint } from './art.js';
import { FarmAudio } from './audio.js';

class NoDinner extends Phaser.Scene {
  create(){
    this.farm=new Farm();this.audio=new FarmAudio();this.zoom=1;this.camera={x:0,y:88};
    this.texture=this.textures.createCanvas('farm-illustration',WIDTH,HEIGHT);
    this.brush=new Brush(this.texture.getContext());this.add.image(0,0,'farm-illustration').setOrigin(0);
    this.back=document.createElement('canvas');this.back.width=WIDTH;this.back.height=HEIGHT;background(this.back);
    this.keys=this.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT');
    this.input.keyboard.on('keydown',e=>{if(e.repeat)return;this.audio.wake();
      if(e.code==='KeyM')this.audio.muted=!this.audio.muted;
      else if(e.code==='KeyZ')this.zoom=this.zoom===1?1.4:1;
      else if(e.code==='KeyR'||e.code==='Enter'&&this.farm.mode!=='play')this.farm.reset();
      else if(e.code==='Space'){e.preventDefault();this.farm.carry();}
      else if(e.code==='KeyE')this.farm.interact();else if(e.code==='KeyG')this.farm.gobble();
    });
    this.input.on('pointerdown',p=>{this.audio.wake();
      if(this.farm.mode==='title'){if(p.x>87&&p.x<510&&p.y>546&&p.y<605)this.farm.reset();return;}
      if(this.farm.mode!=='play'){if(p.x>390&&p.x<810&&p.y>538&&p.y<589)this.farm.reset();return;}
      if(p.y<88&&p.x>1040){if(p.y<43)this.zoom=this.zoom===1?1.4:1;else this.audio.muted=!this.audio.muted;return;}
      if(p.y>735&&p.x>912){const index=Math.floor((p.x-912)/91);if(index===0)this.farm.carry();else if(index===1)this.farm.interact();else this.farm.gobble();return;}
      if(p.y>88&&p.y<730)this.farm.walkTo(this.camera.x+p.x/this.zoom,this.camera.y+(p.y-88)/this.zoom);
    });
    this.input.on('wheel',(_p,_objects,_dx,dy)=>{this.zoom=dy<0?1.4:1;});
    // Read-only observations are useful for browser assertions and accessibility.
    window.farmState=()=>JSON.parse(JSON.stringify({mode:this.farm.mode,time:this.farm.time,player:this.farm.player,farmer:this.farm.farmer,flags:this.farm.flags,held:this.farm.held,items:this.farm.items,hidden:this.farm.hidden,coopOpen:this.farm.coopOpen,equipmentOpen:this.farm.equipmentOpen,cooldown:this.farm.cooldown,muted:this.audio.muted}));
    // Explicit QA mode only. Successful playthrough tests do not use this fixture.
    if(new URLSearchParams(location.search).has('qa'))window.farmFixture=fn=>fn(this.farm);
  }
  update(time,delta){const k=this.keys;if(!k)return;
    this.farm.step(Math.min(delta/1000,.05),{x:Number(k.D.isDown||k.RIGHT.isDown)-Number(k.A.isDown||k.LEFT.isDown),y:Number(k.S.isDown||k.DOWN.isDown)-Number(k.W.isDown||k.UP.isDown)});
    for(const cue of this.farm.events.splice(0))this.audio.play(cue);
    const z=this.farm.mode==='play'?this.zoom:1;
    this.camera.x=Math.max(0,Math.min(WIDTH-WIDTH/z,this.farm.player.x-WIDTH/z/2));
    this.camera.y=Math.max(88,Math.min(730-642/z,this.farm.player.y-642/z/2));
    const c=this.brush.c;c.save();c.beginPath();c.rect(0,88,WIDTH,642);c.clip();c.translate(0,88);c.scale(z,z);c.translate(-this.camera.x,-this.camera.y);
    paintFarm(this.brush,this.farm,this.back,time/1000);c.restore();
    interfacePaint(this.brush,this.farm,this.audio.muted,time/1000);this.texture.refresh();
  }
}
new Phaser.Game({type:Phaser.CANVAS,width:WIDTH,height:HEIGHT,parent:'stage',banner:false,backgroundColor:'#293b32',audio:{noAudio:true},scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:NoDinner});
