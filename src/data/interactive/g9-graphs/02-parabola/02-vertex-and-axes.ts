import { type GuideBehaviors } from '../../decode.ts';

export default {
  curve: {
    curve1: (x) => x * x - 6 * x + 5,
  },
} satisfies GuideBehaviors;
