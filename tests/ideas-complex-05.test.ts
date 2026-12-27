import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { abs, fmt, nthRoots, powPolar, toP } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex/05-roots.story';

describe('roots page', () => {
  it('three turns that come back', () => { expect(Array.from({ length: 72 }, (_, k) => 5 * k).filter((d) => (3 * d) % 360 === 0)).toEqual([...s.THIRDS]); for (const z of nthRoots({ r: 8, deg: 0 }, 3)) { expect(z.r).toBeCloseTo(2); expect(powPolar(z, 3).r).toBeCloseTo(8); expect(Math.cos((3 * z.deg * Math.PI) / 180)).toBeCloseTo(1); } });
  it('the sum is 0, and without the root 1 it is -1', () => { for (let n = 3; n <= 9; n++) { expect(abs(s.total(n))).toBeCloseTo(0, 9); expect(s.total(n, 0).x).toBeCloseTo(-1, 9); expect(s.total(n, 0).y).toBeCloseTo(0, 9); } });
  it('neighbours and mistakes', () => {
    expect(s.SIZES.map((n) => fmt(s.apart(n)))).toEqual(['1.41', '0.77', '0.39']); for (const n of s.SIZES) expect(s.apart(n)).toBeCloseTo(2 * Math.sin(Math.PI / n), 9);
    const bad = (n: number, r: number) => s.received(n, r).filter((q) => q.wrong).length;
    for (const n of s.SIZES) expect(bad(n, s.apart(n) / 2 - 0.001)).toBe(0); expect([4, 8].map((n) => bad(n, 0.3))).toEqual([0, 0]); expect(bad(16, 0.3)).toBeGreaterThan(5);
  });
  it('the self check', () => { const z = toP({ r: 2, deg: 30 }); expect(z.x).toBeCloseTo(Math.sqrt(3)); expect(z.y).toBeCloseTo(1); expect(toP({ r: 2, deg: 90 }).y).toBeCloseTo(2); expect(2 * s.apart(6)).toBeCloseTo(2); expect(toP({ r: 2, deg: 60 }).x).toBeCloseTo(1); });
  it('replies', () => checkReplies({
    count: (['', 'one', 'three', 'many'] as const).flatMap((g) => [0, 1, 2, 3].map((n) => s.countReply(g, n))),
    sum: (['', 'zero', 'n', 'parity'] as const).flatMap((g) => [s.sumReply(g, false), s.sumReply(g, true)]),
    noise: (['', 'same', 'half', 'quarter'] as const).flatMap((g) => [s.noiseReply(g, false), s.noiseReply(g, true)]),
  }));
});
