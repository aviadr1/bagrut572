import { type GuideBehaviors } from '../../decode.ts';
import { cells, dot, poly, seg } from '../kit';
export default {
  draw: {
    draw1: ({ x, y }) => [...cells([-5.6, 5.6], [-4.6, 4.6]), seg([x, 0], [x, y], 'e', true), seg([0, 0], [x, 0], 'd')],
    draw2: ({ x, y }) => [...cells([-5.6, 5.6], [-4.6, 4.6]), poly([[-3, -2], [3, -2], [3, 2], [x, y]]), dot('A', [-3, -2]), dot('B', [3, -2]), dot('C', [3, 2])],
  },
  read: {
    read1: ({ x, y }) => [`$P(${x},${y})$`],
    read2: ({ x, y }) => [`$D(${x},${y})$`],
  },
} satisfies GuideBehaviors;
