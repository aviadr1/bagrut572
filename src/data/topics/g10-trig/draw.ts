/**
 * Drawings of triangles and quadrilaterals from coordinates. One description, three uses:
 * `shape` for exercises, `pic` / `marks` for guided lessons, and components/figures/g10-trig/Shape.tsx for the text of a unit.
 */
import type { PlotFigure, Pt, Tone } from '../../types.ts';
import type { Color, Figure as Pic, Mark } from '../../interactive/types.ts';

export interface Shape {
  /** what is drawn, without the answer */ alt: string;
  /** one letter for each point */ pts: Record<string, Pt>;
  /** outlines, for example ['ABC']; the first one decides which side is "outside" */ of: string[];
  /** more segments */ lines?: string[]; dash?: string[];
  /** text beside a segment: { AB: '8' }. A segment that is only named here is not drawn. */ s?: Record<string, string>;
  /** text in an angle, the vertex in the middle: { BAC: '35°' }. '' draws the arc alone. */ a?: Record<string, string>;
  /** right angles, the vertex in the middle */ right?: string[];
  /** equal segments get the same number of ticks */ ticks?: string[][];
  /** the text goes on the other side of the segment */ flip?: string[];
  tone?: Record<string, Tone>; /** points without a letter */ hide?: string[]; /** moves the letter of a point: pixels right and up from the point, instead of outwards */ at?: Record<string, Pt>;
  /** greatest height in pixels when the drawing is 340 wide */ tall?: number;
}
const W = 340, PAD = 34;
export const rad = (d: number) => (d * Math.PI) / 180;
export const sin = (d: number) => Math.sin(rad(d));
export const cos = (d: number) => Math.cos(rad(d));
export const tan = (d: number) => Math.tan(rad(d));
export const asin = (v: number) => (Math.asin(v) * 180) / Math.PI;
export const acos = (v: number) => (Math.acos(v) * 180) / Math.PI;
export const atan = (v: number) => (Math.atan(v) * 180) / Math.PI;
/** The point at distance r from `o`, in direction d degrees. */
export const to = (o: Pt, r: number, d: number): Pt => [o[0] + r * cos(d), o[1] + r * sin(d)];
const r4 = (v: number) => Math.round(v * 1e4) / 1e4 + 0;
const deg = (a: Pt, b: Pt) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;

interface Text { at: Pt; text: string; tone?: Tone }
export interface Layout { x: Pt; y: Pt; polys: { pts: Pt[]; tone: Tone }[]; segs: { a: Pt; b: Pt; tone?: Tone; dash?: boolean; thin?: boolean }[]; arcs: { at: Pt; r: number; from: number; to: number; tone: Tone }[]; texts: Text[] }

/** Everything in the units of the drawing; `r` of an arc too. */
export function layout(q: Shape): Layout {
  const at = (n: string) => { const v = q.pts[n]; if (!v) throw new Error(`no point ${n}`); return v; };
  const all = Object.values(q.pts), xs = all.map((v) => v[0]), ys = all.map((v) => v[1]);
  const bx: Pt = [Math.min(...xs), Math.max(...xs)], by: Pt = [Math.min(...ys), Math.max(...ys)];
  const tall = q.tall ?? 270;
  const u = Math.max((bx[1] - bx[0]) / (W - 2 * PAD), (by[1] - by[0]) / (tall - 2 * PAD));
  const mx = (bx[0] + bx[1]) / 2;
  const x: Pt = [r4(mx - (W / 2) * u), r4(mx + (W / 2) * u)], y: Pt = [r4(by[0] - PAD * u), r4(by[1] + PAD * u)];
  const body = [...q.of[0]!].map(at), mid: Pt = [0, 1].map((i) => body.reduce((t, v) => t + v[i]!, 0) / body.length) as Pt;
  const tone = (k: string): Tone | undefined => q.tone?.[k];
  const segs: Layout['segs'] = [], texts: Text[] = [], arcs: Layout['arcs'] = [];
  const seg = (k: string, dash = false) => segs.push({ a: at(k[0]!), b: at(k[1]!), tone: tone(k), dash });
  q.lines?.forEach((k) => seg(k)); q.dash?.forEach((k) => seg(k, true));
  for (const [k, text] of Object.entries(q.s ?? {})) {
    if (tone(k) && !q.lines?.includes(k) && !q.dash?.includes(k)) seg(k);
    const a = at(k[0]!), b = at(k[1]!), l = Math.hypot(b[0] - a[0], b[1] - a[1]), m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let n: Pt = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
    if (n[0] * (m[0] - mid[0]) + n[1] * (m[1] - mid[1]) < 0) n = [-n[0], -n[1]];
    if (q.flip?.includes(k)) n = [-n[0], -n[1]];
    // a long text beside a steep segment needs more room
    const d = (15 + Math.max(0, text.length - 1) * 4.2 * Math.abs(n[0])) * u;
    texts.push({ at: [m[0] + n[0] * d, m[1] + n[1] * d], text, tone: tone(k) ?? 1 });
  }
  for (const [k, text] of Object.entries(q.a ?? {})) {
    const o = at(k[1]!); let from = deg(o, at(k[0]!)), end = deg(o, at(k[2]!));
    if ((end - from + 720) % 360 > 180) [from, end] = [end, from];
    const w = (end - from + 720) % 360, half = rad(w / 2), r = w < 28 ? 34 : 24;
    arcs.push({ at: o, r: r * u, from, to: from + w, tone: tone(k) ?? 4 });
    if (text) { const d = Math.max(r + 9 + text.length * 3.2, Math.min(74, (6 + text.length * 2.6) / Math.sin(half))) * u; texts.push({ at: to(o, d, from + w / 2), text, tone: tone(k) ?? 4 }); }
  }
  for (const k of q.right ?? []) {
    const o = at(k[1]!), s = 11 * u, A = to(o, s, deg(o, at(k[0]!))), B = to(o, s, deg(o, at(k[2]!))), c: Pt = [A[0] + B[0] - o[0], A[1] + B[1] - o[1]];
    segs.push({ a: A, b: c, tone: 4, thin: true }, { a: c, b: B, tone: 4, thin: true });
  }
  q.ticks?.forEach((group, g) => group.forEach((k) => {
    const a = at(k[0]!), b = at(k[1]!), d = deg(a, b), m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    for (let i = 0; i <= g; i++) { const c = to(m, (i - g / 2) * 5 * u, d); segs.push({ a: to(c, 5 * u, d + 90), b: to(c, 5 * u, d - 90), tone: tone(k) ?? 1, thin: true }); }
  }));
  for (const [n, v] of Object.entries(q.pts)) {
    if (q.hide?.includes(n)) continue;
    const l = Math.hypot(v[0] - mid[0], v[1] - mid[1]) || 1, o = q.at?.[n] ?? [((v[0] - mid[0]) / l) * 15, ((v[1] - mid[1]) / l) * 15];
    texts.push({ at: [v[0] + o[0] * u, v[1] + o[1] * u], text: n });
  }
  return { x, y, polys: q.of.map((p, i) => ({ pts: [...p].map(at), tone: (tone(p) ?? (i + 1)) as Tone })), segs, arcs, texts };
}
const pt = (v: Pt): Pt => [r4(v[0]), r4(v[1])];

