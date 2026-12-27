/** Short names for the pictures of the guided lessons of this topic. Not a lesson: the lessons are one folder deeper. */
import type { Color, Mark, XY } from '../types';
export const r = String.raw;
/** Equal units on both axes. */
export const plane = (label: string, x: XY, y: XY) => ({ label, x, y, aspect: (y[1] - y[0]) / (x[1] - x[0]) });
/** The same with a line on every whole number: put ...cells(X, Y) first in draw. */
export const squared = (label: string, x: XY, y: XY) => ({ ...plane(label, x, y), grid: false });
export const dot = (label: string, at: XY, color: Color = 'b'): Mark => ({ m: 'dot', at, color, label });
export const seg = (a: XY, b: XY, color: Color = 'a', dash = false): Mark => ({ m: 'seg', a, b, color, dash, width: 3 });
export const line = (m: number, b: number, color: Color = 'a', dash = false): Mark => ({ m: 'fn', f: (x) => m * x + b, color, dash });
export const poly = (pts: XY[], color: Color = 'a', dash = false): Mark => ({ m: 'poly', pts, color, close: true, fill: true, dash });
export const text = (t: string, at: XY, color: Color = 'fg'): Mark => ({ m: 'text', at, text: t, color });
/** A thin line on every whole number, for pictures where students count squares (use with grid: false). */
export const cells = (x: XY, y: XY): Mark[] => {
  const whole = ([a, b]: XY) => Array.from({ length: Math.floor(b) - Math.ceil(a) + 1 }, (_, i) => Math.ceil(a) + i);
  return [...whole(x).map((v): Mark => ({ m: 'seg', a: [v, y[0]], b: [v, y[1]], color: 'muted', width: 0.22 })), ...whole(y).map((v): Mark => ({ m: 'seg', a: [x[0], v], b: [x[1], v], color: 'muted', width: 0.22 }))];
};
