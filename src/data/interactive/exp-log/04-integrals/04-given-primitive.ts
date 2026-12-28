import { type GuideBehaviors } from '../../decode.ts';
import { fn } from '../marks';
const r = String.raw;
const lin = (p: number, q: number) => `${p}x${q < 0 ? '-' : '+'}${Math.abs(q)}`;

export default {
  draw: {
    draw1: ({ a, b }) => [fn((x) => (a - b - a * x) * Math.exp(-x)), fn((x) => x * Math.exp(-x), 'b', { dash: true })],
  },
  read: {
    read1: ({ a, b }) => [r`$\left((${lin(a, b)})e^{-x}\right)'=(${lin(-a, a - b)})e^{-x}$`],
  },
} satisfies GuideBehaviors;
