const phrases = {
  jump:[250,520], berry:[640,960,1280], clear:[440,740], hit:[155,100,63],
  start:[330,440,660], win:[330,440,550,660,880], move:[190],
};

export class Sound {
  wake() {
    if (this.muted) return;
    this.audio ??= new AudioContext();
    if (this.audio.state === 'suspended') this.audio.resume();
  }
  play(name) {
    if (this.muted || !this.audio) return;
    phrases[name]?.forEach((frequency, index) => {
      const start = this.audio.currentTime + index * 0.067;
      const note = this.audio.createOscillator();
      const volume = this.audio.createGain();
      note.type = name === 'hit' ? 'sawtooth' : 'triangle';
      note.frequency.value = frequency;
      volume.gain.setValueAtTime(0.001, start);
      volume.gain.exponentialRampToValueAtTime(0.09, start + 0.012);
      volume.gain.exponentialRampToValueAtTime(0.001, start + 0.15);
      note.connect(volume).connect(this.audio.destination);
      note.start(start);
      note.stop(start + 0.16);
    });
  }
}
