import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const grid = (n: number): Mark[] => Array.from({ length: n * n }, (_, i): Mark => { const x = i % n, y = Math.floor(i / n); return { m: 'poly', pts: [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], close: true, fill: true, color: 'a' }; });

export default {
  draw: {
    draw1: ({ n }) => grid(n),
  },
  read: {
    read1: ({ n }) => [r`$${n * n}$ אריחים, השטח $${n * n}\cdot3=${3 * n * n}$`],
  },
} satisfies GuideBehaviors;
