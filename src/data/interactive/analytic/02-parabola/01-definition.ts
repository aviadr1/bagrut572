import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
const r = String.raw;
const two = (v: number) => String(Math.round(v * 100) / 100);
const base: Mark[] = [{ m: 'seg', a: [-1, -9], b: [-1, 9], color: 'c', dash: true, width: 2.5 }, { m: 'dot', at: [1, 0], label: 'F', color: 'b' }];
const curve = (h: number, color: 'a' | 'muted' = 'a'): Mark => ({ m: 'poly', color, pts: Array.from({ length: 61 }, (_, i): XY => { const y = -h + (2 * h * i) / 60; return [(y * y) / 4, y]; }) });

export default {
  draw: {
    draw1: ({ x, y }) => [...base, { m: 'seg', a: [x, y], b: [1, 0], color: 'b', width: 3 }, { m: 'seg', a: [x, y], b: [-1, y], color: 'c', width: 3 }],
    draw2: ({ d }) => { const h = 2 * Math.sqrt(d - 1); return [...base, { m: 'ring', at: [1, 0], r: d, color: 'b', dash: true }, { m: 'seg', a: [d - 1, -9], b: [d - 1, 9], color: 'c' }, curve(h), { m: 'dot', at: [d - 1, h], color: 'a' }, { m: 'dot', at: [d - 1, -h], color: 'a' }]; },
  },
  read: {
    read1: ({ x, y }) => [r`עד $F$: $${two(Math.hypot(x - 1, y))}$ $\qquad$ עד הישר: $${Math.abs(x + 1)}$`],
    read2: ({ d }) => [r`המפגש: $x=${d - 1}$, $\;y=\pm${two(2 * Math.sqrt(d - 1))}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => y !== 0 && y * y === 4 * x,
    predicate2: ({ x, y }) => y * y < 4 * x,
  },
} satisfies GuideBehaviors;
