import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const two = (v: number) => String(Math.round(v * 100) / 100);
const foci = (c: number): Mark[] => [{ m: 'dot', at: [-c, 0], label: 'F_1', color: 'b' }, { m: 'dot', at: [c, 0], label: 'F_2', color: 'c' }];
const gap = (x: number, y: number) => Math.abs(Math.hypot(x + 8, y) - Math.hypot(x - 8, y));

export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'seg', a: [x, y], b: [-8, 0], color: 'b', width: 3 }, { m: 'seg', a: [x, y], b: [8, 0], color: 'c', width: 3 }, ...foci(8)],
  },
  read: {
    read1: ({ x, y }) => [r`$PF_1=${two(Math.hypot(x + 8, y))}$ $\qquad$ $PF_2=${two(Math.hypot(x - 8, y))}$`, r`ההפרש: $${two(gap(x, y))}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => y !== 0 && Math.abs(gap(x, y) - 8) < 0.12,
    predicate2: ({ x, y }) => y === 0 && Math.abs(x) === 4,
    predicate3: ({ x, y }) => gap(x, y) < 8,
  },
} satisfies GuideBehaviors;
