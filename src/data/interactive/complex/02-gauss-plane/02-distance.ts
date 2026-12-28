import { type GuideBehaviors } from '../../decode.ts';
import { alg } from '../kit';
export default {
  draw: {
    draw1: ({ a, b }) => [{ m: 'seg', a: [0, 0], b: [a, 0], color: 'a' }, { m: 'seg', a: [a, 0], b: [a, b], color: 'c' }, { m: 'arrow', a: [0, 0], b: [a, b], color: 'b' }],
  },
  read: {
    read1: ({ a, b }) => [`$z=${alg(a, b)}$, $\\quad a^2+b^2=${a * a + b * b}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => a * a + b * b === 25 && a * b !== 0,
    predicate2: ({ a, b }) => a * a + b * b === 25,
    predicate3: ({ a, b }) => Math.abs(a) + Math.abs(b) === 5,
    predicate4: ({ a, b }) => a * a + b * b < 25,
  },
} satisfies GuideBehaviors;
