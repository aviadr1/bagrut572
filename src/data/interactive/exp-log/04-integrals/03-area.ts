import { type GuideBehaviors } from '../../decode.ts';
import { fn, n2 } from '../marks';
const r = String.raw;
const g = (x: number) => Math.exp(x) - 4;

export default {
  draw: {
    draw1: ({ x }) => [{ m: 'area', f: (u) => 5 - u, g: (u) => 4 / u, a: 1, b: 4, color: 'c' }, fn((u) => (u > 0 ? 4 / u : NaN), 'b'), fn((u) => 5 - u), { m: 'seg', a: [x, 4 / x], b: [x, 5 - x], color: 'fg', width: 4 }],
  },
  read: {
    read1: ({ x }) => [r`$(5-x)-\dfrac4x=${n2(5 - x - 4 / x)}$`],
  },
  predicate: {
    predicate1: ({ x }) => x < 1 || x > 4,
  },
  curve: {
    curve1: g,
    curve2: (x) => 1.5 - (x - 2.5) ** 2 / 4,
    curve3: (x) => (x - 2.5) ** 2 / 4 - 1.5,
    curve4: (x) => 2 - x,
  },
} satisfies GuideBehaviors;
