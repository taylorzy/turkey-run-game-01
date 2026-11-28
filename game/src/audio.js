// Small original phrases, generated locally after the first user gesture.
const phrases={pick:[360,540],drop:[210,150],peck:[480,260],solve:[330,440,660],gobble:[190,270,180,250,160],crash:[95,420,135,570,90],alert:[320,640,320],caught:[220,190,140,90],win:[330,440,550,660,880,1100]};
export class FarmAudio {
  constructor(){this.muted=false;}
  wake(){if(!this.muted){this.context??=new AudioContext();this.context.resume();}}
  play(name){if(this.muted||!this.context)return;const a=this.context;(phrases[name]||[]).forEach((hz,i)=>{const o=a.createOscillator(),v=a.createGain(),t=a.currentTime+i*.085;o.type=name==='crash'?'sawtooth':'triangle';o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*.78,t+.14);v.gain.setValueAtTime(.001,t);v.gain.exponentialRampToValueAtTime(name==='crash'?.045:.065,t+.012);v.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(v).connect(a.destination);o.start(t);o.stop(t+.2);});}
}
