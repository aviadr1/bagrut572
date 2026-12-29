import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { cells, dot, line, seg } from '../kit';
const X: [number, number] = [-5.6, 5.6], Y: [number, number] = [-4.6, 4.6];

export default {
  draw: {
    draw1: ({ x, y }) => [...cells(X, Y), line((y - 3) / (x + 2), 3 + (2 * (y - 3)) / (x + 2), 'c'), seg([-2, 3], [x, 3], 'd'), seg([x, 3], [x, y], 'e'), dot('A', [-2, 3], 'a')],
  },
  read: {
    read1: ({ x, y }) => [`הפרש ה $x$: $${x + 2}$, הפרש ה $y$: $${y - 3}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => y - 3 === -2 * (x + 2),
    predicate2: ({ x, y }) => 2 * (y - 3) === -(x + 2),
    predicate3: ({ x, y }) => y - 3 < -2 * (x + 2),
  },
  curve: {
    curve1: curveOf(line(2, 0, 'a')),
    curve2: curveOf(line(1 / 3, 0, 'a')),
    curve3: curveOf(line(0, 1, 'a')),
  },
} satisfies GuideBehaviors;
