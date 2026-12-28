import { type GuideBehaviors } from '../../decode.ts';
import { alg, arrow, dot } from '../kit';
export default {
  draw: {
    draw1: ({ a, b }) => [dot([2, 1], 'a', 'w'), dot([-1, 3], 'a', 'z'), arrow([2, 1], [-1, 3], 'a', true), arrow([0, 0], [a, b], 'b')],
  },
  read: {
    read1: ({ a, b }) => [`$v=${alg(a, b)}$`],
    read2: ({ a, b }) => [`$M=${alg(a, b)}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => b === a + 2,
  },
} satisfies GuideBehaviors;
