import { type GuideBehaviors } from '../../decode.ts';

export default {
  curve: {
    curve1: (x) => x - 2 * Math.sqrt(x - 3),
  },
} satisfies GuideBehaviors;
