import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f = (x: number) => x * x - 6 * x + 5;
const g = (x: number) => 5 - x;
const graph: Mark[] = [{ m: 'fn', f, color: 'a' }];

export default {
  curve: {
    curve1: f,
    curve2: f,
    curve3: g,
  },
  draw: {
    draw1: ({ k }) => [...graph, { m: 'seg', a: [-2, k], b: [8, k], color: 'b', width: 3 }, ...(k >= -4 ? [3 - Math.sqrt(k + 4), 3 + Math.sqrt(k + 4)].map((x): Mark => ({ m: 'dot', at: [x, k], color: 'd' })) : [])],
  },
  read: {
    read1: ({ k }) => [r`$k=${k}$`],
  },
} satisfies GuideBehaviors;
