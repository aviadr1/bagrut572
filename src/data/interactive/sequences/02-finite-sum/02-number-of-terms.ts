import { type GuideBehaviors } from '../../decode.ts';
import { bars, line } from '../draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ n }) => [...bars(Array.from({ length: n }, (_, i) => Math.min(2500, 3 ** (i + 1) - 1)), (i) => (i === n ? 'a' : 'muted')), ...line(2000, 8.4, '')],
  },
  read: {
    read1: ({ n }) => [r`$S_{${n}}=\dfrac{2(3^{${n}}-1)}{2}=${3 ** n - 1}$`],
  },
} satisfies GuideBehaviors;
