import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn } from '../marks';
const r = String.raw;

export default {
  draw: {
    draw1: ({ a }) => [fn((x) => x * x - 6 * x + a), dot(3, a - 9)],
  },
  read: {
    read1: ({ a }) => [r`הקודקוד: $(3,\,${a - 9})$`],
  },
  curve: {
    curve1: (x) => Math.log(x * x - 6 * x + 13),
  },
} satisfies GuideBehaviors;
