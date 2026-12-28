/** Short forms for the guided lessons of this topic. Not a lesson: the engine reads only <topic>/<lesson>/<unit>.ts. */
import { marks, polarAt, type Pts, type Spec } from '../../topics/g10-geometry/geo.ts';
import type { RecordWidget } from '../decode';
import type { State, Widget } from '../types.ts';
export type { XY } from '../types.ts';
export * from '../../topics/g10-geometry/geo.ts';

export const deg = (v: number): string => `${v}^\\circ`;
/** A number for a live line: at most `d` digits. */
export const n1 = (v: number, d = 1): string => String(Math.round(v * 10 ** d) / 10 ** d);
/** A drawing that moves: points and marks as functions of the state. */
export const live = ({ x }: RecordWidget, pts: (s: State) => Pts, spec: Spec | ((s: State) => Spec),
  read?: Widget['read']): Pick<Widget, 'draw' | 'read'> => ({
  read,
  draw: (s) => marks(pts(s), typeof spec === 'function' ? spec(s) : spec, (x[1] - x[0]) / 350),
});
/** Two parallel lines AB and CD, and a line EF that cuts them at P and Q at the angle d. */
export const cut = (d: number, h = 3): Pts => { const k = Math.sin((d * Math.PI) / 180), P = polarAt([0, 0], h / k, d); return { A: [P[0] - 3.4, h], B: [P[0] + 3.4, h], C: [-3.4, 0], D: [3.4, 0], P, Q: [0, 0], E: polarAt(P, 1.7, d), F: polarAt([0, 0], -1.7, d) }; };
