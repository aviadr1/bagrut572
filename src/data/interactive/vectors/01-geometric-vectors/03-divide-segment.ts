import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
import { r } from '../scene';
const A: XY = [-3, 0.9], B: XY = [3, 0.9];
const on = (k: number): XY => [A[0] + (B[0] - A[0]) * k, 0.9];
const line = (k: number, parts = 12): Mark[] => [
  { m: 'seg', a: A, b: on(k), color: 'a', width: 4 }, { m: 'seg', a: on(k), b: B, color: 'c', width: 4 },
  ...Array.from({ length: parts + 1 }, (_, i): Mark => { const p = on(i / parts); return { m: 'seg', a: [p[0], p[1] - 0.12], b: [p[0], p[1] + 0.12], color: 'muted', width: 1.5 }; }),
  { m: 'text', at: [A[0], 1.35], text: 'A' }, { m: 'text', at: [B[0], 1.35], text: 'B' },
];

export default {
  draw: {
    draw1: ({ k }) => line(k / 12),
  },
  read: {
    read1: ({ k }) => [r`$AP=${k}$ יחידות, $\quad PB=${12 - k}$ יחידות`],
  },
  position: {
    position1: ({ k }) => on(k / 12)[0],
  },
  set: {
    set1: (x) => ({ k: 2 * (x - A[0]) }),
  },
  predicate: {
    predicate1: ({ k }) => k === 4 || k === 8,
  },
} satisfies GuideBehaviors;
