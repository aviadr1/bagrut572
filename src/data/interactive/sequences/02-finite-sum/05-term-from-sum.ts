import { type GuideBehaviors } from '../../decode.ts';
import { bars, f } from '../draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ k }) => bars([10 + k, 40], (i) => (i === 1 ? 'b' : 'a'), (i) => `a_${i}`),
  },
  read: {
    read1: ({ k }) => [r`$a_1=S_1=10${k < 0 ? k : `+${k}`}=${10 + k}$, $\quad a_2=S_2-S_1=40$`, r`$\dfrac{a_2}{a_1}\approx${f(40 / (10 + k))}$`],
  },
} satisfies GuideBehaviors;
