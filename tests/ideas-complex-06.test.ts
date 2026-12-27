import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { abs, add, conj, mul, p, scale, toP, type P } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex/06-equations.story';

describe('equations page', () => {
  it('solutions of (x-2)^2+h', () => { for (let h = -4; h <= 9; h++) for (const z of s.solve(h)) { const d = add(z, p(-2, 0)); expect(abs(add(mul(d, d), p(h, 0)))).toBeCloseTo(0, 9); } expect(s.solve(9)).toEqual([p(2, 3), p(2, -3)]); expect(s.solve(-4)).toEqual([p(4, 0), p(0, 0)]); });
  it('winding changes only where the loop meets the origin, at the size of a solution', () => {
    for (const f of s.POLYS) for (let k = 4; k <= 36; k++) { const R = k / 20; if (s.touches(f, R)) { expect(Math.min(...s.loop(f, R).map(abs))).toBeLessThan(0.02); continue; } expect(s.winding(s.loop(f, R)), `${f.tex} ${R}`).toBe(f.id === 'one' ? (R > 1 ? 2 : 0) : R > 1.5 ? 2 : R > 0.5 ? 1 : 0); }
    for (const d of [60, -60]) expect(abs(s.value(s.POLYS[0], toP({ r: 1, deg: d })))).toBeCloseTo(0, 9); for (const x of [0.5, -1.5]) expect(abs(s.value(s.POLYS[1], p(x, 0)))).toBeCloseTo(0, 9);
  });
  it('only the conjugate gives a real sum and a real product', () => {
    const ok = []; for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) { const w = p(x, y); if (s.sumOf(w).y === 0 && s.prodOf(w).y === 0) ok.push(w); expect(s.isPair(w)).toBe(s.sumOf(w).y === 0 && s.prodOf(w).y === 0); }
    expect(ok).toEqual([conj(s.FIRST)]); expect(s.sumOf(ok[0]!)).toEqual(p(4, 0)); expect(s.prodOf(ok[0]!)).toEqual(p(13, 0)); expect(s.prodOf(p(-2, -3))).toEqual(p(5, -12));
  });
  it('the self check', () => { const f = (z: P) => { const q = mul(z, z); return [mul(q, z), scale(q, -5), scale(z, 17), p(-13, 0)].reduce(add); }; for (const z of [p(2, 3), p(2, -3), p(1, 0)]) expect(abs(f(z))).toBeCloseTo(0, 9); expect(f(p(-1, 0)).x).toBe(-36); });
  it('replies', () => checkReplies({
    lift: (['', 'gone', 'stuck', 'leave'] as const).flatMap((g) => [s.liftReply(g, false), s.liftReply(g, true)]),
    loop: (['', 'must', 'slip', 'depends'] as const).flatMap((g) => [s.loopReply(g, false), s.loopReply(g, true)]),
    pair: (['', 'any', 'mirror', 'minus'] as const).flatMap((g) => [s.pairReply(g, false), s.pairReply(g, true)]),
  }));
});
