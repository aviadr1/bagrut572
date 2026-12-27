import { describe, expect, it } from 'vitest';
import CrookedQuad from '../src/components/ideas/g10-geometry/CrookedQuad';
import SquareInside from '../src/components/ideas/g10-geometry/SquareInside';
import { allReplies } from '../src/components/ideas/answer';
import { checkMarkup, checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-geometry/02-midsegment.story';

const v = (a: { x: number; y: number }, b: { x: number; y: number }) => ({ x: b.x - a.x, y: b.y - a.y });
describe('order inside a crooked quadrilateral', () => {
  it('the midpoints make a parallelogram with half the area', () => { for (const q of [s.START, s.fromDiagonals(7, 5, 70)]) { const [K, L, M, N] = s.middles(q); expect(v(K, L).x).toBeCloseTo(v(N, M).x, 9); expect(v(K, L).y).toBeCloseTo(v(N, M).y, 9); expect(s.areaOf([K, L, M, N]) / s.areaOf(q)).toBeCloseTo(0.5, 9); } });
  it('the diagonals decide the inner shape', () => { for (const a of [4, 6, 8]) for (const b of [4, 5, 8]) for (const t of [50, 90, 120]) {
    const q = s.fromDiagonals(a, b, t), [K, L, M] = s.middles(q); expect(s.convex(q)).toBe(true); const x = v(K, L), y = v(L, M), lx = Math.hypot(x.x, x.y), ly = Math.hypot(y.x, y.y); expect([lx, ly]).toEqual([a / 2, b / 2].map((n) => expect.closeTo(n, 9)));
    const eq = Math.abs(lx - ly) < 1e-9, sq = Math.abs(x.x * y.x + x.y * y.y) < 1e-9; expect(s.inner(a, b, t)).toBe(eq ? (sq ? 'square' : 'rhombus') : sq ? 'rect' : 'par');
  } });
  it('self-check: diagonals 14 and 18', () => { const q = s.middles(s.fromDiagonals(14, 18, 90)); expect(s.areaOf(q)).toBeCloseTo(63, 9); });
  it('replies', () => checkReplies({ shape: allReplies(s.SHAPES, s.shapeReply), square: allReplies(s.SQUARES, s.squareReply) }));
  it('both drawings render', () => { checkMarkup(CrookedQuad as never); checkMarkup(SquareInside as never); });
});
