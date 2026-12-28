import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
const r = String.raw;
const hyp = (a: number, b: number, h: number, color: 'a' | 'muted' = 'a'): Mark[] => [1, -1].map((s): Mark => ({ m: 'poly', color, pts: Array.from({ length: 81 }, (_, i): XY => { const y = -h + (h * i) / 40; return [s * a * Math.sqrt(1 + (y * y) / (b * b)), y]; }) }));

export default {
  draw: {
    draw1: ({ a }) => [{ m: 'seg', a: [-7, -14], b: [7, 14], color: 'muted', dash: true }, { m: 'seg', a: [-7, 14], b: [7, -14], color: 'muted', dash: true }, ...hyp(a, 2 * a, 13), { m: 'dot', at: [5, 8], label: 'T', color: 'b' }],
  },
  read: {
    read1: ({ a }) => [r`$a=${a},\ b=${2 * a}$`],
  },
} satisfies GuideBehaviors;
