import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { conj, mul, p } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex/01-algebraic-form.story';

describe('algebraic form page', () => {
  it('every product has exactly two ways', () => {
    expect(s.PRODUCTS.map((q) => [q.n, s.ways(q.n)])).toEqual([[65, [[1, 8], [4, 7]]], [85, [[2, 9], [6, 7]]], [130, [[3, 11], [7, 9]]], [170, [[1, 13], [7, 11]]]]);
    expect([5, 10, 13, 17, 29].map((n) => s.ways(n))).toEqual([[[1, 2]], [[1, 3]], [[2, 3]], [[1, 4]], [[2, 5]]]);
  });
  it('tiles add up to the product', () => {
    for (const w of Object.values(s.W)) { const t = s.tiles(w); expect(p(t.reduce((a, b) => a + b.re, 0), t.reduce((a, b) => a + b.im, 0))).toEqual(mul(s.Z, w)); }
    expect(s.timesZ(s.W.plus)).toEqual(p(4, 7)); expect(s.timesZ(s.W.minus)).toEqual(p(8, -1));
  });
  it('real products are the real multiples of the conjugate', () => {
    const hits = []; for (let x = -4; x <= 4; x++) for (let y = -2; y <= 2; y++) if (s.isHit(p(x, y))) hits.push([x, y]);
    expect(hits).toEqual([[-4, 2], [-2, 1], [2, -1], [4, -2]]); expect(s.timesZ(conj(s.Z)).x).toBe(5); expect(s.timesZ(s.Z)).toEqual(p(3, 4)); expect(s.timesZ(p(0, 1))).toEqual(p(-1, 2));
  });
  it('the self check', () => { expect(s.ways(145)).toEqual([[1, 12], [8, 9]]); expect(mul(p(2, 1), p(5, 2))).toEqual(p(8, 9)); expect(mul(p(2, 1), p(5, -2))).toEqual(p(12, 1)); });
  it('replies', () => checkReplies({
    always: (['', 'never', 'some', 'always'] as const).flatMap((g) => [s.alwaysReply(g, false), s.alwaysReply(g, true)]),
    tile: (['', 'plus', 'i', 'minus'] as const).flatMap((g) => [s.tileReply(g, false), s.tileReply(g, true)]),
    real: (['', 'same', 'conj', 'i'] as const).flatMap((g) => [s.realReply(g, false), s.realReply(g, true)]),
  }));
});
