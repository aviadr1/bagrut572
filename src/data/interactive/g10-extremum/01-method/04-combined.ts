import { type GuideBehaviors } from '../../decode.ts';

export default {
  curve: {
    curve1: (x) => (50 + x) * (120 - x),
  },
} satisfies GuideBehaviors;
