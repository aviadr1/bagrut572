import { type GuideBehaviors } from '../../decode.ts';
import { f } from '../draw';
const r = String.raw;
const seq = [1, 5, 13, 29];

export default {
  draw: {
    draw1: ({ c }) => seq.flatMap((v, i) => [{ m: 'bar' as const, x: i + 1, y: c, color: 'b' as const }, { m: 'bar' as const, x: i + 1, from: c, y: c + v, color: 'a' as const, label: String(v + c) }]),
  },
  read: {
    read1: ({ c }) => [r`$\dfrac{${5 + c}}{${1 + c}}\approx${f((5 + c) / (1 + c))},\quad\dfrac{${13 + c}}{${5 + c}}\approx${f((13 + c) / (5 + c))},\quad\dfrac{${29 + c}}{${13 + c}}\approx${f((29 + c) / (13 + c))}$`],
  },
} satisfies GuideBehaviors;
