import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const positives = (ill: number): Mark[] => {
  const a = (ill * 9) / 10, b = (1000 - ill) / 10, top = a + b, w = (v: number) => (100 * v) / top;
  return [{ m: 'poly', pts: [[0, 0], [w(a), 0], [w(a), 10], [0, 10]], close: true, fill: true, color: 'b' }, { m: 'poly', pts: [[w(a), 0], [100, 0], [100, 10], [w(a), 10]], close: true, fill: true, color: 'a' }, { m: 'text', at: [0, 15], text: `חולים: ${a}`, color: 'b', anchor: 'start' }, { m: 'text', at: [100, 15], text: `בריאים: ${b}`, color: 'a', anchor: 'end' }];
};

export default {
  draw: {
    draw1: ({ n }) => positives(n),
  },
  read: {
    read1: ({ n }) => [r`חולים מתוך החיוביים: $\frac{${(n * 9) / 10}}{${(n * 9) / 10 + (1000 - n) / 10}}\approx${((n * 0.9) / (n * 0.9 + (1000 - n) * 0.1)).toFixed(2)}$`],
  },
} satisfies GuideBehaviors;
