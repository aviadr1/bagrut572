import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { line } from '../marks';
export default {
  curve: {
    curve1: (x) => x * x,
    curve2: curveOf(line(8, 4, 16)),
  },
} satisfies GuideBehaviors;
