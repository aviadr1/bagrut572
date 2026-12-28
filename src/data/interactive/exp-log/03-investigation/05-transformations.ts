import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn } from '../marks';
const r = String.raw;
const f = (x: number) => 3 * x * Math.exp(1 - x);

export default {
  draw: {
    draw1: ({ c, d }) => [fn(f, 'muted', { dash: true }), fn((x) => f(x - c) + d), dot(1 + c, 3 + d, undefined, 'a'), dot(3, 1, 'P', 'c')],
  },
  read: {
    read1: ({ c, d }) => [r`$g(x)=f(x${c > 0 ? `-${c}` : c < 0 ? `+${-c}` : ''})${d > 0 ? `+${d}` : d < 0 ? d : ''}$`],
  },
  curve: {
    curve1: f,
    curve2: (x) => f(2 * x),
  },
} satisfies GuideBehaviors;
