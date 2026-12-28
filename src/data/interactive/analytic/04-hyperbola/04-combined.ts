import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
const r = String.raw;
const hyp = (a: number, b: number, h: number, color: 'a' | 'muted' = 'a'): Mark[] => [1, -1].map((s): Mark => ({ m: 'poly', color, pts: Array.from({ length: 81 }, (_, i): XY => { const y = -h + (h * i) / 40; return [s * a * Math.sqrt(1 + (y * y) / (b * b)), y]; }) }));
const roots = (m: number): number[] => {
  const q = 4 - m * m, d = 288 * 4 - 144 * m * m; // (4 - m^2)x^2 - 12mx - 72 = 0, d = disc
  if (q === 0) return [-6 / m];
  return d < 0 ? [] : [(12 * m - Math.sqrt(d)) / (2 * q), (12 * m + Math.sqrt(d)) / (2 * q)].sort((u, v) => u - v);
};

export default {
  draw: {
    draw1: ({ m }) => [{ m: 'seg', a: [-8, -16], b: [8, 16], color: 'muted', dash: true }, { m: 'seg', a: [-8, 16], b: [8, -16], color: 'muted', dash: true }, ...hyp(3, 6, 16), { m: 'seg', a: [-20, 6 - 20 * m], b: [20, 6 + 20 * m], color: 'b' }, { m: 'dot', at: [0, 6], color: 'b' }, ...roots(m).map((x): Mark => ({ m: 'dot', at: [x, m * x + 6], color: 'c' }))],
  },
  read: {
    read1: ({ m }) => { const q = roots(m); return [q.length ? r`נפגשים ב: $${q.map((x) => `x=${Math.round(x * 10) / 10}`).join(r`,\ `)}$` : 'אין נקודות משותפות']; },
  },
  predicate: {
    predicate1: ({ m }) => Math.abs(m) === 2,
    predicate2: ({ m }) => Math.abs(m) < 2,
    predicate3: ({ m }) => Math.abs(m) === 2.5,
  },
} satisfies GuideBehaviors;
