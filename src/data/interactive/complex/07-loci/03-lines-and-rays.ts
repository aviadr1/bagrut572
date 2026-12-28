import { type GuideBehaviors } from '../../decode.ts';
import { arrow, dot } from '../kit';
export default {
  draw: {
    draw1: ({ x, y }) => [...(x === 1 && y === 1 ? [] : [arrow([1, 1], [x, y], 'b')]), dot([1, 1], 'a', 'a')],
  },
  predicate: {
    predicate1: ({ x, y }) => y - 1 === -(x - 1) && x < 1,
    predicate2: ({ x, y }) => x + y === 2,
    predicate3: ({ x, y }) => y === -x && x < 0,
  },
} satisfies GuideBehaviors;
