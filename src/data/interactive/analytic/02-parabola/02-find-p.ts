import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const par = (p: number, h: number): XY[] => Array.from({ length: 81 }, (_, i): XY => { const y = -h + (2 * h * i) / 80; return [(y * y) / (2 * p), y]; });

export default {
  draw: {
    draw1: ({ p }) => [{ m: 'seg', a: [-p / 2, -8], b: [-p / 2, 8], color: 'c', dash: true }, { m: 'poly', pts: par(p, 8), color: 'a' }, { m: 'dot', at: [p / 2, 0], label: 'F', color: 'b' }, { m: 'dot', at: [2.5, 5], label: 'A' }],
  },
  read: {
    read1: ({ p }) => [r`$F\left(${p / 2},\,0\right)$, המדריך $x=${-p / 2}$`],
  },
} satisfies GuideBehaviors;
