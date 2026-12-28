import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, n2 } from '../marks';
const r = String.raw;
const f = (x: number) => 9 * Math.exp(-x / 3);
const q = (x: number) => 4 * x * Math.exp(-x / 2);

export default {
  draw: {
    draw1: ({ t }) => [{ m: 'poly', pts: [[0, 0], [t, 0], [t, f(t)], [0, f(t)]], close: true, fill: true, color: 'c' }, fn(f), dot(t, f(t), 'P')],
  },
  read: {
    read1: ({ t }) => [r`$S=${n2(t)}\cdot${n2(f(t))}\approx${n2(t * f(t))}$`],
  },
  curve: {
    curve1: q,
  },
} satisfies GuideBehaviors;
