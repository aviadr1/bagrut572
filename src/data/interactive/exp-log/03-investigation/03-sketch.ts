import { type GuideBehaviors } from '../../decode.ts';
import { flat, fn } from '../marks';
const r = String.raw;
const E = Math.E;
const f = (x: number) => (x - 1) ** 2 * Math.exp(x);

export default {
  curve: {
    curve1: f,
    curve2: f,
    curve3: f,
    curve4: f,
    curve5: f,
    curve6: f,
    curve7: f,
  },
  draw: {
    draw1: ({ k }) => [fn(f), flat(k, [-7, 3], 'b')],
  },
  read: {
    read1: ({ k }) => [r`$(x-1)^2e^x=${k}$`],
  },
  predicate: {
    predicate1: ({ k }) => k > 0 && k < 4 / E,
  },
} satisfies GuideBehaviors;
