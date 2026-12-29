import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, line } from '../marks';
const r = String.raw;

export default {
  draw: {
    draw1: ({ x }) => [fn((u) => (u < 0 ? Math.log(-u) : NaN)), fn((u) => (u > 0 ? Math.log(u) : NaN)), ...(x ? [line(1 / x, x, Math.log(Math.abs(x))), dot(x, Math.log(Math.abs(x)))] : [])],
  },
  read: {
    read1: ({ x }) => [x ? r`השיפוע ב $x=${x}$: $${(1 / x).toFixed(2)}$` : r`ב $x=0$ הפונקציה לא מוגדרת`],
  },
} satisfies GuideBehaviors;
