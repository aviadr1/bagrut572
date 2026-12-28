import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { dot, line, seg } from '../kit';
export default {
  draw: {
    draw1: ({ x }) => [line(0.5, 1.5, 'a'), seg([-1, 6], [x, 0.5 * x + 1.5], 'c'), dot('P', [-1, 6])],
  },
  read: {
    read1: ({ x }) => [`$PH^2=${(x + 1) ** 2 + (0.5 * x - 4.5) ** 2}$`],
  },
  position: {
    position1: ({ x }) => 0.5 * x + 1.5,
  },
  curve: {
    curve1: curveOf(line(0.5, 0, 'a')),
    curve2: curveOf(line(3, -4, 'a')),
  },
} satisfies GuideBehaviors;
