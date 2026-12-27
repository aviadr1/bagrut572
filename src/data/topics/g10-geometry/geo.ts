/**
 * Drawings of plane geometry from exact points, with angle marks, equal marks and parallel marks.
 * `pic` makes a picture for guided lessons and unit texts, `fig` the same picture for an exercise, `marks` the content of a widget.
 * A drawing that contradicts its own marks (a right angle that is not right, a length out of scale) is collected in `ISSUES`, which a test reads.
 *
 * Points have one letter; a small letter is a helper point without a dot or a name.
 * seg   'AD' | 'AD2' tone 2 | 'AD2-' dashed          poly  'ABC' | 'ABC3' filled
 * right 'ADB' square at D                            ang   'BAC=50°' | 'BAC=α' | 'BAC' | 'BAC3=x' tone 3
 * tick  'AB CD' equal lengths, one group per item    par   'AB CD' parallel, one group per item (point the same way)
 * eq    'BAD DAC' equal angles, arcs without text     len   'AB=5', '!AB=5' other side, 'AB3=5' tone 3
 */
import type { Figure, Mark, XY } from '../../interactive/types';
import type { Curve, PlotFigure, Pt, Tone } from '../../types';

export type Pts = Record<string, XY>;
export interface Spec {
  poly?: string[]; seg?: string[]; right?: string[]; ang?: string[]; eq?: string[]; tick?: string[]; par?: string[]; len?: string[];
  /** direction of a name in degrees, when the automatic place is bad */ name?: Record<string, number>;
  /** names that are not written */ mute?: string;
  /** free Hebrew or maths text */ text?: { at: XY; text: string; tone?: Tone }[];
  /** the lengths are deliberately not in scale */ free?: true;
}
export const ISSUES: string[] = [];

/* ---------- small vector helpers, also for the widgets ---------- */
export const at = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const mid = (a: XY, b: XY): XY => at(a, b, 0.5);
export const dist = (a: XY, b: XY): number => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const foot = (p: XY, a: XY, b: XY): XY => { const d: XY = [b[0] - a[0], b[1] - a[1]], l = d[0] ** 2 + d[1] ** 2 || 1; return at(a, b, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / l); };
export const cross = (a: XY, b: XY, c: XY, d: XY): XY => {
  const r: XY = [b[0] - a[0], b[1] - a[1]], s: XY = [d[0] - c[0], d[1] - c[1]], k = r[0] * s[1] - r[1] * s[0] || 1e-9;
  return at(a, b, ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / k);
};
export const dir = (a: XY, b: XY): number => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
/** Angle at v, in degrees. */
export const angle = (a: XY, v: XY, b: XY): number => { const d = Math.abs(dir(v, a) - dir(v, b)) % 360; return d > 180 ? 360 - d : d; };
/** Third vertex above AB from the lengths of AC and BC, for A at the origin and B on the x axis. */
export const apex = (ab: number, ac: number, bc: number): XY => { const x = (ab * ab + ac * ac - bc * bc) / (2 * ab); return [x, Math.sqrt(Math.max(0, ac * ac - x * x))]; };
/** Triangle A(0,0), B(w,0), C above, from the angles at A and at B. */
export const byAngles = (al: number, be: number, w = 8): [XY, XY, XY] => { const s = Math.sin(((al + be) * Math.PI) / 180), l = (w * Math.sin((be * Math.PI) / 180)) / s; return [[0, 0], [w, 0], polarAt([0, 0], l, al)]; };
export const area = (...q: XY[]): number => Math.abs(q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]!; return s + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2;
export const polarAt = (o: XY, r: number, deg: number): XY => [o[0] + r * Math.cos((deg * Math.PI) / 180), o[1] + r * Math.sin((deg * Math.PI) / 180)];
/** Foot of the bisector from a on bc. */
export const bis = (a: XY, b: XY, c: XY): XY => at(b, c, dist(a, b) / (dist(a, b) + dist(a, c)));
export const circum = (a: XY, b: XY, c: XY): XY => { const m = mid(a, b), n = mid(a, c); return cross(m, [m[0] - (b[1] - a[1]), m[1] + b[0] - a[0]], n, [n[0] - (c[1] - a[1]), n[1] + c[0] - a[0]]); };
export const inner = (a: XY, b: XY, c: XY): XY => cross(a, bis(a, b, c), b, bis(b, a, c));

