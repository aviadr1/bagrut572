import { type GuideBehaviors } from '../../decode.ts';

const r = String.raw;

export default {
  draw: {
    draw1: ({ p, k }) => [
          { m: 'fn', f: (x) => (x - p) ** 2 + k, from: -6, to: 6, color: 'a' },
          { m: 'seg', a: [p, -6], b: [p, 6], color: 'muted', dash: true },
        ],
  },
  read: {
    read1: ({ p, k }) => [r`קודקוד: $(${p},${k})$`],
  },
} satisfies GuideBehaviors;
