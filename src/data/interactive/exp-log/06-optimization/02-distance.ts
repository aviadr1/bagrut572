import { type GuideBehaviors } from '../../decode.ts';
import { fn, n2 } from '../marks';
const r = String.raw;
const up = (x: number) => x * x + 4;
const lo = (x: number) => (x > 0 ? 8 * Math.log(x) : NaN);

export default {
  draw: {
    draw1: ({ x }) => [fn(up), fn(lo, 'b'), { m: 'seg', a: [x, lo(x)], b: [x, up(x)], color: 'fg', width: 4 }],
  },
  read: {
    read1: ({ x }) => [r`אורך הקטע: $${n2(up(x) - lo(x))}$`],
  },
  curve: {
    curve1: up,
    curve2: lo,
    curve3: (x) => 4 * (x - 2) + 8,
    curve4: (x) => 4 * (x - 2) + 8 * Math.log(2),
    curve5: (x) => 4 * x,
    curve6: Math.exp,
  },
} satisfies GuideBehaviors;