/* ---------- layout ---------- */
interface Txt { at: XY; text: string; tone?: Tone; px: number }
interface Built { polys: { of: XY[]; tone: Tone }[]; lines: { a: XY; b: XY; tone: Tone | 0; dash?: boolean }[]; arcs: { at: XY; r: number; from: number; to: number; tone: Tone; text?: Txt }[]; texts: Txt[]; dots: string[] }
const norm = (d: number) => ((d % 360) + 360) % 360;
const value = (s: string): number | null => { const m = s.match(/^(\d+(?:\.\d+)?)?(?:√(\d+))?$/); return s && m ? Number(m[1] ?? 1) * Math.sqrt(Number(m[2] ?? 1)) : null; };

function build(what: string, p: Pts, s: Spec, u: number): Built {
  const bad = (m: string) => { if (ISSUES.length < 200) ISSUES.push(`${what}: ${m}`); };
  const P = (n: string): XY => p[n] ?? (bad(`no point ${n}`), [0, 0]);
  const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;
  const out: Built = { polys: [], lines: [], arcs: [], texts: [], dots: Object.keys(p).filter((n) => /[A-Z]/.test(n)) };
  const all = Object.values(p), c: XY = [all.reduce((t, q) => t + q[0], 0) / all.length, all.reduce((t, q) => t + q[1], 0) / all.length];
  const edges: [XY, XY][] = [];
  for (const t of s.poly ?? []) { const m = t.match(/^([A-Za-z]+)(\d?)$/)!, of = [...m[1]!].map(P); out.polys.push({ of, tone: (Number(m[2]) || 1) as Tone }); of.forEach((q, i) => edges.push([q, of[(i + 1) % of.length]!])); }
  for (const t of s.seg ?? []) { const m = t.match(/^([A-Za-z])([A-Za-z])(\d?)(-?)$/); if (!m) { bad(`segment ${t}`); continue; } const a = P(m[1]!), b = P(m[2]!); out.lines.push({ a, b, tone: (Number(m[3]) || 2) as Tone, dash: !!m[4] }); edges.push([a, b]); }
  const arc = (v: XY, a: XY, b: XY, r: number, tone: Tone, text?: string) => {
    let from = norm(dir(v, a)), to = norm(dir(v, b)); if (norm(to - from) > 180) [from, to] = [to, from]; if (to < from) to += 360;
    const half = (((to - from) / 2) * Math.PI) / 180, far = r + Math.max(13, Math.min(34, 9 / Math.tan(Math.max(0.12, half)) + 4 + 2.5 * (text?.length ?? 0) - r * 0.5));
    out.arcs.push({ at: v, r, from, to, tone, text: text ? { at: polarAt(v, far * u, (from + to) / 2), text, tone, px: 15 } : undefined });
  };
  const right = (v: XY, a: XY, b: XY) => { const k = Math.min(11 * u, dist(v, a) * 0.35, dist(v, b) * 0.35), q = at(v, a, k / dist(v, a)), w = at(v, b, k / dist(v, b)), z: XY = [q[0] + w[0] - v[0], q[1] + w[1] - v[1]]; out.lines.push({ a: q, b: z, tone: 0 }, { a: z, b: w, tone: 0 }); };
  for (const t of s.right ?? []) { const [a, v, b] = [...t].map(P) as [XY, XY, XY]; if (!near(angle(a, v, b), 90, 0.3)) bad(`${t} is ${angle(a, v, b).toFixed(1)}°, marked right`); right(v, a, b); }
  for (const t of s.ang ?? []) {
    const m = t.match(/^([A-Za-z]{3})(\d?)(?:=(.+))?$/); if (!m) { bad(`angle ${t}`); continue; } const [a, v, b] = [...m[1]!].map(P) as [XY, XY, XY], n = m[3]?.match(/^(\d+(?:\.\d+)?)°$/);
    if (n && !s.free && !near(angle(a, v, b), Number(n[1]), 0.6)) bad(`${t} is ${angle(a, v, b).toFixed(1)}°`);
    arc(v, a, b, 21, (Number(m[2]) || 2) as Tone, m[3]);
  }
  (s.eq ?? []).forEach((g, k) => { const list = g.split(' ').map((t) => [...t].map(P) as [XY, XY, XY]), w = list.map((q) => angle(...q)); if (w.some((x) => !near(x, w[0]!, 0.3))) bad(`angles ${g} are ${w.map((x) => x.toFixed(1))}`); for (const [a, v, b] of list) for (let i = 0; i <= k % 3; i++) arc(v, a, b, 19 + 5 * i, (k % 2 ? 4 : 2) as Tone); });
  const across = (a: XY, b: XY, t: number, w: number) => { const m = at(a, b, t), l = dist(a, b) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; out.lines.push({ a: [m[0] - nx * w, m[1] - ny * w], b: [m[0] + nx * w, m[1] + ny * w], tone: 0 }); };
  (s.tick ?? []).forEach((g, k) => { const list = g.split(' ').map((t) => [...t].map(P) as [XY, XY]), w = list.map((q) => dist(...q)); if (w.some((x) => !near(x, w[0]!, 0.012 * w[0]!))) bad(`${g} are ${w.map((x) => x.toFixed(2))}`); for (const [a, b] of list) for (let i = 0; i <= k; i++) across(a, b, 0.5 + ((i - k / 2) * 4.5 * u) / dist(a, b), 5.5 * u); });
  (s.par ?? []).forEach((g, k) => { const list = g.split(' ').map((t) => [...t].map(P) as [XY, XY]), w = list.map((q) => norm(dir(...q))); if (w.some((x) => !near(norm(x - w[0]! + 180), 180, 0.4))) bad(`${g} are not parallel (the same way): ${w.map((x) => x.toFixed(1))}`);
    for (const [a, b] of list) for (let i = 0; i <= k; i++) { const d = dir(a, b), z = at(a, b, (s.tick || s.len ? 0.68 : 0.74) + (i * 6 * u) / dist(a, b)); for (const e of [150, -150]) out.lines.push({ a: z, b: polarAt(z, 8 * u, d + e), tone: 0 }); } });
  const ratios: [string, number][] = [];
  for (const t of s.len ?? []) {
    const m = t.match(/^(!?)([A-Za-z])([A-Za-z])(\d?)=(.+)$/); if (!m) { bad(`length ${t}`); continue; } const a = P(m[2]!), b = P(m[3]!), q = mid(a, b), l = dist(a, b) || 1, v = value(m[5]!);
    if (v) ratios.push([t, l / v]);
    let n: XY = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; if (n[0] * (q[0] - c[0]) + n[1] * (q[1] - c[1]) < -1e-9 || (Math.abs(n[0] * (q[0] - c[0]) + n[1] * (q[1] - c[1])) <= 1e-9 && n[0] < 0)) n = [-n[0], -n[1]]; if (m[1]) n = [-n[0], -n[1]];
    const off = (12 + Math.abs(n[0]) * 3.2 * m[5]!.length) * u; out.texts.push({ at: [q[0] + n[0] * off, q[1] + n[1] * off], text: m[5]!, tone: m[4] ? (Number(m[4]) as Tone) : undefined, px: 16 });
  }
  if (!s.free) for (const [t, r] of ratios) if (!near(r / ratios[0]![1], 1, 0.02)) bad(`${t} is out of scale with ${ratios[0]![0]} by ${(r / ratios[0]![1]).toFixed(3)}`);
  for (const t of s.text ?? []) out.texts.push({ ...t, px: 16 });
  // A name goes into the widest gap between the lines that leave its point.
  for (const n of out.dots) {
    if (s.mute?.includes(n)) continue; const q = p[n]!, ds: number[] = [];
    for (const [a, b] of edges) { if (dist(a, b) > 0 && dist(q, foot(q, a, b)) < 1.5 * u && dist(a, q) + dist(q, b) < dist(a, b) + 0.5 * u) for (const e of [a, b]) if (dist(e, q) > 3 * u) ds.push(norm(dir(q, e))); }
    ds.sort((x, y) => x - y); let best = 45, wide = -1;
    ds.forEach((d, i) => { const g = i + 1 < ds.length ? ds[i + 1]! - d : ds[0]! + 360 - d, m = d + g / 2, w = g + (Math.cos(((m - dir(c, q)) * Math.PI) / 180) + 1) * 8; if (w > wide) { wide = w; best = m; } });
    const d = s.name?.[n] ?? best; out.texts.push({ at: polarAt(q, 15 * u, d), text: n, px: 17 });
  }
  return out;
}

