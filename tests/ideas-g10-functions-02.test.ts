import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-functions/02-linear-and-quadratic.story';

describe('the falling ball and the missing square', () => {
  it('adds the odd numbers', () => { expect(s.TICKS.map(s.added)).toEqual([1, 3, 5, 7, 9]); expect(s.TICKS.map(s.fallen)).toEqual([1, 4, 9, 16, 25]); });
  it('every rectangle has perimeter 20 and misses d squared, on both sides alike', () => {
    for (let d = -4; d <= 4; d += 0.5) { expect(2 * (5 + d + 5 - d)).toBe(20); expect(25 - s.area(d)).toBe(d * d); expect(s.area(d)).toBe(s.area(-d)); const x = 5 + d; expect(s.area(d)).toBe(x * (s.HALF - x)); }
    expect(s.area(1)).toBe(24);
  });
  it('self-check', () => { expect(7 * 7 - 3 ** 2).toBe(10 * 4); expect(10 + 4).toBe(14); expect(49 - 36).toBe(13); });
  it('replies', () => checkReplies({ step: allReplies(s.STEP_GUESSES, s.stepReply), area: allReplies(s.AREA_GUESSES, s.areaReply) }));
});
