import { type GuideBehaviors } from '../../decode.ts';
import { cells, dot, poly, r } from '../kit';
const X: [number, number] = [-5.6, 5.6], Y: [number, number] = [-4.6, 4.6];

export default {
  draw: {
    draw1: ({ x, y }) => [...cells(X, Y), poly([[-2, -1], [1, -2], [3, 1], [x, y]]), dot('A', [-2, -1], 'a'), dot('B', [1, -2], 'a'), dot('C', [3, 1], 'a')],
  },
  read: {
    read1: ({ x, y }) => [`מ $A$ ל $D$: $${x + 2}$ ב $x$, $${y + 1}$ ב $y$`, r`מ $B$ ל $C$: $2$ ב $x$, $3$ ב $y$`],
  },
} satisfies GuideBehaviors;
