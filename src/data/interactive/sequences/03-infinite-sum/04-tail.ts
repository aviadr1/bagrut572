import { type GuideBehaviors } from '../../decode.ts';
import { bars, f } from '../draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ q }) => [...bars([1, q / (1 - q)], (i) => (i === 1 ? 'a' : 'b')), { m: 'text', at: [1, -0.18], text: 'a_1' }, { m: 'text', at: [2, -0.18], text: 'כל השאר' }],
  },
  read: {
    read1: ({ q }) => [r`$\dfrac{q}{1-q}\approx${f(q / (1 - q))}$`],
  },
} satisfies GuideBehaviors;
