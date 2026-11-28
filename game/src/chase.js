export const FINISH = 8700;
export const RUNNER_X = 280;
export const LANES = [366, 438, 510];
export const places = ['Pumpkin Yard', 'Carving Room', 'River Gate'];
export const district = distance => distance < 2750 ? 0 : distance < 6050 ? 1 : 2;

const rows = [
  '.h*', '*.h', 'h*.', '*hh', 'h.*', 'h*h',
  'k*o', 'o*k', '*ko', 'ok*', 'k.o', 'o*k', '*ok',
  '*hk', 'o*k', 'kh*', '*ko', 'ho*', 'k*h',
];

export class Chase {
  constructor() {
    this.reset();
    this.mode = 'title';
  }
  reset() {
    this.mode = 'run';
    this.distance = 0;
    this.lane = 1;
    this.track = 1;
    this.farmerTrack = 1;
    this.jumpTime = 0;
    this.life = 3;
    this.berries = 0;
    this.stunts = 0;
    this.grace = 0;
    this.notice = '';
    this.noticeTime = 0;
    this.pieces = rows.flatMap((row, index) => [...row].flatMap((kind, lane) =>
      kind === '.' ? [] : [{ at: 640 + index * 420, lane, kind, spent: false }]));
  }
  steer(lane) { this.lane = Math.max(0, Math.min(2, lane)); }
  jump() {
    if (this.jumpTime > 0) return false;
    this.jumpTime = 0.8;
    return true;
  }
  get lift() { return Math.sin(Math.PI * this.jumpTime / 0.8) * 100; }
  get meters() { return Math.ceil((FINISH - this.distance) / 30); }
  step(dt, cue) {
    if (this.mode !== 'run') return;
    this.distance = Math.min(FINISH, this.distance + dt * (236 + 60 * this.distance / FINISH));
    const change = this.lane - this.track;
    this.track += Math.sign(change) * Math.min(Math.abs(change), dt * 6.7);
    this.farmerTrack += (this.track - this.farmerTrack) * dt * 2.4;
    this.jumpTime = Math.max(0, this.jumpTime - dt);
    this.grace = Math.max(0, this.grace - dt);
    this.noticeTime -= dt;
    for (const piece of this.pieces) {
      if (piece.spent || Math.abs(piece.at - this.distance) > 29 || Math.abs(piece.lane - this.track) > 0.47) continue;
      piece.spent = true;
      if (piece.kind === '*') {
        this.berries++;
        this.notice = '+1 CRANBERRY';
        cue('berry');
      } else if (this.lift > 43 && piece.kind !== 'o') {
        if (piece.kind === 'k') this.stunts++;
        this.notice = piece.kind === 'k' ? 'KNIFE CLEARED  +1 STUNT' : 'CLEAN LEAP';
        cue('clear');
      } else if (!this.grace) {
        this.life--;
        this.grace = 1.5;
        this.notice = 'FARMER GAINING!';
        cue('hit');
        if (!this.life) this.mode = 'caught';
      } else continue;
      this.noticeTime = 0.85;
    }
    if (this.mode === 'run' && this.distance === FINISH) {
      this.mode = 'escaped';
      cue('win');
    }
  }
}
