import { type GuideBehaviors } from '../../decode.ts';
import { alg, arrow, dot } from '../kit';
export default {
  draw: {
    draw1: ({ a, b }) => [arrow([1, 1], [3, 2], 'a'), dot([1, 1], 'fg', 'c'), dot([3, 2], 'a', 'z'), arrow([1, 1], [a, b], 'b')],
    draw2: ({ a, b }) => [{ m: 'poly', pts: [[-1, -2], [2, -1], [a + 3, b + 1], [a, b]], close: true, dash: true, color: 'muted' }, arrow([-1, -2], [2, -1], 'a'), dot([-1, -2], 'a', 'A'), dot([2, -1], 'a', 'B'), arrow([-1, -2], [a, b], 'b')],
  },
  read: {
    read1: ({ a, b }) => [`$p=${alg(a, b)}$`],
    read2: ({ a, b }) => [`$D=${alg(a, b)}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => 2 * (a - 1) + (b - 1) === 0 && a !== 1,
    predicate2: ({ a, b }) => 3 * (a + 1) + (b + 2) === 0 && a !== -1,
  },
} satisfies GuideBehaviors;
