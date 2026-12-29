import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { dot, fn, line } from '../marks';
const r = String.raw;

export default {
  draw: {
    draw1: ({ a }) => [line(1, 0, 1, 'muted', true), fn((x) => a ** x), line(Math.log(a), 0, 1, 'b'), dot(0, 1)],
  },
  read: {
    read1: ({ a }) => [r`השיפוע ב $(0,1)$: $${Math.log(a).toFixed(3)}$`],
  },
  curve: {
    curve1: Math.exp,
    curve2: curveOf(line(4, Math.log(4), 4, 'b', true)),
    curve3: (x) => Math.exp(2 * x),
  },
} satisfies GuideBehaviors;
