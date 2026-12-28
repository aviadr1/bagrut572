import { type GuideBehaviors } from '../../decode.ts';

export default {
  curve: {
    curve1: (x) => x ** 3,
  },
} satisfies GuideBehaviors;
