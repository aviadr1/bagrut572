import { type GuideBehaviors } from '../../decode.ts';
import { cells, dot, seg } from '../kit';
export default {
  draw: {
    draw1: ({ x, y }) => [...cells([-5.6, 5.6], [-4.6, 4.6]), seg([0, 0], [x, 0], 'd'), seg([x, 0], [x, y], 'e'), seg([0, 0], [x, y], 'c'), dot('A', [0, 0], 'a')],
  },
  read: {
    read1: ({ x, y }) => [`$AB^2=${Math.abs(x)}^2+${Math.abs(y)}^2=${x * x + y * y}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => x * x + y * y === 13,
    predicate2: ({ x, y }) => x * y === 0,
    predicate3: ({ x, y }) => x * x + y * y > 13,
  },
} satisfies GuideBehaviors;
