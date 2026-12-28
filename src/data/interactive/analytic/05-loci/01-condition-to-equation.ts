import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const two = (v: number) => String(Math.round(v * 100) / 100);
const ab: Mark[] = [{ m: 'dot', at: [-3, 0], label: 'A', color: 'b' }, { m: 'dot', at: [3, 0], label: 'B', color: 'c' }];
const ratio = (x: number, y: number) => Math.hypot(x + 3, y) / Math.hypot(x - 3, y);

export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'seg', a: [x, y], b: [-3, 0], color: 'b', width: 3 }, { m: 'seg', a: [x, y], b: [3, 0], color: 'c', width: 3 }, ...ab],
  },
  read: {
    read1: ({ x, y }) => [r`$PA=${two(Math.hypot(x + 3, y))}$ $\qquad$ $PB=${two(Math.hypot(x - 3, y))}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => y !== 0 && Math.abs(ratio(x, y) - 2) < 0.05,
    predicate2: ({ x, y }) => y === 0 && (x === 1 || x === 9),
    predicate3: ({ x, y }) => ratio(x, y) < 2,
  },
} satisfies GuideBehaviors;
