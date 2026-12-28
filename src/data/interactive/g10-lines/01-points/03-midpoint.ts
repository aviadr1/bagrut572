import { type GuideBehaviors } from '../../decode.ts';
import { cells, dot, seg } from '../kit';
export default {
  draw: {
    draw1: ({ x, y }) => [...cells([-5.6, 5.6], [-3.6, 4.6]), seg([-4, 3], [2, -1], 'c'), seg([-4, 3], [x, y], 'd', true), seg([x, y], [2, -1], 'e', true), dot('A', [-4, 3], 'a'), dot('B', [2, -1], 'a')],
  },
  read: {
    read1: ({ x, y }) => [`מ־$A$ ל־$M$: $${x + 4}$ ב־$x$, $${y - 3}$ ב־$y$`, `מ־$M$ ל־$B$: $${2 - x}$ ב־$x$, $${-1 - y}$ ב־$y$`],
  },
} satisfies GuideBehaviors;
