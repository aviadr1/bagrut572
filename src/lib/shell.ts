/**
 * The drawing of the spiral: a shell cut into slabs, in study order from the outside in.
 * Slab k lies between terms k and k+1 of a_n = z q^n and the same terms one full turn later, so all slabs are similar.
 * Up to RING slabs stand still and all fit in the picture. With more, the camera follows the chosen slab: one step
 * forward is exactly one multiplication of the whole picture by 1/q.
 */
export interface Plate { color: string; label: string; done: boolean; near: boolean; /** the label is a name, not a number */ word?: boolean }
export interface Theme { bg: string; ink: string; bone: string; fg: string; light: boolean }
type Pt = [number, number];
export const RING = 12;
const TAU = 2 * Math.PI, FONT = "'Karantina Site'";

const inside = (poly: Pt[], x: number, y: number) => {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [a, b] = poly[i], [c, d] = poly[j];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) hit = !hit;
  }
  return hit;
};
/** All ways to break a name into at most three lines. */
const breaks = (text: string): string[][] => {
  const w = text.split(' '), out = [[text]];
  for (let i = 1; i < w.length; i++) {
    out.push([w.slice(0, i).join(' '), w.slice(i).join(' ')]);
    for (let j = i + 1; j < w.length; j++) out.push([w.slice(0, i).join(' '), w.slice(i, j).join(' '), w.slice(j).join(' ')]);
  }
  return out;
};