/** 350 px is the width that the plots are drawn for. */
const W = 350;
interface Box { x: XY; y: XY; aspect: number; u: number }
export function box(points: XY[], pad = 30, most = 0.8): Box {
  const xs = points.map((q) => q[0]), ys = points.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const u = Math.max((x1 - x0) / (W - 2 * pad), (y1 - y0) / (most * W - 2 * pad)), h = (y1 - y0) / u + 2 * pad, mx = (x0 + x1) / 2, r = (v: number) => Math.round(v * 1e4) / 1e4;
  return { x: [r(mx - (W / 2) * u), r(mx + (W / 2) * u)], y: [r(y0 - pad * u), r(y1 + pad * u)], aspect: r(h / W), u };
}
const COLOR = { 0: 'muted', 1: 'a', 2: 'b', 3: 'c', 4: 'd', 5: 'e' } as const;
/** Marks of a drawing for a widget: u is how many units one pixel is, `(x1 - x0) / 350`. Nothing is checked while dragging. */
export function marks(p: Pts, s: Spec, u: number, what?: string): Mark[] {
  const keep = ISSUES.length, b = build(what ?? '', p, s, u); if (what === undefined) ISSUES.length = keep;
  const text = (t: Txt): Mark => ({ m: 'text', at: t.at, text: t.text, color: t.tone ? COLOR[t.tone] : 'fg', size: t.px, dy: 5 });
  return [
    ...b.polys.map((q): Mark => ({ m: 'poly', pts: q.of, close: true, fill: true, color: COLOR[q.tone] })),
    ...b.lines.map((l): Mark => ({ m: 'seg', a: l.a, b: l.b, color: l.tone ? COLOR[l.tone] : 'fg', width: l.tone ? 2.5 : 1.6, dash: l.dash })),
    ...b.arcs.map((a): Mark => ({ m: 'arc', at: a.at, rpx: a.r, from: a.from, to: a.to, color: COLOR[a.tone] })),
    ...b.dots.map((n): Mark => ({ m: 'dot', at: p[n]!, color: 'fg', r: 3.2 })),
    ...b.arcs.flatMap((a) => (a.text ? [text(a.text)] : [])), ...b.texts.map(text),
  ];
}
interface Axes { x: XY; y: XY }
/** A picture for a guided lesson or a unit text. With `axes` the drawing sits on a grid with numbers. */
export function pic(label: string, p: Pts, s: Spec, axes?: Axes): Figure {
  const b = axes ? { ...axes, aspect: (axes.y[1] - axes.y[0]) / (axes.x[1] - axes.x[0]), u: (axes.x[1] - axes.x[0]) / W } : box(Object.values(p));
  return { label, x: b.x, y: b.y, aspect: b.aspect, axes: !!axes, grid: !!axes, draw: marks(p, s, b.u, label) };
}
const n4 = (v: number) => String(Math.round(v * 1e4) / 1e4);
/** The same picture as a figure of an exercise. */
export function fig(alt: string, p: Pts, s: Spec, axes?: Axes): PlotFigure {
  const b = axes ? { ...axes, u: (axes.x[1] - axes.x[0]) / W } : box(Object.values(p)), d = build(alt, p, s, b.u);
  const label = (t: Txt): Pt => [t.at[0] - t.text.length * 0.27 * t.px * b.u, t.at[1] - 0.33 * t.px * b.u];
  const curve = (a: XY, z: XY, tone: Tone | 0 | undefined, dash?: boolean): Curve => ({ f: [`${n4(a[0])}+(${n4(z[0] - a[0])})*t`, `${n4(a[1])}+(${n4(z[1] - a[1])})*t`], from: 0, to: 1, color: tone || undefined, dash });
  const names = d.texts.filter((t) => d.dots.includes(t.text) && t.px === 17), other = d.texts.filter((t) => !names.includes(t));
  // Free text needs a curve to hang on: a line of length zero.
  const hang = (t: Txt): Curve => ({ ...curve(t.at, t.at, t.tone ?? 1), label: t.text, labelAt: label(t) });
  return {
    kind: 'plot', alt, x: b.x, y: b.y, square: true, axes: !!axes, numbers: !!axes,
    polygons: d.polys.map((q) => ({ of: q.of, color: q.tone })),
    segments: d.lines.map((l) => ({ from: l.a, to: l.b, color: (l.tone || 5) as Tone, dash: l.dash })),
    curves: [...d.arcs.map((a): Curve => ({ f: [`${n4(a.at[0])}+${n4(a.r * b.u)}*cos(t)`, `${n4(a.at[1])}+${n4(a.r * b.u)}*sin(t)`], from: (a.from * Math.PI) / 180, to: (a.to * Math.PI) / 180, color: a.tone, ...(a.text ? { label: a.text.text, labelAt: label(a.text) } : {}) })), ...other.map(hang)],
    points: d.dots.map((n) => { const t = names.find((q) => q.text === n), q = p[n]!; return { at: q, color: 1 as Tone, ...(t ? { label: n, pos: `${t.at[1] >= q[1] - 2 * b.u ? 'n' : 's'}${t.at[0] >= q[0] - 2 * b.u ? 'e' : 'w'}` as 'ne' | 'nw' | 'se' | 'sw' } : {}) }; }),
  };
}
