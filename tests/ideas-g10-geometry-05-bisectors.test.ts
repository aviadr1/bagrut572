import { describe, expect, it } from 'vitest';
import PumpBorder from '../src/components/ideas/g10-geometry/PumpBorder';
import ThreePumps from '../src/components/ideas/g10-geometry/ThreePumps';
import { allReplies } from '../src/components/ideas/answer';
import { dist, p } from '../src/lib/plot/math';
import { checkMarkup, checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-geometry/05-bisectors.story';

describe('who is nearest', () => {
  it('every street has one border stop, on the slider, and all are on one line', () => {
    for (const y of s.STREETS) { const hit = Array.from({ length: 21 }, (_, i) => 1 + i / 2).filter((x) => Math.abs(s.gap(p(x, y))) < 1e-9); expect(hit).toEqual([s.border(y)]); }
  });
  it('the meeting point is equally far from the three pumps, and leaves the triangle', () => {
    for (let h = 3.5; h <= 10; h += 0.5) { const o = s.meetAt(h); expect(dist(o, s.L)).toBeCloseTo(dist(o, s.R), 9); expect(dist(o, s.L)).toBeCloseTo(dist(o, s.top(h)), 9); expect(o.y > 1).toBe(h > 6); expect(o.y).toBeGreaterThan(-4.6); }
  });
  it('a cell holds exactly the places that are nearest to its pump', () => {
    const all = [s.L, s.R, s.top(8)], area = (q: { x: number; y: number }[]) => Math.abs(q.reduce((a, c, i) => { const d = q[(i + 1) % q.length]!; return a + c.x * d.y - d.x * c.y; }, 0)) / 2;
    const cells = all.map((me) => s.cell(me, all.filter((o) => o !== me), [-1, 13], [-4, 11])); expect(cells.reduce((a, c) => a + area(c), 0)).toBeCloseTo(14 * 15, 6);
    cells.forEach((c, i) => c.forEach((q) => all.forEach((o) => expect(dist(q, all[i]!)).toBeLessThanOrEqual(dist(q, o) + 1e-6))));
  });
  it('self-check', () => { for (const q of [p(0, 0), p(8, 0), p(4, 8)]) expect(dist(p(4, 3), q)).toBe(5); expect(dist(p(3, 4), p(0, 0))).toBe(5); expect(dist(p(3, 4), p(8, 0))).toBeCloseTo(Math.sqrt(41)); expect(dist(p(3, 4), p(4, 8))).toBeCloseTo(Math.sqrt(17)); });
  it('replies', () => checkReplies({ line: allReplies(s.LINES, s.lineReply), meet: allReplies(s.MEETS, s.meetReply) }));
  it('both drawings render', () => { checkMarkup(PumpBorder as never); checkMarkup(ThreePumps as never); });
});
