import { type GuideBehaviors } from '../../decode.ts';
import { alg, dot, line, mul } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ a, b }) => [line([1, 2], [a, b]), dot([1, 2], 'a', 'z_1')],
  },
  read: {
    read1: ({ a, b }) => { const p = mul([1, 2], [a, b]); return [r`$z_1+z_2=${alg(1 + a, 2 + b)}$`, r`$z_1z_2=${alg(p[0], p[1])}$`]; },
  },
  predicate: {
    predicate1: ({ a, b }) => 2 * a + b === 0,
  },
} satisfies GuideBehaviors;
