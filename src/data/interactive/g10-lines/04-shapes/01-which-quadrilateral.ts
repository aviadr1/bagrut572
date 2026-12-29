import { type GuideBehaviors } from '../../decode.ts';
import { cells, dot, poly, r } from '../kit';
const X: [number, number] = [-5.6, 5.6], Y: [number, number] = [-4.6, 4.6];

export default {
  draw: {
    draw1: ({ x, y }) => [...cells(X, Y), poly([[-3, -2], [1, -4], [x, y], [x - 4, y + 2]]), dot('A', [-3, -2], 'a'), dot('B', [1, -4], 'a'), dot('D', [x - 4, y + 2], 'a')],
  },
  read: {
    read1: ({ x, y }) => [r`$m_{AB}=-\frac12$`, x === 1 ? r`ל $BC$ אין שיפוע` : `הצעד מ $B$ ל $C$: $${x - 1}$ ימינה, $${y + 4}$ למעלה`],
  },
  predicate: {
    predicate1: ({ x, y }) => x > 1 && y + 4 === 2 * (x - 1),
    predicate2: ({ x, y }) => y + 4 < 2 * (x - 1),
  },
} satisfies GuideBehaviors;
