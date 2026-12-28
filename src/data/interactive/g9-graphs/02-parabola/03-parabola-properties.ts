import { type GuideBehaviors } from '../../decode.ts';

export default {
  curve: {
    curve1: (x) => -x * x + 2 * x + 8,
  },
} satisfies GuideBehaviors;
