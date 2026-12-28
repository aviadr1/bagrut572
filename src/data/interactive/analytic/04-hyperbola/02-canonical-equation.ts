import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
const r = String.raw;
const hyp = (a: number, b: number, h: number, color: 'a' | 'muted' = 'a'): Mark[] => [1, -1].map((s): Mark => ({ m: 'poly', color, pts: Array.from({ length: 81 }, (_, i): XY => { const y = -h + (h * i) / 40; return [s * a * Math.sqrt(1 + (y * y) / (b * b)), y]; }) }));
const meet = (k: number) => { const q = 1 / 25 - (k * k) / 16; return q > 1e-9 ? 1 / Math.sqrt(q) : 0; };

export default {
  draw: {
    draw1: ({ k }) => { const x = meet(k); return [...hyp(5, 4, 19), { m: 'seg', a: [-25, -25 * k], b: [25, 25 * k], color: 'b' }, ...(x ? [[x, k * x], [-x, -k * x]] as XY[] : []).map((at): Mark => ({ m: 'dot', at, color: 'c' }))]; },
  },
  read: {
    read1: ({ k }) => { const x = meet(k); return [x ? r`נפגשים ב־$x\approx\pm${Math.round(x * 10) / 10}$` : 'אין נקודות משותפות']; },
  },
  predicate: {
    predicate1: ({ k }) => Math.abs(k - 0.8) < 0.01,
  },
} satisfies GuideBehaviors;
