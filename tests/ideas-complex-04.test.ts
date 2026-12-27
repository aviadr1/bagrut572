import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { abs, argDeg, fmt, mul, p, powPolar, sub, toP, toPolar } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex/04-de-moivre.story';

describe('de Moivre page', () => {
  it('the square stays a square', () => {
    for (const w of [p(1, 2), p(-1.5, 0.5), p(0, -2)]) { const q = s.SQUARE.map((v) => mul(v, w)); const [a, b] = [sub(q[1]!, q[0]!), sub(q[3]!, q[0]!)]; expect(abs(a)).toBeCloseTo(abs(b)); expect(a.x * b.x + a.y * b.y).toBeCloseTo(0); }
    expect(fmt(abs(p(1, 2)))).toBe('2.24'); expect(fmt(argDeg(p(1, 2))!, 1)).toBe('63.4');
  });
  it('first real power', () => { expect(Array.from({ length: 11 }, (_, n) => s.onAxis(n))).toEqual(['', '', '', '', '', 'neg', '', '', '', '', 'pos']); for (const r of s.RADII) { const z = toP({ r: r ** 5, deg: 180 }); expect(z.y).toBeCloseTo(0); expect(z.x).toBeLessThan(0); } });
  it('steps to the side end near -1', () => {
    expect([4, 10, 100].map((n) => [s.sideEnd(n).r.toFixed(2), s.sideEnd(n).deg.toFixed(1)])).toEqual([['2.61', '152.6'], ['1.60', '174.4'], ['1.05', '179.9']]);
    for (const n of s.COUNTS) { expect(s.sideEnd(n).r).toBeCloseTo((1 + (Math.PI / n) ** 2) ** (n / 2), 9); const w = s.sideWalk(n); const a = w[2]!, b = sub(w[3]!, a); expect(a.x * b.x + a.y * b.y).toBeCloseTo(0, 9); }
  });
  it('the self check', () => { const z = toPolar(p(Math.sqrt(3), 1)); expect(z.r).toBeCloseTo(2); expect(z.deg).toBeCloseTo(30); expect(toP(powPolar({ r: 2, deg: 30 }, 6)).x).toBeCloseTo(-64); expect(powPolar({ r: 2, deg: 30 }, 12)).toEqual({ r: 4096, deg: 0 }); });
  it('replies', () => checkReplies({
    square: (['', 'rect', 'skew', 'square'] as const).flatMap((g) => [s.squareReply(g, false), s.squareReply(g, true)]),
    first: (['', 'five', 'ten', 'depends'] as const).flatMap((g) => [s.firstReply(g, false), s.firstReply(g, true)]),
    side: (['', 'far', 'minus', 'back'] as const).flatMap((g) => [s.sideReply(g, false), s.sideReply(g, true)]),
  }));
});
