import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-lines/01-points.story';
import { checkReplies } from './ideas-story';

describe('the taxi and the bird', () => {
  it('ratios of the table, and no ratio above the root of 2', () => {
    expect(s.STOPS.map((q) => Number(s.ratio(q.x, q.y).toFixed(2)))).toEqual([1, 1.18, 1.4, 1.41]); expect(s.bird(5, 5)).toBeCloseTo(7.07, 2);
    for (let x = 1; x < 9; x++) for (let y = 0; y < 7; y++) expect(s.ratio(x, y)).toBeLessThanOrEqual(Math.SQRT2 + 1e-12);
  });
  it('opposite sides of the inner shape are the same step, half of AC', () => {
    for (let n = 0; n < 200; n++) {
      const v = n ? Array.from({ length: 4 }, (_, i) => ({ x: ((n * 7 + i * 5) % 13) - 6, y: ((n * 11 + i * 3) % 11) - 5 })) : s.START; const m = s.middles(v);
      expect(m[1]!.x - m[0]!.x).toBe(m[2]!.x - m[3]!.x); expect(m[1]!.y - m[0]!.y).toBe(m[2]!.y - m[3]!.y); expect(m[1]!.x - m[0]!.x).toBe((v[2]!.x - v[0]!.x) / 2);
    }
    const m = s.middles(s.START); expect(s.way(m[0]!, m[1]!)).toBe('$5$ ימינה ו $2$ למעלה');
  });
  it('replies', () => checkReplies({ taxi: allReplies(['small', 'two', 'none'], s.taxiReply), middle: allReplies(['any', 'para', 'rect'], s.middleReply) }));
});