export class Shell {
  /** Camera position, counted in slabs. In a ring it rests at 0. */
  at = 0; sel = -1; plates: Plate[] = [];
  private target = 0; private raf = 0; private v = 0; private w = 0; private h = 0;
  private c: CanvasRenderingContext2D; private grit: CanvasPattern | null = null; private worn: HTMLImageElement | null = null;
  private per = 14; private turn = 0.36; private start = 0.02;
  private box = { x: 0, y: 0, w: 2, h: 2 };
  private fits = new Map<string, { lines: string[]; size: number }>();
  constructor(private cv: HTMLCanvasElement, public theme: Theme, private still: boolean, private wide: () => boolean) {
    this.c = cv.getContext('2d')!;
    new ResizeObserver(() => { this.resize(); this.draw(); }).observe(cv);
    const img = new Image();
    img.onload = () => { this.worn = img; this.paint(); };
    img.src = '/grit.png';
  }
  get ring() { return this.plates.length <= RING; }
  /** Inner edge as a part of the outer one. A long spiral must touch its next turn; a ring has none, so its slabs can be deeper. */
  private get inner() { return this.ring ? 0.36 : this.turn; }
  private get step() { return TAU / this.per; }
  private get q() { return Math.pow(this.turn, 1 / this.per); }
  /** Shows a list of slabs. `from`: how many slabs away the camera starts, for the opening movement. */
  show(plates: Plate[], sel: number, from = 0) {
    this.plates = plates; this.sel = sel; this.fits.clear();
    this.per = this.ring ? Math.max(5, plates.length) : 14;
    this.turn = this.ring ? 0.62 : 0.36;
    this.start = this.ring ? -Math.PI / 2 : 0.02;
    if (this.ring) {
      const at = this.at; this.at = 0;
      const all = plates.flatMap((_, i) => this.shape(i, 1)), xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
      const x = Math.min(...xs), y = Math.min(...ys);
      this.box = { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }; this.at = at;
    }
    this.target = this.ring ? 0 : Math.max(0, sel);
    cancelAnimationFrame(this.raf); this.raf = 0; this.v = 0;
    this.at = this.target + (this.still ? 0 : from);
    if (this.at === this.target) this.draw(); else this.run();
  }
  /** Call after a change of theme or of the state of the slabs. */
  paint() {
    if (this.worn) {
      const o = document.createElement('canvas'); o.width = o.height = this.worn.width;
      const k = o.getContext('2d')!;
      k.globalAlpha = 0.75; k.fillStyle = this.theme.bg; k.fillRect(0, 0, o.width, o.height);
      k.globalAlpha = 1; k.globalCompositeOperation = 'destination-out'; k.drawImage(this.worn, 0, 0);
      this.grit = this.c.createPattern(o, 'repeat');
    }
    this.fits.clear(); this.draw();
  }
  private resize() {
    const d = Math.min(devicePixelRatio || 1, 2);
    this.w = this.cv.clientWidth; this.h = this.cv.clientHeight; this.fits.clear();
    this.cv.width = this.w * d; this.cv.height = this.h * d; this.c.setTransform(d, 0, 0, d, 0, 0);
  }
  /** On a phone the first slabs of a long spiral have nothing outside them, so there it is drawn larger. 1 at the first slab, 0 from the sixth. */
  private get early() { return this.wide() ? 0 : Math.max(0, Math.min(1, 1 - this.at / 5)); }
  private get s(): number {
    if (this.ring) return Math.min(((this.wide() ? this.w * 0.5 : this.w) - 28) / this.box.w, (this.h - 28) / this.box.h);
    if (this.wide()) return Math.min(this.w * 0.225, this.h * 0.56);
    const far = Math.min(this.w * 0.47, this.h * 0.56), near = Math.min((this.w - 32) / 1.6, (this.h - 28) / 1.22);
    return far + (near - far) * this.early;
  }
  private get center(): Pt {
    if (this.ring) { const { x, y, w, h } = this.box, s = this.s; return [this.w * (this.wide() ? 0.26 : 0.5) - (x + w / 2) * s, this.h / 2 - (y + h / 2) * s]; }
    return this.wide() ? [this.w * 0.245, this.h * 0.5] : [this.w * (0.5 - 0.08 * this.early), this.h * 0.52 - this.s * 0.14 * this.early];
  }
  private shape(i: number, s = this.s): Pt[] {
    const gap = (0.035 * this.per) / 14, n = this.inner;
    const point = (k: number, r: number): Pt => { const R = s * Math.pow(this.q, k - this.at) * r, a = (k - this.at) * this.step + this.start; return [R * Math.cos(a), R * Math.sin(a)]; };
    return [point(i + gap, 0.99), point(i + 0.5, 1.012), point(i + 1 - gap, 0.99), point(i + 1 - gap, 1.04 * n), point(i + 0.5, 1.055 * n), point(i + gap, 1.04 * n)];
  }
  /** Chooses a slab. In a long spiral the camera moves to it with a critically damped spring; a new target takes over in the middle. */
  go(i: number) {
    this.sel = i;
    if (this.ring) { this.draw(); return; }
    this.target = Math.max(0, i);
    if (this.still) { this.at = this.target; this.draw(); } else this.run();
  }
  private run() {
    if (this.raf) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0, now - last) / 1000); last = now;
      const k = 130, x = this.at - this.target;
      this.v += (-k * x - 2 * Math.sqrt(k) * this.v) * dt; this.at += this.v * dt;
      if (Math.abs(x) < 0.002 && Math.abs(this.v) < 0.02) { this.at = this.target; this.v = 0; this.raf = 0; } else this.raf = requestAnimationFrame(tick);
      this.draw();
    };
    this.raf = requestAnimationFrame(tick);
  }
  /** Direct control while dragging a long spiral. */
  drag(at: number) { cancelAnimationFrame(this.raf); this.raf = 0; this.v = 0; this.at = Math.max(-0.4, Math.min(this.plates.length - 0.6, at)); this.sel = Math.max(0, Math.min(this.plates.length - 1, Math.round(this.at))); this.draw(); }
  hit(x: number, y: number): number | null {
    const [cx, cy] = this.center, first = Math.max(0, Math.ceil(this.at) - 10);
    for (let i = first; i < this.plates.length; i++) if (inside(this.shape(i), x - cx, y - cy)) return i;
    return null;
  }
  /** The largest type, up to `max`, in which a name fits its slab. */
  private fit(text: string, poly: Pt[], mx: number, my: number, max: number, key: string) {
    const known = this.fits.get(key);
    if (known) return known;
    const { c } = this;
    let best = { lines: [text], size: 8 };
    for (const lines of breaks(text)) {
      for (let size = max; size > best.size; size -= 0.5) {
        c.font = `700 ${size}px ${FONT}`;
        const ok = lines.every((l, k) => {
          const w = c.measureText(l).width / 2 + size * 0.18, top = my + (k - lines.length / 2) * size * 0.84, low = top + size * 0.84;
          return [[mx - w, top], [mx + w, top], [mx - w, low], [mx + w, low]].every(([x, y]) => inside(poly, x, y));
        });
        if (ok) { best = { lines, size }; break; }
      }
    }
    this.fits.set(key, best);
    return best;
  }
  draw() {
    const { c, theme: t, ring } = this;
    if (!this.w || !this.plates.length) return;
    c.clearRect(0, 0, this.w, this.h);
    c.save(); c.translate(...this.center); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    const first = Math.max(0, Math.ceil(this.at) - 10), last = Math.min(this.plates.length, Math.floor(this.at) + this.per * 4);
    const moving = ring && Math.abs(this.at) > 0.05;
    const one = (i: number) => {
      const p = this.plates[i], on = i === this.sel, path = this.shape(i);
      const out = p.word ? 0.55 : 0.5; // a name sits a little outwards, where the slab is wider
      const mx = path[1][0] * out + path[4][0] * (1 - out), my = path[1][1] * out + path[4][1] * (1 - out), size = Math.hypot(path[1][0] - path[4][0], path[1][1] - path[4][1]);
      const shown = Math.max(0, Math.min(1, i - this.at + 10)), full = p.done || p.near || on, fill = p.done ? t.bone : p.color;
      c.beginPath();
      path.forEach(([x, y], k) => { const g = on ? (ring ? 1.04 : 1.07) : 1, X = mx + (x - mx) * g, Y = my + (y - my) * g; if (k) c.lineTo(X, Y); else c.moveTo(X, Y); });
      c.closePath();
      c.globalAlpha = shown * (full ? 1 : 0.42);
      c.fillStyle = fill; c.fill();
      if (full && this.grit && size > 26 && !p.word) { c.save(); c.rotate((i - this.at) * this.step); c.scale(size / 130, size / 130); c.fillStyle = this.grit; c.fill(); c.restore(); }
      c.globalAlpha = shown;
      if (on || t.light) { c.strokeStyle = t.light ? t.ink : t.fg; c.lineWidth = on ? 5 : full ? 1.5 : 0.75; c.stroke(); }
      if (size < 20) return;
      c.fillStyle = full || t.light ? t.ink : p.color;
      if (p.word) {
        if (moving) c.globalAlpha = shown * Math.max(0, 1 - Math.abs(this.at) / 1.5);
        const { lines, size: f } = this.fit(p.label, path, mx, my, this.wide() ? 38 : 30, moving ? `${i}@${Math.round(this.at * 8)}` : String(i));
        c.font = `700 ${f}px ${FONT}`;
        lines.forEach((l, k) => c.fillText(l, mx, my + (k - (lines.length - 1) / 2) * f * 0.84));
        return;
      }
      const num = Math.min(size, ring ? 110 : size);
      if (full && this.grit && size > 26) { c.fillStyle = fill; c.beginPath(); c.arc(mx, my, num * 0.25, 0, 7); c.fill(); c.fillStyle = t.ink; } // clean paint under the number
      c.font = `700 ${num * (p.done ? 0.36 : 0.4)}px ${p.done ? 'sans-serif' : FONT}`;
      c.fillText(p.done ? '\u2713' : p.label, mx, my);
      if (full && size > 60) for (const k of [0, 2, 3, 5]) { // bolts
        const x = path[k][0] + (mx - path[k][0]) * 0.2, y = path[k][1] + (my - path[k][1]) * 0.2;
        c.beginPath(); c.arc(x, y, num * 0.016, 0, 7); c.fill();
      }
    };
    for (let i = first; i < last; i++) if (i !== this.sel) one(i);
    if (this.sel >= first && this.sel < last) one(this.sel);
    c.restore();
  }
  /** Drag distance of one slab, in pixels. */
  get pitch() { return this.s * this.step * 0.8; }
}
