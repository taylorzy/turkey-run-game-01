export const W = 1080;
export const H = 608;
export const ink = '#202b29';
export const paper = '#ffe6ad';

export class Draw {
  constructor(context) { this.c = context; }
  rect(x,y,w,h,color) {
    this.c.fillStyle = color;
    this.c.fillRect(x,y,w,h);
  }
  round(x,y,w,h,r,color) {
    const c = this.c;
    c.beginPath(); c.roundRect(x,y,w,h,r); c.fillStyle = color; c.fill();
  }
  oval(x,y,rx,ry,color,angle = 0) {
    const c = this.c;
    c.beginPath(); c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);
    c.fillStyle = color; c.fill();
  }
  poly(points,color) {
    const c = this.c;
    c.beginPath(); c.moveTo(...points[0]);
    for (const point of points.slice(1)) c.lineTo(...point);
    c.closePath(); c.fillStyle = color; c.fill();
  }
  line(points,color,width = 2) {
    const c = this.c;
    c.beginPath(); c.moveTo(...points[0]);
    for (const point of points.slice(1)) c.lineTo(...point);
    c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
  }
  text(text,x,y,size,color = paper,{ face = 'Arial', align = 'left', weight = 'bold' } = {}) {
    const c = this.c;
    c.font = weight + ' ' + size + 'px ' + face;
    c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = color;
    c.fillText(text,x,y);
  }
  at(x,y,scale,paint) {
    const c = this.c;
    c.save(); c.translate(x,y); c.scale(scale,scale);
    paint(this);
    c.restore();
  }
}
