import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { line } from '../kit';
export default {
  curve: {
    curve1: curveOf(line(-3, 12, 'c')),
  },
} satisfies GuideBehaviors;
