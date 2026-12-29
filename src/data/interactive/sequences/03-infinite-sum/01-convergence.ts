import { type GuideBehaviors } from '../../decode.ts';
import { f } from '../draw';
const r = String.raw;

export default {
  read: {
    read1: ({ q }) => [r`$a_2=${f(q)}$, $\quad a_{5}\approx${f(q ** 4)}$, $\quad a_{20}\approx${f(q ** 19)}$`],
  },
} satisfies GuideBehaviors;
