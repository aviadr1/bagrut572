import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, n2, vert } from '../marks';
const r = String.raw;
const f = (x: number) => (x > 0 ? x ** 3 / Math.log(x) : NaN);

export default {
  draw: {
    draw1: ({ x }) => [vert(1, [-9, 14]), fn(f), ...(x === 1 ? [] : [dot(x, f(x))])],
  },
  read: {
    read1: ({ x }) => [x === 1 ? r`$\ln1=0$: כאן $f$ לא מוגדרת` : r`$\ln${x}\approx${n2(Math.log(x))}$, $\quad f(${x})\approx${n2(f(x))}$`],
  },
  curve: {
    curve1: (x) => (x < 0 ? Math.exp(-1 / x) : NaN),
    curve2: (x) => (x > 0 ? Math.exp(-1 / x) : NaN),
  },
} satisfies GuideBehaviors;
