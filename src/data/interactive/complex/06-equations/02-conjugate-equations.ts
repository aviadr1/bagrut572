import { type GuideBehaviors } from '../../decode.ts';
import { alg, vec } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ a, b }) => [{ m: 'dot', at: [6, -2], r: 11, hollow: true, color: 'c' }, ...vec([3 * a, -b], 'c')],
  },
  read: {
    read1: ({ a, b }) => [r`$z=${alg(a, b)}$`],
  },
} satisfies GuideBehaviors;
