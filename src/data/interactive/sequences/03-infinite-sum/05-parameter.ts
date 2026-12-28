import { type GuideBehaviors } from '../../decode.ts';
import { bars, f, terms } from '../draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ x }) => bars(terms(1, (x - 2) / 3, 8).map((v) => Math.max(-3.2, Math.min(3.2, v)))),
  },
  read: {
    read1: ({ x }) => [r`$q=\dfrac{${x < 0 ? `(${x})` : x}-2}{3}\approx${f((x - 2) / 3)}$`],
  },
} satisfies GuideBehaviors;
