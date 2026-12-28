import { type GuideBehaviors } from '../../decode.ts';
import { bars, f, terms } from '../draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ q }) => bars(terms(1, q, 9).map((v) => Math.max(-4.4, Math.min(4.4, v)))),
  },
  read: {
    read1: ({ q }) => [r`$a_2=${f(q)}$, $\quad a_{5}\approx${f(q ** 4)}$, $\quad a_{20}\approx${f(q ** 19)}$`],
  },
} satisfies GuideBehaviors;
