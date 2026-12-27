import { describe, expect, it } from 'vitest';
import { add, dist, p, scale } from '../src/lib/plot/math';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/vectors/01-geometric-vectors.story';

describe('crossing the river', () => {
  it('times and landings quoted in the text', () => {
    expect(s.crossing(0)).toEqual({ time: 100, land: 50 }); expect(s.crossing(30).time).toBeCloseTo(115.5, 1); expect(s.crossing(30).land).toBeCloseTo(0, 9); expect(s.crossing(-30).time).toBeCloseTo(115.5, 1);
    for (let a = -30; a <= 40; a += 5) expect(s.crossing(a).time).toBeGreaterThanOrEqual(100);
  });
  it('only alpha 1.5 puts the dashed line through P', () => {
    expect(s.miss(1.5)).toBeCloseTo(0, 12); for (let a = -1; a <= 3; a += 0.5) if (a !== 1.5) expect(s.miss(a)).toBeGreaterThan(0.9);
    let hits = 0; for (let a = -1; a <= 3; a += 0.5) for (let b = -1; b <= 3; b += 0.5) if (dist(s.arrive(a, b), s.TARGET) < 1e-9) hits++; expect(hits).toBe(1);
  });
  it('the balance point divides every median 2:1', () => {
    for (const [a, b, c] of [[p(1, 5), p(0, 0), p(6, 0.5)], [p(-3, 2), p(4, 4), p(0, -7)]] as const) for (const [x, y, z] of [[a, b, c], [b, c, a], [c, a, b]] as const) { const { top, bottom } = s.medianParts(x, y, z); expect(top / bottom).toBeCloseTo(2, 9); }
  });
  it('self-check: P a quarter of the way', () => { const a = p(2, 1); const b = p(6, 9); const q = add(scale(a, 0.75), scale(b, 0.25)); expect(dist(q, b) / dist(a, q)).toBeCloseTo(3, 9); });
  it('replies', () => checkReplies({
    river: (['', 'straight', 'against', 'with'] as const).flatMap((g) => [s.riverReply(g, false), s.riverReply(g, true)]),
    ways: (['', 'one', 'few', 'many'] as const).flatMap((g) => [s.waysReply(g, false), s.waysReply(g, true)]),
    balance: (['', 'middle', 'side', 'depends'] as const).flatMap((g) => [s.balanceReply(g, false), s.balanceReply(g, true)]),
  }));
});
