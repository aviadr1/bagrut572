import { type GuideBehaviors } from '../../decode.ts';
import { dot, line } from '../kit';
const r = String.raw;
const sum = (x: number, y: number) => Math.hypot(x - 4, y) + Math.hypot(x + 4, y);

export default {
  draw: {
    draw1: ({ x, y }) => [line([4, 0], [x, y], 'a', false), line([-4, 0], [x, y], 'c', false), dot([4, 0], 'a', '4'), dot([-4, 0], 'c', '−4')],
  },
  read: {
    read1: ({ x, y }) => [r`$|z-4|+|z+4|=${Math.round(sum(x, y) * 100) / 100}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => y > 0 && Math.abs(sum(x, y) - 10) < 1e-9,
    predicate2: ({ x, y }) => y === 0 && Math.abs(x) === 5,
    predicate3: ({ x, y }) => sum(x, y) < 10,
  },
} satisfies GuideBehaviors;
