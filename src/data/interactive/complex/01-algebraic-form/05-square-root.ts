import { type GuideBehaviors } from '../../decode.ts';
import { alg, mul, vec } from '../kit';
export default {
  draw: {
    draw1: ({ a, b }) => [{ m: 'ring', at: [-3, 4], r: 0.5, color: 'c' }, { m: 'arrow', a: [0, 0], b: [a, b], color: 'b' }, ...vec(mul([a, b], [a, b]), 'c', 'z^2', true)],
  },
  read: {
    read1: ({ a, b }) => [`$z=${alg(a, b)}$, $\\quad z^2=${alg(...mul([a, b], [a, b]))}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => a * a - b * b === -3 && a * b === 2,
    predicate2: ({ a, b }) => a * a - b * b === -3,
    predicate3: ({ a, b }) => a * b === 2,
  },
} satisfies GuideBehaviors;
