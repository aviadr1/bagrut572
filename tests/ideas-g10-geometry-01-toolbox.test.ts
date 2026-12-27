import { describe, expect, it } from 'vitest';
import CrossedSticks from '../src/components/ideas/g10-geometry/CrossedSticks';
import RackedFrame from '../src/components/ideas/g10-geometry/RackedFrame';
import { allReplies } from '../src/components/ideas/answer';
import { checkMarkup, checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-geometry/01-toolbox.story';

const d = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);
describe('a rectangle without a protractor', () => {
  it('the bars keep their lengths and the squares of the diagonals their sum', () => { for (const t of [40, 60, 90, 133]) { const [A, B, C, D] = s.frame(t); expect([d(A, B), d(B, C), d(C, D), d(D, A)].map((v) => Math.round(v * 1e6) / 1e6)).toEqual([4, 3, 4, 3]); const [x, y] = s.diagonals(t); expect(x * x + y * y).toBeCloseTo(50, 9); } });
  it('equal diagonals only at a right angle', () => { expect(s.diagonals(90)).toEqual([5, 5].map((v) => expect.closeTo(v, 9))); for (const t of [60, 89, 91, 130]) expect(Math.max(...s.diagonals(t))).toBeGreaterThan(5); });
  it('the sticks stay equal, and the names of the shapes are right', () => { for (let u = 1; u <= 5; u += 0.5) for (let v = 1; v <= 5; v += 0.5) {
    const [A, B, C, D] = s.crossed(u, v); expect(d(A, C)).toBeCloseTo(6, 9); expect(d(B, D)).toBeCloseTo(6, 9);
    const par = (a: typeof A, b: typeof A, c: typeof A, e: typeof A) => Math.abs((b.x - a.x) * (e.y - c.y) - (b.y - a.y) * (e.x - c.x)) < 1e-9; const n = Number(par(A, B, D, C)) + Number(par(A, D, B, C));
    expect({ rect: 2, trap: 1, none: 0 }[s.kind(u, v)], `${u},${v}`).toBe(n); if (n === 2) expect((B.x - A.x) * (D.x - A.x) + (B.y - A.y) * (D.y - A.y)).toBeCloseTo(0, 9);
  } });
  it('self-check: 60 by 80', () => { expect(Math.hypot(60, 80)).toBe(100); expect(Math.sqrt(2 * (3600 + 6400) - 98 ** 2)).toBeGreaterThan(100); });
  it('replies', () => checkReplies({ frame: allReplies(s.FRAME, s.frameReply), sticks: allReplies(s.STICKS, s.stickReply) }));
  it('both drawings render', () => { checkMarkup(RackedFrame as never); checkMarkup(CrossedSticks as never); });
});
