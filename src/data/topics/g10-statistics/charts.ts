/** Charts of this topic as plain figure data, for exercises and unit pages. Drawn by components/practice/Figure (see PlotFigure). */
import type { Curve, PlotFigure, Pt, Tone } from '../../types';

const W = 340;                                                     // width in pixels for which text is centred
const HE = 7.6, NUM = 8.2;                                         // average width of a letter and of a digit at 15 px
const isHe = (s: string) => /[א-ת]/.test(s);
const wide = (s: string) => [...s].reduce((n, c) => n + (c === ' ' || c === '.' ? 4 : /[א-ת]/.test(c) ? HE : NUM), 0);
const round = (v: number) => Math.round(v * 1e4) / 1e4;
/** Text centred on (x, y): the label of a hair-thin curve, because a figure has no plain text. */
const word = (text: string, x: number, y: number, span: number, on: [number, number, number], color: Tone, align: 'middle' | 'end' = 'middle'): Curve =>
  ({ f: String(round(on[2])), from: round(on[0]), to: round(on[1]), color, label: text, labelAt: [round(x - ((align === 'middle' ? wide(text) / 2 : wide(text)) / W) * span), round(y)] });

interface Base { alt: string; /** top of the scale */ top: number; /** distance between scale lines */ step: number; /** the scale starts here instead of 0 */ from?: number; /** adds a sign after scale numbers, for example "%" */ unit?: string }
interface Frame { left: number; right: number; base: number; span: number; y: (px: number) => number }
/** Scale lines with numbers, a floor, and room for text under it. */
function scale({ top, step, from = 0, unit = '' }: Base, n: number, spare = 8, below = 26): { fig: Omit<PlotFigure, 'alt' | 'kind'>; f: Frame } {
  const px = 255 - below - 24, u = (top - from) / px, pad = 34 + (String(top) + unit).length * 3;
  const span = n / (1 - (pad + spare) / W), left = -(pad / W) * span;
  const lines: number[] = []; for (let v = from; v <= top + 1e-9; v += step) lines.push(round(v));
  return {
    f: { left, right: left + span, base: from, span, y: (k) => k * u },
    fig: {
      x: [round(left), round(left + span)], y: [round(from - below * u), round(top + 24 * u)], axes: false, numbers: false,
      asymptotes: lines.filter((v) => v !== from).map((y) => ({ y })),
      curves: lines.map((v) => word(`${v}${unit}`, -(5 / W) * span, v + 4 * u, span, [0, span * 0.002, v], 5, 'end')),
    },
  };
}
const box = (a: number, b: number, lo: number, hi: number): Pt[] => [[round(a), round(lo)], [round(b), round(lo)], [round(b), round(hi)], [round(a), round(hi)]];
const floor = (f: Frame, n: number) => ({ from: [0, f.base] as Pt, to: [n, f.base] as Pt, color: 5 as Tone });

