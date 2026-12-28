import { type GuideBehaviors } from '../../decode.ts';

const f = (x: number) => x * x - 6 * x + 5;

export default {
  curve: {
    curve1: (x) => Math.abs(f(x)),
  },
} satisfies GuideBehaviors;
