import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { abs, mul, p, sub, toP, type P } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex-sequences/04-exam-strategy.story';

const pow = (z: P, n: number): P => Array.from({ length: n }).reduce<P>((a) => mul(a, z), p(1, 0));
describe('two sequences in one coat', () => {
  it('the list comes back after six, from any start', () => { expect(s.list(3, 8, 8)).toEqual([3, 8, 5, -3, -8, -5, 3, 8]); for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) { const t = s.list(a, b, 12); expect(t.slice(6)).toEqual(t.slice(0, 6)); expect(t.slice(0, 6).reduce((x, y) => x + y)).toBeCloseTo(0, 12); expect(Math.max(...t.map(Math.abs))).toBeLessThanOrEqual(18); } });
  it('cis 60 solves q² = q - 1', () => { for (const d of [60, -60]) { const q = toP({ r: 1, deg: d }); expect(abs(sub(mul(q, q), sub(q, p(1, 0))))).toBeLessThan(1e-12); expect(q.x).toBeCloseTo(0.5); expect(Math.abs(q.y)).toBeCloseTo(Math.sqrt(3) / 2); } });
  it('the shadow rule holds in every position', () => { for (let f = 0; f <= 180; f += 5) { const [a, b, c] = s.shadows(f); expect(b - a).toBeCloseTo(c, 9); } });
  it('exactly three ratios on the sliders hit -8', () => { const ok = []; for (let r = 10; r <= 22; r++) for (let d = 0; d < 360; d += 10) { const q = { r: r / 10, deg: d }; const good = abs(sub(pow(toP(q), 3), p(-8, 0))) < 1e-9; expect(s.hit(q)).toBe(good); if (good) ok.push(d); } expect(ok).toEqual(s.ANSWERS.map((a) => a.deg)); const z = toP({ r: 2, deg: 60 }); expect(z.x).toBeCloseTo(1); expect(z.y).toBeCloseTo(Math.sqrt(3)); });
  it('self-check', () => { const q = p(-Math.SQRT2, Math.SQRT2); expect(abs(sub(pow(q, 4), p(-16, 0)))).toBeLessThan(1e-9); expect(-48 / 3).toBe(-16); });
  it('replies', () => checkReplies({ list: s.listReply.all(), hex: s.hexReply.all(), count: s.countReply.all() }));
});
