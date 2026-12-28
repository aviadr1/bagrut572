import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import type { XY } from '../../types';
import { deg, arrow, dot } from '../kit';
export default {
  draw: {
    draw1: ({ t }) => { let p: XY = [0, 0]; const c = ['a', 'b', 'c', 'd'] as const; return [...c.map((color, k) => { const q = polar(1, k * t), n: XY = [p[0] + q[0], p[1] + q[1]], m = arrow(p, n, color); p = n; return m; }), dot(p, 'fg')]; },
  },
  format: {
    format1: deg,
  },
  predicate: {
    predicate1: ({ t }) => t === 90 || t === 270,
    predicate2: ({ t }) => t === 120 || t === 240,
  },
} satisfies GuideBehaviors;
