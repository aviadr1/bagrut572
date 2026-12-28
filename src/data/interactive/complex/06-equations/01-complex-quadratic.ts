import { type GuideBehaviors } from '../../decode.ts';
import { alg, dot, line, mul } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ a, b }) => [line([1 - a, 1 - b], [1 + a, 1 + b], 'a', false), dot([1 + a, 1 + b], 'b', 'z_1'), dot([1 - a, 1 - b], 'b', 'z_2'), dot([1, 1], 'c')],
  },
  read: {
    read1: ({ a, b }) => { const p = mul([1 + a, 1 + b], [1 - a, 1 - b]); return [r`$d^2=${alg(a * a - b * b, 2 * a * b)}$`, r`$z_1z_2=${alg(p[0], p[1])}$`]; },
  },
} satisfies GuideBehaviors;
