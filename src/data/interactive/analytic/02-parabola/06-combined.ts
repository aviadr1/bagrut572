import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const par = (p: number, h: number): XY[] => Array.from({ length: 81 }, (_, i): XY => { const y = -h + (2 * h * i) / 80; return [(y * y) / (2 * p), y]; });

export default {
  draw: {
    draw1: ({ y }) => [{ m: 'poly', pts: par(10, 26), color: 'a' }, { m: 'fn', f: (x) => x / 2 + 10, color: 'b' }, { m: 'fn', f: (x) => (10 / y) * (x + (y * y) / 20), color: 'd' }, { m: 'dot', at: [y, (20 + y) / 2], label: 'N', color: 'c' }, { m: 'dot', at: [20, 20], label: 'P' }],
  },
  read: {
    read1: ({ y }) => [r`$m_P=\frac{10}{20}=0.5$`, r`$m_B=\frac{10}{${y}}\approx${Math.round(1000 / y) / 100}$`, r`$N\left(${y},\,${(20 + y) / 2}\right)$`],
  },
  position: {
    position1: ({ y }) => (y * y) / 20,
  },
} satisfies GuideBehaviors;
