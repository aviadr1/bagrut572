import { describe, expect, it } from 'vitest';
import { v3 } from '../src/lib/plot/math';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/vectors/topic.story';

describe('the opener of vectors', () => {
  it('3 km and 4 km: the law of cosines agrees with adding the arrows', () => {
    for (const t of [0, 35, 60, 90, 120, 180]) { const r = (t * Math.PI) / 180; expect(s.away(t)).toBeCloseTo(Math.hypot(3 + 4 * Math.cos(r), 4 * Math.sin(r)), 9); }
    expect([0, 90, 180].map(s.away)).toEqual([7, 5, 1]);
  });
  it('the rods cross in the first drawing, not from the side, and are 2 apart in space', () => {
    expect(s.crossOnPaper(-35, 60)).toBe(true); expect(s.crossOnPaper(-35, 0)).toBe(false); expect(s.crossOnPaper(-35, 90)).toBe(true);
    const [[a, b], [c, d]] = s.RODS as [[never, never], [never, never]]; const n = v3.cross(v3.sub(b, a), v3.sub(d, c)); expect(Math.abs(v3.dot(v3.sub(c, a), n)) / v3.len(n)).toBeCloseTo(2, 9);
  });
  it('self-check: lengths 6 and 10', () => { const len = Array.from({ length: 181 }, (_, t) => Math.hypot(10 + 6 * Math.cos((t * Math.PI) / 180), 6 * Math.sin((t * Math.PI) / 180))); expect(Math.min(...len)).toBeCloseTo(4, 9); expect(Math.max(...len)).toBeCloseTo(16, 9); });
  it('replies', () => checkReplies({
    walk: (['', 'seven', 'five', 'range'] as const).flatMap((g) => [s.walkReply(g, false), s.walkReply(g, true)]),
    rods: (['', 'yes', 'no', 'unknown'] as const).flatMap((g) => [s.rodReply(g, false), s.rodReply(g, true)]),
  }));
});
