import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
const r = String.raw;
const ell = (a: number, b: number, h = 0, d = 0): XY[] => Array.from({ length: 97 }, (_, i): XY => [h + a * Math.cos((i * Math.PI) / 48), d + b * Math.sin((i * Math.PI) / 48)]);
const two = (v: number) => String(Math.round(v * 100) / 100);
const nails = (c: number): Mark[] => [{ m: 'dot', at: [-c, 0], label: 'F_1', color: 'b' }, { m: 'dot', at: [c, 0], label: 'F_2', color: 'c' }];

export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'seg', a: [x, y], b: [-7, 0], color: 'b', width: 3 }, { m: 'seg', a: [x, y], b: [7, 0], color: 'c', width: 3 }, ...nails(7)],
    draw2: ({ c }) => { const b = Math.sqrt(169 - c * c); return [{ m: 'seg', a: [-16, 5], b: [16, 5], color: 'muted', dash: true }, { m: 'poly', pts: ell(13, b), color: 'a' }, { m: 'seg', a: [0, b], b: [-c, 0], color: 'b', width: 3 }, { m: 'seg', a: [0, b], b: [c, 0], color: 'c', width: 3 }, { m: 'seg', a: [0, 0], b: [0, b], color: 'd', dash: true }, ...nails(c), { m: 'dot', at: [0, b], label: 'B' }]; },
  },
  read: {
    read1: ({ x, y }) => { const u = Math.hypot(x + 7, y), v = Math.hypot(x - 7, y); return [r`$PF_1=${two(u)}$ $\qquad$ $PF_2=${two(v)}$`, r`הסכום: $${two(u + v)}$`]; },
    read2: ({ c }) => [r`$BF_1=BF_2=13$ $\qquad$ $c=${c}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => y !== 0 && Math.abs(Math.hypot(x + 7, y) + Math.hypot(x - 7, y) - 28) < 0.12,
    predicate2: ({ x, y }) => y === 0 && Math.abs(x) === 14,
    predicate3: ({ x, y }) => y === 0 && Math.abs(x) <= 7,
    predicate4: ({ x, y }) => Math.hypot(x + 7, y) + Math.hypot(x - 7, y) < 28,
  },
} satisfies GuideBehaviors;
