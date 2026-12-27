/** Short forms for the guided lessons of this topic. Not a lesson: the engine reads only <topic>/<lesson>/<unit>.ts. */
import { marks, polarAt, type Pts, type Spec } from '../../topics/g10-geometry/geo.ts';
import type { Help, Option, Param, State, Text, Widget, XY } from '../types.ts';
export type { XY } from '../types.ts';
export * from '../../topics/g10-geometry/geo.ts';
export { guided } from '../types.ts';

/** The right option, and an option with the reaction to it. */
export const yes = (text: Text, say: Text): Option => ({ text, say, ok: true });
export const no = (text: Text, say: Text): Option => ({ text, say });
/** Help without and with the smaller question. */
export const hint = (nudge: Text, explain: Text): Help => ({ nudge, explain });
export const help = (nudge: Text, explain: Text, ask: Text, ...options: Option[]) => ({ nudge, explain, sub: { ask, options } });
export const number = (value: number, display = String(value)) => ({ kind: 'number' as const, value, display });
export const degrees = (value: number) => ({ kind: 'number' as const, value, tol: 0.01, display: `${value}^\\circ` });
export const slider = (id: string, label: Text, min: number, max: number, step: number, init: number, show?: (v: number, s: State) => string): Param => ({ id, label, min, max, step, init, ...(show ? { show } : {}) });
export const deg = (v: number): string => `${v}^\\circ`;
/** A number for a live line: at most `d` digits. */
export const n1 = (v: number, d = 1): string => String(Math.round(v * 10 ** d) / 10 ** d);
/** A drawing that moves: points and marks as functions of the state. */
export const live = (label: string, x: XY, y: XY, params: Param[], pts: (s: State) => Pts, spec: Spec | ((s: State) => Spec), more: Partial<Widget> = {}): Widget => ({
  label, x, y, aspect: Math.round((1000 * (y[1] - y[0])) / (x[1] - x[0])) / 1000, params, axes: false, grid: false, ...more,
  draw: (s) => marks(pts(s), typeof spec === 'function' ? spec(s) : spec, (x[1] - x[0]) / 350),
});
/** Two parallel lines AB and CD, and a line EF that cuts them at P and Q at the angle d. */
export const cut = (d: number, h = 3): Pts => { const k = Math.sin((d * Math.PI) / 180), P = polarAt([0, 0], h / k, d); return { A: [P[0] - 3.4, h], B: [P[0] + 3.4, h], C: [-3.4, 0], D: [3.4, 0], P, Q: [0, 0], E: polarAt(P, 1.7, d), F: polarAt([0, 0], -1.7, d) }; };
