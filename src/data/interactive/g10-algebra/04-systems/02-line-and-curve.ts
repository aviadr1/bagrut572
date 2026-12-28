import { type GuideBehaviors } from '../../decode.ts';

export default {
  curve: {
    curve1: x => x * x - 2 * x,
    curve2: x => x,
    curve3: x => x * x - 2 * x,
    curve4: x => x,
  },
} satisfies GuideBehaviors;
