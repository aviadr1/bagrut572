import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { abs, apollonius, dist, fmt, p, toP } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex/07-loci.story';

describe('loci page', () => {
  it('circles of the ratio', () => {
    for (const k of [3, 2, 1.5, 1.1]) { const a = apollonius(p(0, 0), s.QUIET, k)!; const g = s.ringOf(k); expect(g.c).toBeCloseTo(a.c.x, 9); expect(g.r).toBeCloseTo(a.r, 9); expect(g.c - g.r).toBeCloseTo(s.nearSide(k), 9); for (const d of [0, 50, 200]) { const q = toP({ r: g.r, deg: d }); expect(s.ratioAt(p(q.x + g.c, q.y))).toBeCloseTo(k, 9); } }
    expect(s.ringOf(2)).toEqual({ c: 4, r: 2 }); expect(fmt(s.ringOf(1.5).r)).toBe('3.6'); expect(fmt(s.ringOf(1.1).r)).toBe('15.71'); expect(s.nearSide(1)).toBe(1.5); for (const x of [2, 6]) expect(s.ratioAt(p(x, 0))).toBe(2);
  });
  it('a point near the circle lands on it', () => { expect(s.onRing(s.settleOn(p(4.1, 1.95)))).toBe(true); expect(s.settleOn(p(1, 1.5))).toEqual(p(1, 1.5)); });
  it('nearest and farthest', () => { const d = Array.from({ length: 360 }, (_, k) => abs(s.ride(k))); expect(Math.min(...d)).toBeCloseTo(3, 4); expect(Math.min(...d)).toBeLessThan(3.0005); expect(Math.max(...d)).toBeCloseTo(7, 4); expect(dist(s.ride(10), s.CENTRE)).toBeCloseTo(2); });
  it('the self check', () => { for (const d of [0, 45, 180, 290]) { const q = toP({ r: 4, deg: d }); const z = p(q.x - 2, q.y); expect(dist(z, p(6, 0))).toBeCloseTo(2 * abs(z), 9); } });
  it('replies', () => checkReplies({
    line: (['', 'quiet', 'loud', 'closed'] as const).flatMap((g) => [s.lineReply(g, 0, false), s.lineReply(g, 3, false), s.lineReply(g, 5, false)]),
    grow: (['', 'shrink', 'same', 'grow'] as const).flatMap((g) => [s.growReply(g, false), s.growReply(g, true)]),
    near: (['', 'radius', 'three', 'centre'] as const).flatMap((g) => [s.nearReply(g, 4.2), s.nearReply(g, 3)]),
  }));
});
