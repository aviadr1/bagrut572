/** Drawings of this topic (Venn diagram, probability tree, grid of two dice, plain table), written once and used in the units, the exercises and the guided lessons. */
import type { PlotFigure, Pt, Tone } from '../../types';
import type { Color, Figure as GuidedFigure, Mark } from '../../interactive/types';

export interface Pic {
  alt: string; x: Pt; y: Pt;
  segs?: { from: Pt; to: Pt; color?: Tone; dash?: boolean }[];
  circles?: { at: Pt; r: number; color?: Tone; dash?: boolean }[];
  polys?: { of: Pt[]; color?: Tone }[];
  /** `at` is the middle of the text. No color = ordinary text. */
  texts?: { at: Pt; text: string; color?: Tone }[];
}
const ratio = (p: Pic) => (p.y[1] - p.y[0]) / (p.x[1] - p.x[0]);
const he = (s: string) => /[א-ת]/.test(s);
/** Width of a text in pixels at 16 px, roughly. */
const wide = (s: string) => [...s].reduce((w, c) => w + (/[.,'׳ ]/.test(c) ? 4 : /[א-ת]/.test(c) ? 8.4 : 8), 0);

/** For an exercise. Texts start at their point there, so they are moved back by half their width. */
export function asFigure(p: Pic): PlotFigure {
  const unit = (p.x[1] - p.x[0]) / 350;
  return {
    kind: 'plot', alt: p.alt, x: p.x, y: p.y, square: true, axes: false, numbers: false,
    segments: p.segs, circles: p.circles, polygons: p.polys?.map((q) => ({ of: q.of, color: q.color })),
    // a curve that stays in one point: it draws nothing and carries the text
    curves: (p.texts ?? []).map((t) => { const at: Pt = [+(t.at[0] - (wide(t.text) / 2) * unit).toFixed(3), +(t.at[1] - 5.5 * unit).toFixed(3)]; return { f: [`0*t+${t.at[0]}`, `0*t+${t.at[1]}`] as [string, string], from: 0, to: 1, color: t.color, label: t.text, labelAt: at }; }),
  };
}
const NAMES: Color[] = ['a', 'b', 'c', 'd', 'e'];
/** Tone 5 is the quiet one here: frames and grid lines. */
const col = (t?: Tone): Color | undefined => (t === 5 ? 'muted' : t ? NAMES[t - 1] : undefined);
export function asMarks(p: Pic): Mark[] {
  return [
    ...(p.polys ?? []).map((q): Mark => ({ m: 'poly', pts: q.of, color: col(q.color ?? 1), close: true, fill: true })),
    ...(p.circles ?? []).map((c): Mark => ({ m: 'ring', at: c.at, r: c.r, color: col(c.color ?? 1), dash: c.dash })),
    ...(p.segs ?? []).map((s): Mark => ({ m: 'seg', a: s.from, b: s.to, color: col(s.color) ?? 'muted', dash: s.dash })),
    // The bar of a complement is a text of its own, above the letter: \\bar of the plot is made for small letters and cuts through a capital.
    ...(p.texts ?? []).flatMap((t): Mark[] => { const m = /^\\bar\{(.)\}$/.exec(t.text), one = { m: 'text', at: t.at, color: col(t.color) } as const; return m ? [{ ...one, text: '\u02c9', dy: 1 }, { ...one, text: m[1]!, dy: 5 }] : [{ ...one, text: t.text, dy: 5 }]; }),
  ];
}
/** For a guided lesson. */
export const asGuided = (p: Pic): GuidedFigure => ({ label: p.alt, x: p.x, y: p.y, aspect: ratio(p), axes: false, grid: false, draw: asMarks(p) });
/** Props of components/ideas/Drawing.astro, for a unit. */
export function asDrawing(p: Pic, caption?: string, width = 380) {
  const lift = (13 / width) * (p.x[1] - p.x[0]) * 0.42;
  return {
    x: p.x, y: p.y, alt: p.alt, caption, width, height: 900,
    curves: [
      ...(p.circles ?? []).map((c) => ({ x: (t: number) => c.at[0] + c.r * Math.cos(t), y: (t: number) => c.at[1] + c.r * Math.sin(t), t: [0, 2 * Math.PI] as Pt, color: c.color, dash: c.dash, fill: true })),
      ...(p.polys ?? []).map((q) => { const n = q.of.length, on = (t: number, k: 0 | 1) => { const i = Math.min(Math.floor(t), n - 1), a = q.of[i]!, b = q.of[(i + 1) % n]!; return a[k] + (b[k] - a[k]) * (t - i); }; return { x: (t: number) => on(t, 0), y: (t: number) => on(t, 1), t: [0, n] as Pt, color: q.color, fill: true }; }),
    ],
    segments: p.segs?.map((s) => ({ ...s, color: s.color ?? (1 as Tone), thin: s.color === 5 })),
    texts: p.texts?.map((t) => ({ ...t, at: [t.at[0], t.at[1] - lift] as Pt })),
  };
}

const box = (a: Pt, b: Pt): Pt[] => [a, [b[0], a[1]], b, [a[0], b[1]]];

/** Two overlapping circles in a frame. Texts: only A, both, only B, outside. */
export function venn(v: { only: string; both: string; other: string; out: string; A?: string; B?: string; alt: string }): Pic {
  return {
    alt: v.alt, x: [0, 10], y: [0, 6.4],
    segs: [[[0.2, 0.2], [9.8, 0.2]], [[9.8, 0.2], [9.8, 6.2]], [[9.8, 6.2], [0.2, 6.2]], [[0.2, 6.2], [0.2, 0.2]]].map(([a, b]) => ({ from: a as Pt, to: b as Pt, color: 5 as Tone })),
    circles: [{ at: [6.2, 2.9], r: 2.1, color: 1 }, { at: [3.6, 2.9], r: 2.1, color: 2 }],
    texts: [{ at: [6.9, 5.45], text: v.A ?? 'A', color: 1 }, { at: [2.9, 5.45], text: v.B ?? 'B', color: 2 }, { at: [7.1, 2.9], text: v.only }, { at: [4.9, 2.9], text: v.both }, { at: [2.7, 2.9], text: v.other }, { at: [9.1, 0.8], text: v.out }].filter((t) => t.text) as Pic['texts'],
  };
}
/** Two disjoint circles. */
export function apart(v: { a: string; b: string; out: string; alt: string }): Pic {
  const p = venn({ only: '', both: '', other: '', out: v.out, alt: v.alt });
  return { ...p, circles: [{ at: [7.3, 3], r: 1.8, color: 1 }, { at: [2.7, 3], r: 1.8, color: 2 }], texts: [{ at: [7.3, 5.4], text: 'A', color: 1 }, { at: [2.7, 5.4], text: 'B', color: 2 }, { at: [7.3, 3], text: v.a }, { at: [2.7, 3], text: v.b }, { at: [9.1, 0.8], text: v.out }].filter((t) => t.text) as Pic['texts'] };
}

/** A branch: its probability, what happens, and what follows. `on` colours the path. */
export interface Branch { p: string; t: string; on?: boolean; kids?: Branch[] }
/** Tree from the top down. The first branch is on the right, where Hebrew reading starts. `ends`: a text under each end, in the same order. */
export function tree(kids: Branch[], alt: string, ends?: string[]): Pic {
  const leaves = (b: Branch): number => (b.kids ? b.kids.reduce((n, k) => n + leaves(k), 0) : 1);
  const deep = (b: Branch): number => 1 + (b.kids ? Math.max(...b.kids.map(deep)) : 0);
  const N = kids.reduce((n, k) => n + leaves(k), 0), D = Math.max(...kids.map(deep));
  const W = 10, step = W / N, H = D === 3 ? 2.35 : 2.6, top = D * H + 0.35;
  const segs: Pic['segs'] = [], texts: Pic['texts'] = [];
  let next = 0;
  const place = (b: Branch, level: number): number => {
    const x = b.kids ? 0 : W - step * (next++ + 0.5);
    const own = b.kids ? b.kids.map((k) => place(k, level + 1)) : [];
    const at = b.kids ? (own[0]! + own.at(-1)!) / 2 : x;
    b.kids?.forEach((k, i) => edge([at, top - level * H - 0.62], [own[i]!, top - (level + 1) * H + 0.36], k, N > 6 && level === 2));
    texts.push({ at: [at, top - level * H - 0.12], text: b.t, color: b.on ? 2 : undefined });
    return at;
  };
  const edge = (a: Pt, c: Pt, k: Branch, tight: boolean) => {
    segs.push({ from: a, to: c, color: k.on ? 2 : 5 });
    const side = c[0] > a[0] + 0.01 ? 1 : c[0] < a[0] - 0.01 ? -1 : 1;
    const u = tight ? 0.62 : 0.5, off = (wide(k.p) / 2 + 5) / 35;
    texts.push({ at: [a[0] + (c[0] - a[0]) * u + side * off * (tight ? 0.95 : 1), a[1] + (c[1] - a[1]) * u + (tight ? 0.1 : 0.15)], text: k.p, color: k.on ? 2 : undefined });
  };
  const xs = kids.map((k) => place(k, 1)), root = (xs[0]! + xs.at(-1)!) / 2;
  kids.forEach((k, i) => edge([root, top], [xs[i]!, top - H + 0.36], k, false));
  ends?.forEach((t, i) => t && texts.push({ at: [W - step * (i + 0.5), -0.55], text: t, color: 3 }));
  return { alt, x: [-0.35, 10.35], y: [ends ? -0.95 : -0.2, top + 0.15], segs, texts };
}

/** The 36 results of two dice. `on` marks cells; `show` is the text of a cell (default: the sum). */
export function dice(on: (a: number, b: number) => boolean, alt: string, show: (a: number, b: number) => string = (a, b) => String(a + b)): Pic {
  const six = [1, 2, 3, 4, 5, 6], cells = six.flatMap((a) => six.map((b) => [a, b] as const));
  return {
    alt, x: [0, 7.1], y: [0, 7.1],
    segs: Array.from({ length: 7 }, (_, i) => [{ from: [1 + i, 0.05] as Pt, to: [1 + i, 6.05] as Pt, color: 5 as Tone }, { from: [1, 0.05 + i] as Pt, to: [7, 0.05 + i] as Pt, color: 5 as Tone }]).flat(),
    polys: cells.filter(([a, b]) => on(a, b)).map(([a, b]) => ({ of: box([a, 6.05 - b], [a + 1, 7.05 - b]), color: 2 as Tone })),
    texts: [...six.flatMap((n) => [{ at: [n + 0.5, 6.55] as Pt, text: String(n), color: 1 as Tone }, { at: [0.55, 6.55 - n] as Pt, text: String(n), color: 3 as Tone }]), ...cells.map(([a, b]) => ({ at: [a + 0.5, 6.55 - b] as Pt, text: show(a, b) }))].filter((t) => t.text),
  };
}
/** Columns with their value above and their name below, from left to right like a number line. */
export function bars(items: [name: string, value: number][], alt: string, show: (v: number) => string = String): Pic {
  const top = Math.max(...items.map((i) => i[1])), W = 10, w = W / items.length;
  return {
    alt, x: [-0.2, 10.2], y: [-1, 6.2], segs: [{ from: [0, 0], to: [W, 0], color: 5 }],
    polys: items.map(([, v], i) => ({ of: box([w * (i + 0.18), 0], [w * (i + 0.82), (5 * v) / top]), color: 1 as Tone })),
    texts: items.flatMap(([n, v], i) => [{ at: [w * (i + 0.5), -0.55] as Pt, text: n }, { at: [w * (i + 0.5), (5 * v) / top + 0.45] as Pt, text: show(v), color: 1 as Tone }]),
  };
}

const cell = (s: string) => (he(s) ? `\\text{${s}}` : s || '\\phantom{0}');
/** A table as a formula, with the names of the rows on the right. rows: [name, ...cells]; the last row and column are the sums. */
export function table(cols: string[], rows: string[][], { sums = true, corner = '' } = {}): string {
  const line = (r: string[]) => [...r].reverse().map(cell).join(' & ');
  const n = cols.length, spec = sums ? `c|${'c'.repeat(n - 1)}|c` : `${'c'.repeat(n)}|c`;
  const body = rows.map((r, i) => `${sums && i === rows.length - 1 ? '\\hline ' : ''}${line(r)}`).join(' \\\\ ');
  return `$$\\def\\arraystretch{1.35}\\begin{array}{${spec}} ${line([corner, ...cols])} \\\\ \\hline ${body} \\end{array}$$`;
}
/** The same kind of table as a drawing, for guided lessons. First column on the right. `on`: coloured cells as "row,column"; `off`: covered ones, shown without their number. */
export function sheet(cols: string[], rows: string[][], alt: string, { on = [], off = [] }: { on?: string[]; off?: string[] } = {}): Pic {
  const n = cols.length, m = rows.length, side = Math.max(2.7, ...rows.map((r) => wide(r[0]!) / 28)), w = (10 - side) / n, h = 1.15, top = (m + 1) * h;
  const X = (c: number): Pt => [10 - side - w * (c + 1), 10 - side - w * c], Y = (r: number): Pt => [top - h * (r + 2), top - h * (r + 1)];
  const mid = (a: Pt) => (a[0] + a[1]) / 2, all = rows.flatMap((_, r) => cols.map((_, c) => [r, c] as const));
  return {
    alt, x: [-0.1, 10.1], y: [-0.1, top + 0.05],
    segs: [...Array.from({ length: m + 1 }, (_, r) => ({ from: [0, r * h] as Pt, to: [10 - side, r * h] as Pt, color: 5 as Tone })), ...Array.from({ length: n + 1 }, (_, c) => ({ from: [w * c, 0] as Pt, to: [w * c, m * h] as Pt, color: 5 as Tone }))],
    polys: all.filter(([r, c]) => on.includes(`${r},${c}`)).map(([r, c]) => ({ of: box([X(c)[0], Y(r)[0]], [X(c)[1], Y(r)[1]]), color: 2 as Tone })),
    texts: [...cols.map((t, c) => ({ at: [mid(X(c)), top - h / 2] as Pt, text: t })), ...rows.map((r, i) => ({ at: [10 - side / 2, mid(Y(i))] as Pt, text: r[0]! })), ...all.filter(([r, c]) => !off.includes(`${r},${c}`)).map(([r, c]) => ({ at: [mid(X(c)), mid(Y(r))] as Pt, text: rows[r]![c + 1]! }))].filter((t) => t.text),
  };
}
