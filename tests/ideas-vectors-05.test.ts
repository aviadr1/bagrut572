import { describe, expect, it } from 'vitest';
import { v3 } from '../src/lib/plot/math';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/vectors/05-distances.story';

describe('distances', () => {
  it('the rod between the routes', () => { expect(s.rod(4, -3)).toBeCloseTo(583, 0); expect(s.rod(0, 0)).toBe(300); for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) expect(s.rod(a, b)).toBeGreaterThanOrEqual(300); });
  it('diagonal and edge of a cube', () => {
    const u = v3.sub(...(s.DIAGONAL.slice().reverse() as [never, never])); const v = v3.sub(...(s.EDGE.slice().reverse() as [never, never])); const c = v3.sub(...(s.BETWEEN.slice().reverse() as [never, never]));
    expect(v3.dot(u, c)).toBeCloseTo(0, 12); expect(v3.dot(v, c)).toBeCloseTo(0, 12); expect(v3.len(c)).toBeCloseTo(Math.SQRT1_2, 12); const n = v3.cross(u, v); expect(Math.abs(v3.dot([1, 0, 0], n)) / v3.len(n)).toBeCloseTo(Math.SQRT1_2, 12);
    expect(s.apparent(s.BETWEEN, -20, 90)).toBeCloseTo(0.71, 2); expect(s.apparent(s.EDGE, -20, 90)).toBeCloseTo(0, 6); expect(s.apparent(s.EDGE, 33, 60)).toBeCloseTo(0.5, 6);
  });
  it('the aircraft', () => {
    expect([12, 14, 16].map((k) => Number(s.planes(k).d.toFixed(1)))).toEqual([10, 7.1, 10]); expect(s.planes(14).d).toBeCloseTo(Math.sqrt(50), 9); expect(s.planes(12).a.x).toBeCloseTo(0, 9); expect(s.planes(16).b.y).toBeCloseTo(0, 9);
    for (let k = 0; k <= 20; k++) expect(s.planes(k).d).toBeGreaterThanOrEqual(Math.sqrt(50) - 1e-9); expect([12, 14, 16].map(s.clock)).toEqual(['2{:}00', '2{:}20', '2{:}40']);
    expect(5 * 1.852).toBeCloseTo(9.3, 1); expect(1000 * 0.3048).toBeCloseTo(304.8, 6);
  });
  it('self-check', () => { const w = v3.sub([1, 2, 3], [2, 0, 0]); expect(v3.dot(w, [2, 1, 2]) / 3).toBe(2); expect(v3.len(w)).toBeCloseTo(3.74, 2); });
  it('replies', () => checkReplies({
    gap: (['', 'zero', 'three', 'depends'] as const).flatMap((g) => [s.gapReply(g, false), s.gapReply(g, true)]),
    cube: (['', 'one', 'half', 'root'] as const).flatMap((g) => [s.cubeReply(g, false), s.cubeReply(g, true)]),
    flight: (['', 'a', 'b', 'between'] as const).flatMap((g) => [s.flightReply(g, false), s.flightReply(g, true)]),
  }));
});
