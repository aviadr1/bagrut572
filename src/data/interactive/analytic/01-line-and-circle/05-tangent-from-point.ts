import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const K: XY = [3, 2], P: XY = [0, 1];
const dist = (m: number) => Math.abs(3 * m - 1) / Math.sqrt(m * m + 1);

export default {
  draw: {
    draw1: ({ m }) => [{ m: 'ring', at: K, r: Math.sqrt(5), color: 'a' }, { m: 'fn', f: (x) => m * x + 1, color: 'b' }, { m: 'dot', at: K, label: 'K' }, { m: 'dot', at: P, label: 'P' }],
  },
  read: {
    read1: ({ m }) => [r`המרחק של $K$ מהישר: $${(Math.round(dist(m) * 1000) / 1000).toFixed(3)}$. הרדיוס: $\sqrt5\approx2.236$`],
  },
  predicate: {
    predicate1: ({ m }) => m === 2 || m === -0.5,
  },
  curve: {
    curve1: (x) => 6 + 1.05 * (x - 4),
  },
} satisfies GuideBehaviors;
