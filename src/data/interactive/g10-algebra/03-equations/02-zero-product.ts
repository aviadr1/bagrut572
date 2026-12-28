import { type GuideBehaviors } from '../../decode.ts';

export default {
  curve: {
    curve1: x => x * x,
    curve2: x => 8 * x,
  },
} satisfies GuideBehaviors;
