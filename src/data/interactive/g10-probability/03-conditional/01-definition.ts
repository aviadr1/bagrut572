import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const zoom = (b: number, both: number): Mark[] => [
  { m: 'poly', pts: [[0, 60], [100, 60], [100, 80], [0, 80]], close: true, color: 'muted' },
  { m: 'poly', pts: [[0, 60], [b, 60], [b, 80], [0, 80]], close: true, fill: true, color: 'a' },
  { m: 'poly', pts: [[0, 60], [both, 60], [both, 80], [0, 80]], close: true, fill: true, color: 'b' },
  { m: 'seg', a: [0, 60], b: [0, 25], color: 'muted', dash: true }, { m: 'seg', a: [b, 60], b: [100, 25], color: 'muted', dash: true },
  { m: 'poly', pts: [[0, 5], [100, 5], [100, 25], [0, 25]], close: true, fill: true, color: 'a' },
  { m: 'poly', pts: [[0, 5], [(100 * both) / b, 5], [(100 * both) / b, 25], [0, 25]], close: true, fill: true, color: 'b' },
  { m: 'text', at: [50, 86], text: 'כל הלקוחות', color: 'muted' }, { m: 'text', at: [50, -6], text: 'רק מי שקנו לחם', color: 'muted', dy: 3 },
];

export default {
  draw: {
    draw1: ({ b }) => zoom(b, 20),
  },
  read: {
    read1: ({ b }) => [r`$P(A/B)=\frac{0.2}{${b / 100}}\approx${(20 / b).toFixed(2)}$`],
  },
} satisfies GuideBehaviors;
