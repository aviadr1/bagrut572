import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { dot, fn, line, n2 } from '../marks';
const r = String.raw;

export default {
  curve: {
    curve1: (x) => x * x,
    curve2: curveOf(line(0, 0, 0)),
    curve3: curveOf(line(12, 6, 36)),
  },
  draw: {
    draw1: ({ x }) => [fn((t) => (t * t) / 2), line(2, 2, 2), line(x, x, (x * x) / 2, 'c'), dot(2, 2), dot(x, (x * x) / 2, undefined, 'c')],
  },
  read: {
    read1: ({ x }) => [r`השיפועים: $2$ ו $${n2(x)}$`, r`המכפלה: $${n2(2 * x)}$`],
  },
} satisfies GuideBehaviors;
