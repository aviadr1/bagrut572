import { type GuideBehaviors } from '../../decode.ts';
import { walk } from '../_kit';
const r = String.raw;

export default {
  draw: {
    draw2: ({ x, y }) => [
          { m: 'ring', at: [0, 0], r: 1, dash: true }, { m: 'ring', at: [1, 0.5], r: 0.12, color: 'c' },
          ...walk([1, 0], [Math.hypot(x, y), (Math.atan2(y, x) * 180) / Math.PI], Math.hypot(x, y) > 1.001 ? 6 : 20, { end: false }).map((k) => (k.m === 'arrow' ? { ...k, m: 'seg' as const } : k)),
        ],
  },
  predicate: {
    predicate1: ({ x, y }) => Math.hypot(x - 9, y - 6) < 2,
    predicate3: ({ x, y }) => Math.abs(Math.hypot(x, y) - 1) < 1e-6,
    predicate4: ({ x, y }) => Math.hypot(x, y) > 1,
  },
  read: {
    read1: ({ x, y }) => [r`$|q|\approx${Number(Math.hypot(x, y).toFixed(2))}$`],
  },
} satisfies GuideBehaviors;
