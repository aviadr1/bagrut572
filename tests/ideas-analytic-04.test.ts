import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/analytic/04-hyperbola.story';

describe('the story of the two microphones', () => {
  it('every place on the branch keeps the difference', () => { expect(340 * 0.1).toBe(s.DIFF); for (const d of [0, 34, 80, 98]) for (const y of [-75, 0, 45]) { const q = s.placeAt(y, d); expect(s.toA(q) - s.toB(q)).toBeCloseTo(d, 8); } });
  it('far away the direction settles', () => {
    for (const r of s.FAR) { const q = s.farPlace(r); expect(Math.hypot(q.x, q.y)).toBeCloseTo(r, 6); expect(s.toA(q) - s.toB(q)).toBeCloseTo(34, 6); }
    expect(s.FAR.map((r) => s.bearing(r).toFixed(2))).toEqual(['62.18', '67.93', '70.03', '70.12']); expect(s.LIMIT.toFixed(1)).toBe('70.1');
    expect((Math.atan(s.halfB(34)! / 17) * 180) / Math.PI).toBeCloseTo(s.LIMIT, 9); expect(s.halfB(34)).toBeCloseTo(47.02, 2); expect((Math.atan(47 / 17) * 180) / Math.PI).toBeCloseTo(70.1, 1);
  });
  it('no place has a difference above 100', () => { expect(s.halfB(100)).toBe(0); expect(s.halfB(120)).toBeNull(); for (let x = -300; x <= 300; x += 7) for (let y = -300; y <= 300; y += 7) expect(Math.abs(s.toA({ x, y }) - s.toB({ x, y }))).toBeLessThanOrEqual(100 + 1e-9); expect(s.DIFFS.map(s.kindOf)).toEqual(['ישר', 'ענף', 'ענף', 'קרן על הציר', 'אין מקום כזה']); });
  it('ears and self-check', () => { expect((0.2 / 340) * 1000).toBeCloseTo(0.6, 1); expect(2 * Math.hypot(6, 8)).toBe(20); expect(8 / 6).toBeCloseTo(4 / 3, 12); });
  it('replies', () => checkReplies({
    clap: (['', 'one', 'two', 'many'] as const).flatMap((g) => [s.clapReply(g, 0), s.clapReply(g, 4)]),
    far: (['', 'up', 'stop', 'back'] as const).flatMap((g) => [s.farReply(g, [0]), s.farReply(g, [0, 1, 2, 3])]),
    max: (['', 'narrow', 'wide', 'nothing'] as const).flatMap((g) => [s.maxReply(g, [34]), s.maxReply(g, [34, 80, 100, 120])]),
  }));
});
