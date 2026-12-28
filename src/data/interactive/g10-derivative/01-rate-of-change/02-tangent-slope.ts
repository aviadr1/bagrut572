import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { dot, fn, line, n2 } from '../marks';
const r = String.raw;
const sq = (x: number) => x * x;

export default {
  curve: {
    curve1: sq,
    curve2: (x) => 0.25 * x * x - 0.5 * x + 2,
    curve3: curveOf(line(0.5, 2, 2)),
    curve4: (x) => x ** 3,
    curve5: curveOf(line(3, 1, 1)),
    curve6: (x) => 3 * x,
    curve7: (x) => x * x - 1,
    curve8: (x) => 1 - x * x,
  },
  draw: {
    draw1: ({ h }) => [fn(sq), line(4 + h, 2, 4), dot(2, 4, 'A', 'c'), dot(2 + h, sq(2 + h), h > 0.35 ? 'B' : undefined)],
  },
  read: {
    read1: ({ h }) => [r`$\frac{${n2(sq(2 + h))}-4}{${n2(h)}}=${n2(4 + h)}$`],
  },
  predicate: {
    predicate1: ({ h }) => Math.abs(h - 0.1) < 1e-9,
  },
} satisfies GuideBehaviors;
