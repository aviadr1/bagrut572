import { type GuideBehaviors } from '../../decode.ts';
import { dot, flat, fn, n2 } from '../marks';
const r = String.raw;

export default {
  draw: {
    draw1: ({ x }) => [flat(8, [-4.5, 6], 'c'), fn((u) => u * (u - 2)), dot(x, x * (x - 2))],
  },
  read: {
    read1: ({ x }) => [r`$x(x-2)=${n2(x * (x - 2))}$`],
  },
} satisfies GuideBehaviors;
