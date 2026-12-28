import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn } from '../marks';
const r = String.raw;

export default {
  draw: {
    draw1: ({ x }) => [fn((u) => 8 - 2 * u), { m: 'seg', a: [x, 0], b: [x, 8 - 2 * x], color: 'b', width: 3 }, dot(x, 8 - 2 * x)],
  },
  read: {
    read1: ({ x }) => [r`בתוך הלוגריתם: $8-2\cdot${x < 0 ? `(${x})` : x}=${8 - 2 * x}$`],
  },
  curve: {
    curve1: (x) => x * x - 2 * x - 8,
  },
} satisfies GuideBehaviors;
