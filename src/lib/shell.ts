/**
 * The map of the site: a shell whose chambers are the units, in study order.
 * Chamber k lies between terms k and k+1 of a_n = z q^n and the same terms one full turn later, so all chambers are
 * similar, and moving one unit forward is exactly one multiplication of the whole picture by 1/q.
 */
export interface Plate { color: string; label: string; done: boolean; near: boolean }
export interface Theme { bg: string; ink: string; bone: string; fg: string; light: boolean }
const PER = 14, TURN = 0.36, STEP = (2 * Math.PI) / PER, Q = Math.pow(TURN, 1 / PER), START = 0.02;

export class Shell {
  at = 0; private target = 0; private raf = 0; private v = 0; private w = 0; private h = 0;
  private c: CanvasRenderingContext2D; private grit: CanvasPattern | null = null;
  constructor(private cv: HTMLCanvasElement, public plates: Plate[], public theme: Theme, private still: boolean, private wide: () => boolean) {
    this.c = cv.getContext('2d')!;
    new ResizeObserver(() => { this.resize(); this.draw(); }).observe(cv);
    const img = new Image();
    img.onload = () => { this.worn = img; this.paint(); };
    img.src = '/grit.png';
  }
  private worn: HTMLImageElement | null = null;
  /** Call after a change of theme or plates. */
  paint() {
    if (this.worn) {
      const o = document.createElement('canvas'); o.width = o.height = this.worn.width;
      const k = o.getContext('2d')!;
      k.globalAlpha = 0.75; k.fillStyle = this.theme.bg; k.fillRect(0, 0, o.width, o.height);
      k.globalAlpha = 1; k.globalCompositeOperation = 'destination-out'; k.drawImage(this.worn, 0, 0);
      this.grit = this.c.createPattern(o, 'repeat');
    }
    this.draw();
  }
  private resize() {
    const d = Math.min(devicePixelRatio || 1, 2);
    this.w = this.cv.clientWidth; this.h = this.cv.clientHeight;
    this.cv.width = this.w * d; this.cv.height = this.h * d; this.c.setTransform(d, 0, 0, d, 0, 0);
  }
  /** On a phone the first plates have nothing outside them, so there the whole shell is drawn larger and fills the canvas. 1 at the first plate, 0 from the sixth. */
  private get early() { return this.wide() ? 0 : Math.max(0, Math.min(1, 1 - this.at / 5)); }
  private get s(): number {
    if (this.wide()) return Math.min(this.w * 0.225, this.h * 0.56);
    const far = Math.min(this.w * 0.47, this.h * 0.56), near = Math.min((this.w - 32) / 1.6, (this.h - 28) / 1.22);
    return far + (near - far) * this.early;
  }
  private get center(): [number, number] { return this.wide() ? [this.w * 0.245, this.h * 0.5] : [this.w * (0.5 - 0.08 * this.early), this.h * 0.52 - this.s * 0.14 * this.early]; }
  private point(i: number, r = 1): [number, number] {
    const s = this.s * Math.pow(Q, i - this.at) * r, a = (i - this.at) * STEP + START;
    return [s * Math.cos(a), s * Math.sin(a)];
  }
  /** Moves to a plate with a critically damped spring; a new target takes over in the middle of the movement. */
  go(i: number) {
    this.target = Math.max(0, Math.min(this.plates.length - 1, i));
    if (this.still) { this.at = this.target; this.draw(); return; }
    if (this.raf) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000); last = now;
      const k = 130, x = this.at - this.target;
      this.v += (-k * x - 2 * Math.sqrt(k) * this.v) * dt; this.at += this.v * dt;
      if (Math.abs(x) < 0.002 && Math.abs(this.v) < 0.02) { this.at = this.target; this.v = 0; this.raf = 0; } else this.raf = requestAnimationFrame(tick);
      this.draw();
    };
    this.raf = requestAnimationFrame(tick);
  }
  /** Direct control while dragging. */
  drag(at: number) { cancelAnimationFrame(this.raf); this.raf = 0; this.v = 0; this.at = Math.max(-0.4, Math.min(this.plates.length - 0.6, at)); this.draw(); }
  hit(x: number, y: number): number | null {
    const [cx, cy] = this.center, dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy) / this.s, a = Math.atan2(dy, dx) - START;
    for (let m = -1; m < 4; m++) {
      const u = a / STEP + m * PER, size = Math.pow(Q, u), i = Math.floor(u + this.at);
      if (r <= size && r > size * TURN && i >= 0 && i < this.plates.length) return i;
    }
    return null;
  }
  draw() {
    const { c, theme: t } = this, sel = Math.round(this.at);
    if (!this.w) return;
    c.clearRect(0, 0, this.w, this.h);
    c.save(); c.translate(...this.center); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    const first = Math.max(0, Math.ceil(this.at) - 10), last = Math.min(this.plates.length, Math.floor(this.at) + PER * 4);
    const one = (i: number) => {
      const p = this.plates[i], on = i === sel;
      const path = [this.point(i + 0.035, 0.99), this.point(i + 0.5, 1.012), this.point(i + 0.965, 0.99), this.point(i + PER + 0.965, 1.04), this.point(i + PER + 0.5, 1.055), this.point(i + PER + 0.035, 1.04)];
      const mx = (path[1][0] + path[4][0]) / 2, my = (path[1][1] + path[4][1]) / 2, size = Math.hypot(path[1][0] - path[4][0], path[1][1] - path[4][1]);
      c.globalAlpha = Math.max(0, Math.min(1, i - this.at + 10));
      c.beginPath();
      path.forEach(([x, y], k) => { const g = on ? 1.07 : 1, X = mx + (x - mx) * g, Y = my + (y - my) * g; if (k) c.lineTo(X, Y); else c.moveTo(X, Y); });
      c.closePath();
      const full = p.done || p.near || on;
      c.fillStyle = p.done ? t.bone : t.light && !on ? (p.near ? t.ink : 'rgba(18,20,15,.72)') : t.light ? '#ffffff' : p.color;
      if (!full && !t.light) c.globalAlpha *= 0.42;
      c.fill();
      if (full && this.grit && size > 26) { c.save(); c.rotate((i - this.at) * STEP); c.scale(size / 130, size / 130); c.fillStyle = this.grit; c.fill(); c.restore(); }
      c.globalAlpha = Math.max(0, Math.min(1, i - this.at + 10));
      if (on) { c.strokeStyle = t.light ? t.ink : t.fg; c.lineWidth = 5; c.stroke(); }
      if (size < 20) return;
      if (full && this.grit && size > 26) { // clean paint under the number
        c.fillStyle = p.done ? t.bone : t.light && !on ? t.ink : t.light ? '#ffffff' : p.color;
        c.beginPath(); c.arc(mx, my, size * 0.25, 0, 7); c.fill();
      }
      c.fillStyle = t.light && !on && !p.done ? p.color : full ? t.ink : p.color;
      c.font = `700 ${size * (p.done ? 0.36 : 0.4)}px ${p.done ? 'sans-serif' : "'Karantina Site'"}`;
      c.fillText(p.done ? '\u2713' : p.label, mx, my);
      if (full && size > 60) for (const k of [0, 2, 3, 5]) { // bolts
        const x = path[k][0] + (mx - path[k][0]) * 0.2, y = path[k][1] + (my - path[k][1]) * 0.2;
        c.beginPath(); c.arc(x, y, size * 0.016, 0, 7); c.fill();
      }
    };
    for (let i = first; i < last; i++) if (i !== sel) one(i);
    if (sel >= first && sel < last) one(sel);
    c.restore();
  }
  /** Drag distance of one plate, in pixels. */
  get pitch() { return this.s * STEP * 0.8; }
}
