import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const A: XY = [1, 1], B: XY = [5, 3];
const to = (p: XY, x: number, y: number) => (p[0] - x) ** 2 + (p[1] - y) ** 2;

export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'ring', at: [x, y], r: Math.sqrt(to(A, x, y)), color: 'a' }, { m: 'seg', a: [x, y], b: A, color: 'c' }, { m: 'seg', a: [x, y], b: B, color: 'c', dash: true }, { m: 'dot', at: A, label: 'A' }, { m: 'dot', at: B, label: 'B' }],
  },
  read: {
    read1: ({ x, y }) => [r`$KA^2=${to(A, x, y)},\quad KB^2=${to(B, x, y)}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => y === 8 - 2 * x && x !== 3,
    predicate2: ({ x, y }) => to(A, x, y) < to(B, x, y),
  },
  curve: {
    curve1: (x) => 5 - (5 * x) / 12,
  },
} satisfies GuideBehaviors;
