import { type GuideBehaviors } from '../../decode.ts';

const f = (x: number) => x ** 3 + 3 * x * x;

export default {
  curve: {
    curve1: f,
    curve2: (x) => 2 - x * x,
    curve3: (x) => x ** 4 / 2 - 2 * x * x,
    curve4: (x) => 3 * x - x ** 3,
  },
} satisfies GuideBehaviors;
