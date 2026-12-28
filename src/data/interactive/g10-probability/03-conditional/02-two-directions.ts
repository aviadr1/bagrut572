import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const bars = (a: number, b: number): Mark[] => [
  { m: 'poly', pts: [[0, 12], [a, 12], [a, 20], [0, 20]], close: true, color: 'a', fill: true }, { m: 'poly', pts: [[0, 0], [b, 0], [b, 8], [0, 8]], close: true, color: 'b', fill: true },
  { m: 'poly', pts: [[0, 12], [12, 12], [12, 20], [0, 20]], close: true, color: 'c', fill: true }, { m: 'poly', pts: [[0, 0], [12, 0], [12, 8], [0, 8]], close: true, color: 'c', fill: true },
  { m: 'text', at: [a + 5, 16], text: `A: ${a}`, color: 'a', anchor: 'start', dy: 5 }, { m: 'text', at: [b + 5, 4], text: `B: ${b}`, color: 'b', anchor: 'start', dy: 5 }, { m: 'text', at: [6, 10], text: '12', color: 'c', dy: 5 },
];

export default {
  draw: {
    draw1: ({ a, b }) => bars(a, b),
  },
  read: {
    read1: ({ a, b }) => [r`$P(A/B)=\frac{12}{${b}}\approx${(12 / b).toFixed(2)}$`, r`$P(B/A)=\frac{12}{${a}}\approx${(12 / a).toFixed(2)}$`],
  },
} satisfies GuideBehaviors;
