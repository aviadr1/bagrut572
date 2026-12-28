import { type GuideBehaviors } from '../../decode.ts';
import { alg, arrow, dot, vec } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ a, b }) => { const m = Math.hypot(a, b); return [{ m: 'dot', at: [2, 4], r: 11, hollow: true, color: 'c' }, ...vec([a, b], 'a').slice(0, m > 0 ? 1 : 0), ...(m > 0 ? [arrow([a, b], [a + m, b], 'c')] : []), dot([a + m, b], 'c')]; },
  },
  read: {
    read1: ({ a, b }) => [r`$z=${alg(a, b)}$`],
  },
} satisfies GuideBehaviors;
