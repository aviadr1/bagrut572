import { type GuideBehaviors } from '../../decode.ts';
import { at } from '../_kit';
import type { Mark } from '../../types';
const r = String.raw;
const ts = Array.from({ length: 10 }, (_, k) => 36 * k);
const src: Mark[] = [{ m: 'ring', at: [0, 2], r: 1, color: 'a', fill: true }, { m: 'text', at: [-1.5, 2.8], text: 'a_1', color: 'a' }];
const img: Mark[] = ts.map((t): Mark => { const [x, y] = at([1, t]); return { m: 'dot', at: [2 * (y + 2), -2 * x], color: 'c', r: 4 }; });

export default {
  draw: {
    draw1: ({ x, y, R }) => [...src, ...img, { m: 'ring', at: [x, y], r: R, color: 'b' }],
  },
  read: {
    read1: ({ x, y, R }) => [r`מרכז $(${x},${y})$, רדיוס $${R}$`],
  },
} satisfies GuideBehaviors;
