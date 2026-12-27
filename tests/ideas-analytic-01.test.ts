import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/analytic/01-line-and-circle.story';

describe('the story of the horizon', () => {
  it('distances to the horizon', () => {
    expect(s.PLACES.map((x) => s.km(x.h))).toEqual(['4.7', '9.3', '18.6', '35.7']); expect(s.PLACES[1].h / s.PLACES[0].h).toBeCloseTo(4); expect(s.PLACES[2].h / s.PLACES[1].h).toBeCloseTo(4);
    for (const { h } of s.PLACES) { expect(s.horizon(h) ** 2 + s.EARTH ** 2).toBeCloseTo((s.EARTH + h / 1000) ** 2, 4); expect(s.horizon(h) ** 2 / h).toBeCloseTo(12.742, 3); }
  });
  it('only the perpendicular line stays at distance 5', () => { expect([90, 70, 50].map((d) => Number(s.lineDistance(d).toFixed(2)))).toEqual([5, 4.7, 3.83]); });
  it('two places fit two stations, one fits three', () => {
    expect([1, 2, 3].map((n) => [s.fits(s.QUAKE, n), s.fits(s.DECOY, n)])).toEqual([[true, true], [true, true], [true, false]]);
    for (const q of [s.QUAKE, s.DECOY]) { expect(11 * q.x + 2 * q.y).toBeCloseTo(100, 9); expect((q.x - 11) ** 2 + (q.y - 2) ** 2).toBeCloseTo(25, 9); }
    // walking round circle A, the points that also fit B come in exactly two separate groups
    const on = Array.from({ length: 36000 }, (_, t) => { const a = (t * Math.PI) / 18000; return s.fits({ x: 10 * Math.cos(a), y: 10 * Math.sin(a) }, 2); });
    expect(on.filter((v, i) => v && !on.at(i - 1)).length).toBe(2);
  });
  it('self-check: 3x+4y=25 touches the circle of radius 5', () => { for (const k of [25, -25]) expect(Math.abs(k) / Math.hypot(3, 4)).toBe(5); });
  it('replies', () => checkReplies({
    far: (['', 'near', 'mid', 'far'] as const).flatMap((g) => [s.farReply(g, []), s.farReply(g, [0]), s.farReply(g, [0, 1, 2, 3])]),
    turn: (['', 'one', 'two', 'none'] as const).flatMap((g) => [s.turnReply(g, false), s.turnReply(g, true)]),
    quake: (['', 'one', 'two', 'many'] as const).flatMap((g) => [s.quakeReply(g, [1]), s.quakeReply(g, [1, 2]), s.quakeReply(g, [1, 2, 3])]),
  }));
});
