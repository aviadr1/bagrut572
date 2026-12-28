import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { line } from '../marks';
export default {
  curve: {
    curve1: (x) => x ** 3,
    curve2: (x) => x ** 3 - 4,
    curve3: curveOf(line(3, 1, 1, 'b', true)),
    curve4: curveOf(line(3, 1, -3, 'b', true)),
  },
} satisfies GuideBehaviors;