/** Bars with gaps. `second` adds a second series beside the first; name the series in the text and in `names`. */
export function bars(o: Base & { cats: string[]; values: number[]; second?: number[]; names?: [string, string]; /** numbers above the bars */ show?: boolean; color?: Tone }): PlotFigure {
  const n = o.cats.length, { fig, f } = scale(o, n), two = o.second, col = o.color ?? 1;
  const w = two ? 0.38 : 0.6, polygons: NonNullable<PlotFigure['polygons']> = [], curves = [...fig.curves!];
  o.cats.forEach((c, i) => {
    const put = (v: number, x: number, color: Tone) => {
      polygons.push({ of: box(x, x + w, f.base, v), color });
      if (o.show) curves.push(word(String(v) + (o.unit ?? ''), x + w / 2, v + f.y(5), f.span, [x, x + w, v], color));
    };
    if (two) { put(o.values[i]!, i + 0.1, 1); put(two[i]!, i + 0.52, 2); } else put(o.values[i]!, i + 0.2, col);
    curves.push(word(c, i + 0.5, f.base - f.y(17), f.span, [i + 0.45, i + 0.55, f.base], 5));
  });
  if (o.names) o.names.forEach((s, k) => curves.push(word(s, (n * (k ? 3 : 1)) / 4, o.top + f.y(11), f.span, [(n * (k ? 3 : 1)) / 4 - 0.3, (n * (k ? 3 : 1)) / 4 + 0.3, o.top + f.y(5)], k ? 2 : 1)));
  return { kind: 'plot', alt: o.alt, ...fig, curves, polygons, segments: [floor(f, n)] };
}
/** Touching bars over equal groups; `edges` has one number more than `values`. */
export function histogram(o: Base & { edges: number[]; values: number[]; show?: boolean }): PlotFigure {
  const n = o.values.length, { fig, f } = scale(o, n, 22), curves = [...fig.curves!];
  const every = Math.ceil(((wide(String(o.edges.at(-1))) + 8) / W) * f.span);
  o.edges.forEach((e, i) => { if (i % every === 0) curves.push(word(String(e), i, f.base - f.y(17), f.span, [i - 0.02 < 0 ? 0 : i - 0.02, i + 0.02, f.base], 5)); });
  if (o.show) o.values.forEach((v, i) => curves.push(word(String(v), i + 0.5, v + f.y(5), f.span, [i, i + 1, v], 1)));
  return { kind: 'plot', alt: o.alt, ...fig, curves, polygons: o.values.map((v, i) => ({ of: box(i, i + 1, f.base, v), color: 1 as Tone })).filter((_, i) => o.values[i]! > 0), segments: [floor(f, n)] };
}
/** Points joined by segments, one or more series, over equally spaced times. */
export function lines(o: Base & { times: string[]; series: { name?: string; values: number[]; color?: Tone; dash?: boolean }[] }): PlotFigure {
  const n = o.times.length, { fig, f } = scale(o, n), curves = [...fig.curves!], segments: NonNullable<PlotFigure['segments']> = [floor(f, n)], points: NonNullable<PlotFigure['points']> = [];
  o.times.forEach((t, i) => curves.push(word(t, i + 0.5, f.base - f.y(17), f.span, [i + 0.47, i + 0.53, f.base], 5)));
  o.series.forEach((s, k) => {
    const color = s.color ?? ((k + 1) as Tone);
    s.values.forEach((v, i) => { points.push({ at: [i + 0.5, v], color }); if (i) segments.push({ from: [i - 0.5, s.values[i - 1]!], to: [i + 0.5, v], color, dash: s.dash }); });
    if (s.name) { const x = (n * (2 * k + 1)) / (2 * o.series.length); curves.push(word(s.name, x, o.top + f.y(11), f.span, [x - n * 0.06, x + n * 0.06, o.top + f.y(5)], color)); }
  });
  return { kind: 'plot', alt: o.alt, ...fig, curves, segments, points };
}
/** Sectors, clockwise from the top. `parts` are shares of any total; text is a name, a number or both on two lines. */
export function pie(o: { alt: string; parts: { share: number; text?: string; text2?: string; color?: Tone }[] }): PlotFigure {
  const total = o.parts.reduce((s, q) => s + q.share, 0), at = (t: number, r = 1): Pt => { const a = Math.PI / 2 - (2 * Math.PI * t) / total; return [round(r * Math.cos(a)), round(r * Math.sin(a))]; };
  const polygons: NonNullable<PlotFigure['polygons']> = [], curves: Curve[] = []; let t = 0; const span = 3.6;
  o.parts.forEach((q, i) => {
    const color = q.color ?? (((i % 5) + 1) as Tone), k = Math.max(2, Math.ceil((q.share / total) * 72));
    polygons.push({ of: [[0, 0], ...Array.from({ length: k + 1 }, (_, j) => at(t + (q.share * j) / k))], color });
    const small = q.share / total < 0.13, [x, y] = at(t + q.share / 2, small ? 1.22 : 0.62), row = 0.2;
    const put = (s: string, dy: number) => { const edge = x > 0 ? 1.78 - (wide(s) / W) * span : 9; const c = word(s, x, y - 0.05 + dy, span, [x, x + 0.01, y + dy], color); c.labelAt = [round(Math.max(-1.78, Math.min(edge, c.labelAt![0]))), c.labelAt![1]]; curves.push(c); };
    if (q.text) put(q.text, q.text2 ? row / 2 : 0); if (q.text2) put(q.text2, -row / 2);
    t += q.share;
  });
  return { kind: 'plot', alt: o.alt, x: [-1.8, 1.8], y: [-1.36, 1.36], square: true, axes: false, numbers: false, polygons, curves };
}
/** Every value as a dot above a number line, equal values stacked. `marks` are arrows under the line, for example the mean. */
export function dots(o: { alt: string; values: number[]; from: number; to: number; step?: number; marks?: { at: number; text: string; color?: Tone; /** moves only the text, so that two close marks do not touch */ shift?: number }[]; color?: Tone }): PlotFigure {
  const pad = (o.to - o.from) * 0.07, x: Pt = [round(o.from - pad), round(o.to + pad)], span = x[1] - x[0], h = Math.max(3, ...o.values.map((v) => o.values.filter((q) => q === v).length)), low = o.marks ? 2.5 : 1.4;
  const seen = new Map<number, number>(), points = o.values.map((v) => { const k = seen.get(v) ?? 0; seen.set(v, k + 1); return { at: [v, round(0.6 + k * 0.85)] as Pt, color: (o.color ?? 1) as Tone }; });
  const curves: Curve[] = []; for (let v = o.from; v <= o.to + 1e-9; v += o.step ?? 1) curves.push(word(String(round(v)), v, -0.85, span, [v - span * 0.002, v + span * 0.002, 0], 5));
  o.marks?.forEach((m) => curves.push(word(m.text, m.at + (m.shift ?? 0), -2.15, span, [m.at - span * 0.01, m.at + span * 0.01, -1.4], m.color ?? 2)));
  return { kind: 'plot', alt: o.alt, x, y: [-low, h * 0.85 + 0.6], axes: false, numbers: false, points, curves, segments: [{ from: [x[0], 0], to: [x[1], 0], color: 5 }, ...(o.marks ?? []).map((m) => ({ from: [m.at, -1.4] as Pt, to: [m.at, 0] as Pt, color: m.color ?? (2 as Tone), dash: true }))] };
}

/* ---------- tables inside a sentence of an exercise ---------- */
const cell = (t: string | number) => (typeof t === 'string' && isHe(t) ? `\\text{${t}}` : String(t));
/** A table with a row of heads, as display maths. The first head is the rightmost column, as in a Hebrew book. */
export const table = (head: string[], ...rows: (string | number)[][]): string =>
  `$$\\begin{array}{${head.map(() => 'c').join('|')}}${[head, ...rows].map((r) => [...r].reverse().map(cell).join('&')).join('\\\\')}\\end{array}$$`.replace('\\\\', '\\\\\\hline ');
/** Two lines or more, one value under the other: the name of each line stands at its right end. */
export const across = (...rows: [name: string, ...values: (string | number)[]][]): string =>
  `$$\\small\\begin{array}{${rows[0]!.slice(1).map(() => 'c').join('')}|r}${rows.map(([name, ...v]) => [...v.map(cell), `\\text{${name}}`].join('&')).join('\\\\\\hline ')}\\end{array}$$`;
