import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn } from '../marks';
const r = String.raw;

export default {
  curve: {
    curve1: (t) => 8 * t,
    curve2: (t) => 2 * t * t,
  },
  draw: {
    draw1: ({ b }) => { const f = (x: number) => x * x - 4 * x + 5; return [fn(f), { m: 'seg', a: [1, 2], b: [b, f(b)], color: 'b', width: 2.5 }, dot(1, 2, 'A', 'c'), dot(b, f(b), 'B')]; },
  },
  read: {
    read1: ({ b }) => [r`$f(1)=2,\quad f(${b})=${b * b - 4 * b + 5}$`],
  },
} satisfies GuideBehaviors;
