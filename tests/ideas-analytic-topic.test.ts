import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/analytic/topic.story';

describe('the story of the four curves', () => {
  it('the kind of the spot changes at 0 and exactly at 65 degrees', () => { expect([0, 1, 64, 65, 66, 80].map((t) => s.kindOf(s.spotE(t)))).toEqual(['circle', 'ellipse', 'ellipse', 'parabola', 'hyperbola', 'hyperbola']); });
  it('the spot really is the conic with that eccentricity', () => {
    // measured from its lowest point, a conic with eccentricity e satisfies x^2 + (1-e^2) h^2 = const * h
    for (const t of [0, 30, 65, 75]) { const e = s.spotE(t); const low = s.hit(t, Math.PI)!; let c: number | undefined;
      for (const f of [2.2, 2.6, 2.9, 3.5]) { const q = s.hit(t, f)!; const h = q.y - low.y; const k = (q.x ** 2 + (1 - e * e) * h * h) / h; c ??= k; expect(k).toBeCloseTo(c, 6); } }
    expect(s.hit(65, 0)).toBeNull(); expect(s.hit(64, 0)).not.toBeNull(); expect(s.hit(30, 0)!.y).toBeCloseTo(Math.tan((55 * Math.PI) / 180), 9);
  });
  it('farthest distances', () => {
    expect(s.SPEEDS.map(s.farText)).toEqual(['$1$', '$2.57$', '$5.45$', '$49$', 'לא חוזר']); expect(s.kindOf(s.orbitE(Math.SQRT2))).toBe('parabola'); expect(s.farthest(Math.SQRT2)).toBeNull();
    // energy and angular momentum (GM=1, start at distance 1) agree with the closed formula
    for (const v of [1.2, 1.3, 1.4]) { const r = s.farthest(v)!; const u = v / r; expect(u * u / 2 - 1 / r).toBeCloseTo(v * v / 2 - 1, 9); expect(s.orbitR(v, Math.PI)).toBeCloseTo(r, 9); expect(s.orbitR(v, 0)).toBeCloseTo(1, 9); }
  });
  it('replies', () => checkReplies({
    spot: (['', 'two', 'three', 'four'] as const).flatMap((g) => [s.spotReply(g, ['circle']), s.spotReply(g, ['circle', 'ellipse', 'hyperbola']), s.spotReply(g, ['circle', 'ellipse', 'parabola', 'hyperbola'])]),
    speed: (['', 'half', 'double', 'ten'] as const).flatMap((g) => [s.speedReply(g, [1]), s.speedReply(g, s.SPEEDS)]),
  }));
});
