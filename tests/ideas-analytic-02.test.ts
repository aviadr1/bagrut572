import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/analytic/02-parabola.story';

const len = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);
describe('the story of the folded sheet', () => {
  it('every crease keeps D and F at equal distances, and touches the curve once', () => {
    for (const d of s.ALL_FOLDS) for (const y of [-3, 0.5, 4]) {
      const q = { x: s.creaseX(d, y), y }; if (d) expect(len(q, s.F)).toBeCloseTo(len(q, { x: -1, y: d }), 9);
      expect(s.curve(y).x - q.x).toBeCloseTo((y - d) ** 2 / 4, 9);
    }
    expect(s.ALL_FOLDS.length).toBe(21); expect(s.creaseX(4, 2)).toBe(0);
  });
  it('the edge is closer everywhere on the crease except at height 4', () => {
    expect(s.CREASE_ROWS.map((y) => [s.creaseAt(y).toF, s.creaseAt(y).toEdge].map((v) => Number(v.toFixed(2))))).toEqual([[2.24, 1], [3.16, 3], [5, 5], [7.07, 7]]);
    for (let y = 1.8; y < 5.2; y += 0.1) if (Math.abs(y - 4) > 0.01) expect(s.creaseAt(y).toF).toBeGreaterThan(s.creaseAt(y).toEdge);
  });
  it('all rays travel 7, and the mirror law holds', () => {
    for (const y of s.RAYS) { expect(s.before(y) + s.after(y)).toBeCloseTo(s.TOTAL, 9); expect(len(s.rayAt(y, s.TOTAL).at(-1)!, s.F)).toBeCloseTo(0, 9);
      const M = s.curve(y); const n = Math.hypot(1, -y / 2); const N = { x: 1 / n, y: -y / 2 / n }; const k = -2 * N.x; const out = { x: -1 - k * N.x, y: -k * N.y }; const f = s.after(y); expect(out.x).toBeCloseTo((1 - M.x) / f, 9); expect(out.y).toBeCloseTo(-y / f, 9); }
    expect(s.before(1) - s.before(4)).toBe(3.75);
  });
  it('dish and self-check', () => { expect(40 ** 2 / (4 * 10)).toBe(40); expect(6 ** 2).toBe(4 * 9); expect(Math.hypot(9 - 1, 6)).toBe(10); const line = (x: number) => 3 + x / 3; expect(line(9)).toBe(6); for (const x of [0, 4, 20]) expect(line(x) ** 2).toBeGreaterThan(4 * x); });
  it('replies', () => checkReplies({
    fold: (['', 'closed', 'open', 'lines'] as const).flatMap((g) => [s.foldReply(g, 1), s.foldReply(g, 21)]),
    near: (['', 'focus', 'edge', 'same'] as const).flatMap((g) => [s.nearReply(g, [4]), s.nearReply(g, [2, 3, 4, 5])]),
    ray: (['', 'inner', 'outer', 'both'] as const).flatMap((g) => [s.rayReply(g, false), s.rayReply(g, true)]),
  }));
});
