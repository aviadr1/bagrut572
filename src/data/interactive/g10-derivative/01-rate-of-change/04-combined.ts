import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, line, n2 } from '../marks';
const r = String.raw;
const bit = (y: number, k: number) => (x: number) => k * (x - 2) + y;

export default {
  curve: {
    curve1: bit(2, -1),
    curve2: bit(-1, 2),
    curve3: bit(2, 0),
    curve4: bit(0, 2),
  },
  draw: {
    draw1: ({ x }) => { const y = 8 - (x - 3) ** 2 / 2, k = 3 - x; return [fn((t) => 8 - (t - 3) ** 2 / 2), line(k, x, y), dot(x, y, undefined, 'c')]; },
  },
  read: {
    read1: ({ x }) => [r`גובה $f(${n2(x)})=${n2(8 - (x - 3) ** 2 / 2)}$`, r`המשיק עובר גם ב־$(${n2(x + 1)},${n2(8 - (x - 3) ** 2 / 2 + 3 - x)})$`],
  },
} satisfies GuideBehaviors;
