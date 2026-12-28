import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, n2 } from '../marks';
const r = String.raw;
const d = (x: number) => (5 - x) * Math.exp(x / 2 - 1);

export default {
  curve: {
    curve1: (x) => (2 - x) * 0.8,
    curve2: (x) => (x - 2) * 0.8,
    curve3: (x) => (x - 2) ** 2 * 0.5,
    curve4: (x) => ((x - 1) * (x - 5)) / 2,
  },
  draw: {
    draw1: ({ x }) => [fn(d), { m: 'seg', a: [x, 0], b: [x, d(x)], color: 'muted', dash: true }, dot(x, d(x))],
  },
  read: {
    read1: ({ x }) => [r`$f'(${n2(x)})=${n2(d(x))}$`],
  },
} satisfies GuideBehaviors;
