import { type GuideBehaviors } from '../../decode.ts';
import { bars, f, line } from '../draw';
const r = String.raw;
const fish = (n: number) => 200 + 80 * 1.5 ** (n - 1);

export default {
  draw: {
    draw1: ({ n }) => [...bars(Array.from({ length: n }, (_, i) => Math.min(1750, fish(i + 1))), (i) => (i === n ? 'a' : 'muted')), ...line(1000, 9.6, '')],
  },
  read: {
    read1: ({ n }) => [r`$a_{${n}}\approx${f(fish(n))}$`],
  },
} satisfies GuideBehaviors;
