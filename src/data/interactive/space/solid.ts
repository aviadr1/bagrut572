/** Solids for the guided lessons of this topic: real 3D points, a camera that can turn, hidden edges dashed.
 *  Not a unit: the unit lookup only reads files two folders deep. */
import type { Color, Figure, Mark, Param, State, Text, Widget, XY } from '../types';

export type V3 = [number, number, number];
export type Pts = Record<string, V3>;
/** faces: strings of point names, for example "ABB'A'". The solid must be convex. */
export interface Body { pts: Pts; faces: string[] }
/** Everything is named by its points: 'SOC' is a triangle, 'SC' a segment, and in an angle the middle letter is the vertex. */
export interface Paint {
  fill?: [string, Color][]; segs?: [string, Color, string?][]; dash?: [string, Color, string?][];
  right?: string[]; angles?: [string, string?, Color?][]; dots?: string; hide?: string; only?: string;
  /** Moves a label: direction from the point, in label steps. */ at?: Record<string, XY>;
}
export interface Look { az?: number; el?: number; aspect?: number }

const names = (s: string): string[] => s.match(/[A-Z]'?/g) ?? [];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const size = (a: V3) => Math.hypot(...a);
const unit = (a: V3): V3 => add([0, 0, 0], a, 1 / (size(a) || 1));
const RAD = Math.PI / 180;

export const dist = (a: V3, b: V3) => size(sub(a, b));
export const mid = (a: V3, b: V3, t = 0.5): V3 => add(a, sub(b, a), t);
/** Angle at `v`, in degrees. */
export const angle = (a: V3, v: V3, b: V3) => Math.acos(Math.max(-1, Math.min(1, dot(unit(sub(a, v)), unit(sub(b, v)))))) / RAD;
/** Value for a live line: at most `d` decimals. */
export const num = (v: number, d = 1) => String(Number(v.toFixed(d)));

export const box = (a: number, b: number, h: number): Body => prism({ A: [0, 0, 0], B: [a, 0, 0], C: [a, b, 0], D: [0, b, 0] }, h);
export function prism(base: Pts, h: number): Body {
  const k = Object.keys(base), up = Object.fromEntries(k.map((n) => [`${n}'`, add(base[n], [0, 0, h])]));
  return { pts: { ...base, ...up }, faces: [k.join(''), k.map((n) => `${n}'`).join(''), ...k.map((n, i) => { const m = k[(i + 1) % k.length]; return `${n}${m}${m}'${n}'`; })] };
}
export function pyramid(base: Pts, S: V3): Body {
  const k = Object.keys(base);
  return { pts: { ...base, S }, faces: [k.join(''), ...k.map((n, i) => `S${n}${k[(i + 1) % k.length]}`)] };
}
/** The same solid with more named points on it. */
export const plus = (b: Body, more: Pts): Body => ({ ...b, pts: { ...b.pts, ...more } });

type Camera = (p: V3) => XY;
const camera = (az: number, el: number, c: V3): Camera => {
  const a = az * RAD, e = el * RAD;
  return (p) => { const [x, y, z] = sub(p, c); return [y * Math.cos(a) - x * Math.sin(a), z * Math.cos(e) - (x * Math.cos(a) + y * Math.sin(a)) * Math.sin(e)]; };
};
const towards = (az: number, el: number): V3 => [Math.cos(el * RAD) * Math.cos(az * RAD), Math.cos(el * RAD) * Math.sin(az * RAD), Math.sin(el * RAD)];

/** w = half the width of the picture, so that marks keep their size on screen. */
function marks(b: Body, p: Paint, cam: Camera, eye: V3, w: number): Mark[] {
  const at = (n: string) => b.pts[n], xy = (n: string) => cam(at(n)), out: Mark[] = [];
  const corners = [...new Set(b.faces.flatMap(names))], mean = corners.reduce<V3>((s, n) => add(s, at(n), 1 / corners.length), [0, 0, 0]);
  const edges = new Map<string, { of: [string, string]; seen: boolean }>();
  for (const f of b.faces) {
    const k = names(f); let n = cross(sub(at(k[1]), at(k[0])), sub(at(k[2]), at(k[0])));
    if (dot(n, sub(at(k[0]), mean)) < 0) n = add([0, 0, 0], n, -1);
    const seen = dot(unit(n), eye) > 1e-3;
    k.forEach((x, i) => { const y = k[(i + 1) % k.length], id = [x, y].sort().join(), e = edges.get(id) ?? { of: [x, y], seen: false }; e.seen ||= seen; edges.set(id, e); });
  }
  for (const [n, color] of p.fill ?? []) out.push({ m: 'poly', pts: names(n).map(xy), color, close: true, fill: true });
  for (const e of edges.values()) if (!e.seen) out.push({ m: 'seg', a: xy(e.of[0]), b: xy(e.of[1]), color: 'muted', dash: true, width: 1.5 });
  for (const e of edges.values()) if (e.seen) out.push({ m: 'seg', a: xy(e.of[0]), b: xy(e.of[1]), color: 'fg', width: 1.8 });
  const line = (dash: boolean) => ([n, color, label]: [string, Color, string?]) => {
    const [i, j] = names(n), a = xy(i), z = xy(j); out.push({ m: 'seg', a, b: z, color, dash, width: 3 });
    if (label) out.push({ m: 'text', at: [(a[0] + z[0]) / 2 + 0.07 * w, (a[1] + z[1]) / 2 + 0.03 * w], text: label, color, size: 15 });
  };
  (p.dash ?? []).forEach(line(true)); (p.segs ?? []).forEach(line(false));
  for (const n of p.right ?? []) {
    const [i, v, j] = names(n).map(at), d = Math.min(0.1 * w, 0.35 * dist(i, v), 0.35 * dist(j, v)), u = add([0, 0, 0], unit(sub(i, v)), d), t = add([0, 0, 0], unit(sub(j, v)), d);
    out.push({ m: 'poly', pts: [add(v, u), add(add(v, u), t), add(v, t)].map(cam), color: 'fg' });
  }
  for (const [n, label, color = 'b'] of p.angles ?? []) {
    const [i, v, j] = names(n).map(at), u = unit(sub(i, v)), t = unit(sub(j, v)), d = Math.min(0.26 * w, 0.45 * dist(i, v), 0.45 * dist(j, v));
    out.push({ m: 'poly', pts: Array.from({ length: 13 }, (_, k) => cam(add(v, unit(add(add([0, 0, 0], u, 1 - k / 12), t, k / 12)), d))), color });
    if (label) { const q = cam(add(v, unit(add(u, t)), d + 0.15 * w)); out.push({ m: 'text', at: [q[0], q[1] - 0.035 * w], text: label, color, size: 15 }); }
  }
  for (const n of names(p.dots ?? '')) out.push({ m: 'dot', at: xy(n), color: 'b', r: 5 });
  const c = cam(mean), hidden = names(p.hide ?? ''), shown = p.only ? names(p.only) : Object.keys(b.pts);
  for (const n of shown) if (!hidden.includes(n)) {
    const q = xy(n), own = p.at?.[n], same = own ? [n] : shown.filter((o) => !hidden.includes(o) && !p.at?.[o] && Math.hypot(xy(o)[0] - q[0], xy(o)[1] - q[1]) < 0.01 * w);
    if (same[0] !== n) continue; // points that hide each other share one label
    const d: XY = own ?? (corners.includes(n) ? [q[0] - c[0], q[1] - c[1]] : [0.55, -0.85]), l = own ? 1 : Math.hypot(...d) || 1;
    out.push({ m: 'text', at: [q[0] + (d[0] / l) * 0.115 * w, q[1] + (d[1] / l) * 0.105 * w - 0.035 * w], text: same.join(', ') });
  }
  return out;
}

export function solid(label: string, body: Body, paint: Paint = {}, { az = 35, el = 20, aspect = 0.66 }: Look = {}): Figure {
  const all = Object.values(body.pts), flat = all.map(camera(az, el, [0, 0, 0])), eye = towards(az, el);
  const [x0, x1, y0, y1] = [0, 1].flatMap((i) => [Math.min(...flat.map((q) => q[i])), Math.max(...flat.map((q) => q[i]))]);
  const w = Math.max((x1 - x0) / 2, (y1 - y0) / 2 / aspect) / 0.78, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cam = camera(az, el, [0, 0, 0]);
  return { label, x: [-w, w], aspect, axes: false, grid: false, draw: marks(body, paint, (p) => { const q = cam(p); return [q[0] - cx, q[1] - cy]; }, eye, w) };
}

/** Slider that turns the solid. */
export const turn = (init: number, min = 0, max = 180, step = 5): Param => ({ id: 'az', label: 'סיבוב הגוף', min, max, step, init, show: (v) => `${v}^\\circ` });
/** Slider for the height of the eye: 0 = level with the base. */
export const tilt = (init: number, max = 60, step = 10): Param => ({ id: 'el', label: 'גובה המבט', min: 0, max, step, init, show: (v) => `${v}^\\circ` });
/** Slider that chooses one of several named things; `tex` writes the name. */
export const pick = (id: string, label: Text, list: string[], tex = (n: string) => n, init = 0): Param => ({ id, label, min: 0, max: list.length - 1, step: 1, init, show: (v) => tex(list[v]) });

/** A solid that turns with s.az (and s.el), painted by the state. The frame fits every direction. */
export function solidWidget(label: string, body: Body | ((s: State) => Body), params: Param[], paint: (s: State) => Paint, o: Look & { read?: Widget['read'] } = {}): Widget {
  const at0 = Object.fromEntries(params.map((p) => [p.id, p.max])), of = typeof body === 'function' ? body : () => body, all = Object.values(of(at0).pts);
  const { az = 35, el = 20, aspect = 0.7 } = o, top = params.find((p) => p.id === 'el')?.max ?? el;
  const c = [0, 1, 2].map((i) => (Math.min(...all.map((p) => p[i])) + Math.max(...all.map((p) => p[i]))) / 2) as V3;
  const r = Math.max(...all.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1]))), h = Math.max(...all.map((p) => p[2])) / 2;
  const views = [0, top / 2, top], tall = Math.max(...views.map((e) => h * Math.cos(e * RAD) + r * Math.sin(e * RAD)));
  const w = Math.max(r / 0.82, tall / aspect / 0.84);
  return { label, x: [-w, w], aspect, axes: false, grid: false, params, read: o.read, draw: (s) => { const e = s.el ?? el, a = s.az ?? az; return marks(of(s), paint(s), camera(a, e, c), towards(a, e), w); } };
}
