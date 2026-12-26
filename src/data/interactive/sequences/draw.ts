/** Pictures shared by the guided lessons on sequences. (Not a lesson: lessons are one folder deeper.) */
import type { Color, Figure, Mark } from '../types';
/** Terms in a row with an arrow for every step. `hi` = positions (from 1) to stress. */
export const chain = (labels: string[], label: string, hi: number[] = [], step = '×q'): Figure => ({
  label, x: [0.4, labels.length + 0.6], y: [-0.55, 0.6], aspect: 0.2, axes: false, grid: false,
  draw: labels.flatMap((t, i): Mark[] => [
    { m: 'text', at: [i + 1, -0.3], text: t, color: hi.includes(i + 1) ? 'b' : 'fg' },
    { m: 'dot', at: [i + 1, 0.1], color: hi.includes(i + 1) ? 'b' : 'muted', r: 5 },
    ...(i < labels.length - 1 ? [{ m: 'arrow', a: [i + 1.12, 0.1], b: [i + 1.88, 0.1], color: 'a', width: 1.5 }, { m: 'text', at: [i + 1.5, 0.28], text: step, size: 13, color: 'a' }] as Mark[] : []),
  ]),
});
export const bars = (values: number[], color: (i: number) => Color = () => 'a', label?: (i: number) => string | undefined): Mark[] =>
  values.map((y, i) => ({ m: 'bar', x: i + 1, y, color: color(i + 1), label: label?.(i + 1) }));
/** Dashed level. Leave the text empty when the axis already shows the number. */
export const line = (y: number, to: number, text: string, x = 2): Mark[] => [
  { m: 'seg', a: [0.3, y], b: [to, y], color: 'b', dash: true }, { m: 'text', at: [x, y], text, color: 'b', anchor: 'start', dy: -7 },
];
export const terms = (a: number, q: number, n: number) => Array.from({ length: n }, (_, i) => a * q ** i);
/** At most 3 decimals, no trailing zeros. */
export const f = (v: number) => String(Math.round(v * 1000) / 1000);
