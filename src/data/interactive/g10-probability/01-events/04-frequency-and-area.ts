import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const target = (k: number): Mark[] => [{ m: 'ring', at: [0, 0], r: 4, color: 'a' }, { m: 'ring', at: [0, 0], r: k, color: 'b', fill: true }, { m: 'seg', a: [0, 0], b: [k, 0], color: 'b' }];

export default {
  draw: {
    draw1: ({ k }) => target(k),
  },
  read: {
    read1: ({ k }) => [r`שטח פנימי: $${k * k}\pi$, $\quad$ שטח הלוח: $16\pi$`],
  },
} satisfies GuideBehaviors;
