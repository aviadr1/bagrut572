import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
const r = String.raw;
const two = (v: number) => String(Math.round(v * 100) / 100);
const touch = (x: number, y: number): XY => { const d = x * x + y * y, h = 4 * Math.sqrt(d - 16); return [(16 * x - h * y) / d, (16 * y + h * x) / d]; };

export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'ring', at: [0, 0], r: 4, color: 'a' }, { m: 'dot', at: [0, 0], label: 'K' }, ...(x * x + y * y > 16 ? [{ m: 'seg', a: [x, y], b: touch(x, y), color: 'b', width: 3 }, { m: 'seg', a: [0, 0], b: touch(x, y), color: 'c' }, { m: 'seg', a: [0, 0], b: [x, y], color: 'muted', dash: true }, { m: 'dot', at: touch(x, y), label: 'T', color: 'c' }] as Mark[] : [])],
    draw2: ({ m }) => {
          const k = 6 / Math.hypot(1, m), q: XY = [k, k * m];
          const foot = (a: number, b: number): XY => { const t = (q[0] * a + q[1] * b) / (a * a + b * b); return [t * a, t * b]; };
          return [{ m: 'seg', a: [-5, -10], b: [5, 10], color: 'b' }, { m: 'seg', a: [-10, -5], b: [10, 5], color: 'c' }, { m: 'seg', a: [-2 * q[0], -2 * q[1]], b: [2 * q[0], 2 * q[1]], color: 'a', width: 3 }, { m: 'seg', a: q, b: foot(1, 2), color: 'b', dash: true }, { m: 'seg', a: q, b: foot(2, 1), color: 'c', dash: true }, { m: 'dot', at: q, label: 'Q' }];
        },
  },
  read: {
    read1: ({ x, y }) => { const d = x * x + y * y - 16; return [d > 0 ? r`$PT=${two(Math.sqrt(d))}$` : d === 0 ? r`$P$ על המעגל` : 'מכאן אין משיק']; },
    read2: ({ m }) => { const k = 6 / Math.hypot(1, m); return [r`המרחקים: $${two((k * Math.abs(2 - m)) / Math.sqrt(5))}$ $\;$ ו $\;$ $${two((k * Math.abs(1 - 2 * m)) / Math.sqrt(5))}$`]; },
  },
  predicate: {
    predicate1: ({ x, y }) => x * x + y * y === 25,
    predicate2: ({ x, y }) => x * x + y * y < 16,
    predicate3: ({ x, y }) => x * x + y * y < 25,
    predicate5: ({ m }) => Math.abs(m) === 1,
    predicate6: ({ m }) => m === 2 || m === 0.5,
  },
} satisfies GuideBehaviors;
