import { type GuideBehaviors } from '../../decode.ts';
import { alg, dot } from '../kit';
export default {
  draw: {
    draw1: ({ a, b }) => [{ m: 'poly', pts: [[0, 0], [a, b], [a - b, a + b], [-b, a]], close: true, fill: true, color: 'a' }, dot([-b, a], 'a', 'iz')],
    draw2: ({ a, b }) => [{ m: 'poly', pts: [[3, 1], [1, 0], [a, b]], close: true, fill: true, color: 'a' }, dot([3, 1], 'a', 'A'), dot([1, 0], 'a', 'B')],
  },
  read: {
    read1: ({ a, b }) => [`$z=${alg(a, b)}$, $\\quad iz=${alg(-b, a)}$`],
    read2: ({ a, b }) => [`$C=${alg(a, b)}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => a * a + b * b === 10,
    predicate2: ({ a, b }) => a * a + b * b < 10,
    predicate4: ({ a, b }) => 2 * (a - 1) + b === 0 && a !== 1,
  },
} satisfies GuideBehaviors;
