import { type GuideBehaviors } from '../../decode.ts';

export default {
  curve: {
    curve1: (x) => x * Math.sqrt(x + 3),
    curve2: (x) => x * Math.sqrt(x + 3),
    curve3: (x) => -x * Math.sqrt(x + 3),
    curve4: (x) => x * Math.sqrt(3 - x),
  },
} satisfies GuideBehaviors;
