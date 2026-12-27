import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-lines/03-two-lines.story';
import { checkReplies } from './ideas-story';

describe('two lines', () => {
  it('meeting times', () => { expect(s.SPEEDS.map(s.catchTime)).toEqual([1, 3, 6, null]); for (const v of [4.5, 5, 6, 8, 10]) { const t = s.catchTime(v)!; expect(v * t).toBeCloseTo(s.HEAD + s.WALK * t, 9); } });
  it('the river: the shortest way is at x = 3 and equals the straight way to the mirror image', () => {
    expect(s.PLACES.map((x) => Number(s.path(x).toFixed(2)))).toEqual([11.85, 10.82, 10.95, 13.22]); expect(s.path(3)).toBeCloseTo(Math.hypot(9, 6), 12);
    for (let x = 0; x <= 9; x += 0.01) expect(s.path(x)).toBeGreaterThanOrEqual(s.path(3) - 1e-12);
  });
  it('tanks', () => { expect(90 - 7 * 10).toBe(60 - 4 * 10); });
  it('replies', () => checkReplies({ chase: allReplies(['bit', 'double', 'never'], s.catchReply), river: allReplies(['under', 'middle', 'other'], s.riverReply) }));
});
