/** Drawings for the guided lessons of this topic. */
import type { Color, Figure, Mark } from '../../interactive/types';

/** Bars at 1, 2, 3... with a name under each and its number above. */
export const barMarks = (values: number[], names: string[], color: Color | ((i: number) => Color) = 'a', from = 0, drop = 0, show = true): Mark[] => [
  { m: 'seg', a: [0.4, from], b: [values.length + 0.6, from], color: 'muted', width: 1.5 },
  ...values.flatMap((v, i): Mark[] => [
    { m: 'bar', x: i + 1, y: v, from, w: 0.62, color: typeof color === 'function' ? color(i) : color },
    ...(show ? [{ m: 'text', at: [i + 1, v], text: String(v), dy: -7, size: 15 } as Mark] : []),
    { m: 'text', at: [i + 1, from], text: names[i]!, dy: 19 + drop, size: 15, color: 'muted' },
  ]),
];
export const barFigure = (label: string, values: number[], names: string[], top: number, color: Color | ((i: number) => Color) = 'a'): Figure =>
  ({ label, x: [0.3, values.length + 0.7], y: [-top * 0.16, top * 1.12], aspect: 0.6, axes: false, grid: false, draw: barMarks(values, names, color) });
/** Values as dots above a number line, equal ones stacked. */
export const dotMarks = (values: number[], from: number, to: number, step = 1, color: Color = 'a'): Mark[] => {
  const seen = new Map<number, number>();
  return [
    { m: 'seg', a: [from, 0], b: [to, 0], color: 'muted', width: 1.5 },
    ...Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i): Mark => ({ m: 'text', at: [from + i * step, 0], text: String(from + i * step), dy: 18, size: 15, color: 'muted' })),
    ...values.map((v): Mark => { const k = seen.get(v) ?? 0; seen.set(v, k + 1); return { m: 'dot', at: [v, 0.5 + k * 0.8], r: 6, color }; }),
  ];
};
export const dotFigure = (label: string, values: number[], from: number, to: number, step = 1, more: Mark[] = [], color: Color = 'a'): Figure =>
  ({ label, x: [from - (to - from) * 0.06, to + (to - from) * 0.06], y: [-1.3, 4], aspect: 0.42, axes: false, grid: false, draw: [...dotMarks(values, from, to, step, color), ...more] });
/** A list of values as cells in a row; `lit` colours some of them. */
export const cells = (values: (number | string)[], lit: (i: number) => Color | undefined = () => undefined, y = 0): Mark[] =>
  values.flatMap((v, i): Mark[] => [
    { m: 'poly', pts: [[i + 0.06, y - 0.42], [i + 0.94, y - 0.42], [i + 0.94, y + 0.42], [i + 0.06, y + 0.42]], close: true, fill: !!lit(i), color: lit(i) ?? 'muted' },
    { m: 'text', at: [i + 0.5, y], text: String(v), dy: 5, size: 16 },
  ]);
export const cellFigure = (label: string, values: (number | string)[], lit?: (i: number) => Color | undefined, more: Mark[] = []): Figure =>
  ({ label, x: [-0.1, values.length + 0.1], y: [-1.2, 1.2], aspect: 0.28, axes: false, grid: false, draw: [...cells(values, lit), ...more] });

export const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
export const sd = (v: number[]) => Math.sqrt(mean(v.map((x) => (x - mean(v)) ** 2)));
export const median = (v: number[]) => { const s = [...v].sort((a, b) => a - b), m = s.length / 2; return m % 1 ? s[Math.floor(m)]! : (s[m - 1]! + s[m]!) / 2; };
/** At most two digits after the point, without trailing zeros. */
export const two = (v: number) => String(Math.round(v * 100) / 100);
