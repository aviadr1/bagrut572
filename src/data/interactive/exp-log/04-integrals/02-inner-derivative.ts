import { type GuideBehaviors } from '../../decode.ts';
import { fn } from '../marks';
const r = String.raw;

export default {
  draw: {
    draw1: ({ k }) => [fn((x) => (2 * k * x) / (x * x + 4)), fn((x) => (3 * x) / (x * x + 4), 'b', { dash: true })],
  },
  read: {
    read1: ({ k }) => [r`$\left(${k}\ln(x^2+4)\right)'=\dfrac{${2 * k}x}{x^2+4}$`],
  },
} satisfies GuideBehaviors;
