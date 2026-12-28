import { type GuideBehaviors } from '../../decode.ts';
const d = (x: number) => 6 - 2 * x;

export default {
  curve: {
    curve1: d,
  },
} satisfies GuideBehaviors;
