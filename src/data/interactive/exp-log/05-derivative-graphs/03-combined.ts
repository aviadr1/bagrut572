import { type GuideBehaviors } from '../../decode.ts';

export default {
  curve: {
    curve1: (x) => (x <= 3 ? 2 - (x - 3) ** 2 / 9 : 2 - (x - 3) ** 2 / 2),
  },
} satisfies GuideBehaviors;
