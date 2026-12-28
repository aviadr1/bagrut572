import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, line, n2 } from '../marks';
const r = String.raw;
const f = (x: number) => (x - 2) ** 3 + 1;

export default {
  draw: {
    draw1: ({ x }) => [fn(f), line(3 * (x - 2) ** 2, x, f(x)), dot(x, f(x), undefined, 'c')],
  },
  read: {
    read1: ({ x }) => [r`בסוגריים: $x-2=${n2(x - 2)}$`, r`$f'(${n2(x)})=${n2(3 * (x - 2) ** 2)}$`],
  },
} satisfies GuideBehaviors;
