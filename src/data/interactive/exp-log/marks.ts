/** Short forms for the pictures of this topic. Not a lesson: the engine reads only <topic>/<lesson>/<unit>.ts. */
import type { Color, Figure, Mark, XY } from '../types';
type F = (x: number) => number;
export const pic = (label: string, x: XY, y: XY, draw: Mark[], aspect = 0.6): Figure => ({ label, x, y, aspect, draw });
export const fn = (f: F, color: Color = 'a', more: { from?: number; to?: number; dash?: boolean } = {}): Mark => ({ m: 'fn', f, color, ...more });
/** Line with slope k through (x0, y0). */
export const line = (k: number, x0: number, y0: number, color: Color = 'b', dash = false): Mark => ({ m: 'fn', f: (x) => k * (x - x0) + y0, color, dash });
export const dot = (x: number, y: number, label?: string, color: Color = 'b'): Mark => ({ m: 'dot', at: [x, y], label, color });
export const vert = (x: number, y: XY, color: Color = 'muted'): Mark => ({ m: 'seg', a: [x, y[0]], b: [x, y[1]], color, dash: true, width: 1.5 });
export const flat = (y: number, x: XY, color: Color = 'muted'): Mark => ({ m: 'seg', a: [x[0], y], b: [x[1], y], color, dash: true, width: 1.5 });
export const word = (x: number, y: number, text: string, color: Color = 'fg'): Mark => ({ m: 'text', at: [x, y], text, color });
/** Number for a live line: at most two digits, real minus sign inside a formula. */
export const n2 = (v: number): string => String(Math.round(v * 100) / 100);
