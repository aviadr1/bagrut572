import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, n2, vert } from '../marks';
const r = String.raw;
const f = (x: number) => 2 * (3 - x) * Math.exp(x - 2);

export default {
  draw: {
    draw1: ({ x }) => [fn(f), vert(x, [0, Math.max(f(x), 1 / f(x))]), dot(x, f(x), 'f', 'a'), dot(x, 1 / f(x), '1/f')],
  },
  read: {
    read1: ({ x }) => [r`$f=${n2(f(x))}$, $\quad\dfrac1f=${n2(1 / f(x))}$`],
  },
  curve: {
    curve1: f,
  },
} satisfies GuideBehaviors;
