import { type GuideBehaviors } from '../../decode.ts';
import { cells, dot, seg } from '../kit';
const X: [number, number] = [-5.6, 5.6], Y: [number, number] = [-4.6, 4.6];

export default {
  draw: {
    draw1: ({ x, y }) => [...cells(X, Y), seg([0, 0], [4, 0], 'd', true), seg([4, 0], [4, 2], 'e', true), seg([0, 0], [4, 2], 'a'), seg([0, 0], [0, y], 'd', true), seg([0, y], [x, y], 'e', true), seg([0, 0], [x, y], 'c'), dot('A', [4, 2], 'a')],
  },
  read: {
    read1: ({ x, y }) => [`$B(${x},${y})$`],
  },
  predicate: {
    predicate1: ({ x, y }) => 4 * x + 2 * y === 0 && x < 0,
  },
} satisfies GuideBehaviors;
