import { type GuideBehaviors } from '../../decode.ts';
import { dot, line, poly, seg } from '../kit';
export default {
  draw: {
    draw1: ({ x }) => [line(1, -1, 'muted'), poly([[-2, 1], [4, 1], [x, x - 1]]), seg([x, 1], [x, x - 1], 'd', true), dot('A', [-2, 1], 'a'), dot('B', [4, 1], 'a')],
  },
  read: {
    read1: ({ x }) => [`$AB=6$, הגובה $${Math.abs(x - 2)}$`],
  },
  position: {
    position1: ({ x }) => x - 1,
  },
  predicate: {
    predicate1: ({ x }) => Math.abs(x - 2) === 3,
    predicate2: ({ x }) => Math.abs(x - 2) > 3,
  },
} satisfies GuideBehaviors;
