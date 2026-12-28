import { type GuideBehaviors } from '../../decode.ts';
import { dot, line } from '../kit';
const r = String.raw;
const two = (v: number) => Math.round(v * 100) / 100;

export default {
  draw: {
    draw1: ({ x, y }) => [line([-1, -1], [3, 1]), line([x, y], [-1, -1], 'a', false), line([x, y], [3, 1], 'c', false), dot([-1, -1], 'a', 'a'), dot([3, 1], 'c', 'b')],
  },
  read: {
    read1: ({ x, y }) => [r`$|z-a|=${two(Math.hypot(x + 1, y + 1))}$`, r`$|z-b|=${two(Math.hypot(x - 3, y - 1))}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => y === 2 - 2 * x && x !== 1,
    predicate2: ({ x, y }) => 2 * x + y < 2,
  },
} satisfies GuideBehaviors;