/** For exercises. */
export function shape(q: Shape): PlotFigure {
  const g = layout(q), u = (g.x[1] - g.x[0]) / W;
  return {
    kind: 'plot', alt: q.alt, x: g.x, y: g.y, square: true, axes: false, numbers: false,
    polygons: g.polys.map((p) => ({ of: p.pts.map(pt), color: p.tone })),
    segments: g.segs.map((s) => ({ from: pt(s.a), to: pt(s.b), color: s.tone ?? 2, dash: s.dash })),
    curves: [
      ...g.arcs.map((c) => ({ f: [`${r4(c.at[0])}+${r4(c.r)}cos(t)`, `${r4(c.at[1])}+${r4(c.r)}sin(t)`].map((s) => s.replace('+-', '-')) as [string, string], from: r4(rad(c.from)), to: r4(rad(c.to)), color: c.tone })),
      // each text is the label of a curve without length: only curves can have a label exactly where it is wanted
      ...g.texts.map((t) => ({ f: [`${r4(t.at[0])}`, `${r4(t.at[1])}`] as [string, string], from: 0, to: 1, color: t.tone ?? (5 as Tone), label: t.text, labelAt: pt([t.at[0] - t.text.length * 4.3 * u, t.at[1] - 5.5 * u]) })),
    ],
  };
}
const COLORS: Color[] = ['a', 'b', 'c', 'd', 'e'];
const name = (t: Tone | undefined, or: Color): Color => (t ? COLORS[t - 1]! : or);
/** For the widgets of guided lessons: the frame has to be fixed there, so only the marks. */
export function marks(q: Shape): Mark[] {
  const g = layout(q), u = (g.x[1] - g.x[0]) / W;
  return [
    ...g.polys.map((p): Mark => ({ m: 'poly', pts: p.pts, close: true, fill: true, color: name(p.tone, 'a') })),
    ...g.segs.map((s): Mark => ({ m: 'seg', a: s.a, b: s.b, dash: s.dash, color: name(s.tone, 'b'), width: s.thin ? 1.5 : 2.5 })),
    ...g.arcs.map((c): Mark => ({ m: 'arc', at: c.at, rpx: c.r / u, from: c.from, to: c.to, color: name(c.tone, 'd') })),
    ...g.texts.map((t): Mark => ({ m: 'text', at: t.at, text: t.text, dy: 5, color: name(t.tone, 'fg') })),
  ];
}
/** A still picture for a step of a guided lesson. */
export function pic(q: Shape): Pic {
  const g = layout({ tall: 220, ...q });
  return { label: q.alt, x: g.x, y: g.y, aspect: (g.y[1] - g.y[0]) / (g.x[1] - g.x[0]), axes: false, grid: false, draw: marks({ tall: 220, ...q }) };
}
