import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { dot, fn, line, vert } from '../marks';
const r = String.raw;
const E = Math.E;
const f = (x: number) => (2 * x - 2) * Math.exp(-x);

export default {
  draw: {
    draw1: ({ a, b }) => [vert(2, [-3.5, 2.5], 'c'), dot(0, -2, undefined, 'c'), fn((x) => (a * x + b) * Math.exp(-x)), ...(a ? [dot(1 - b / a, a * Math.exp(b / a - 1))] : [])],
  },
  read: {
    read1: ({ a, b }) => [r`$f(x)=(${a}x${b < 0 ? b : `+${b}`})e^{-x}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => a !== 0 && 1 - b / a === 2,
  },
  curve: {
    curve1: f,
    curve2: curveOf(line(2 / E, 1, 0)),
  },
} satisfies GuideBehaviors;
