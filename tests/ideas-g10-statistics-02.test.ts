import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-statistics/02-graphs.story';

describe('the eye believes first', () => {
  it('272 waits with a mean of 71, between two hills', () => {
    expect(s.WAITS.length).toBe(61); expect(s.TOTAL).toBe(272); expect(s.MEAN).toBeCloseTo(70.897, 3);
    for (const w of s.WIDTHS) expect(s.groups(w).reduce((a, b) => a + b)).toBe(272);
    expect(s.groups(10)).toEqual([21, 56, 26, 77, 80, 12]); expect(s.WIDTHS.map((w) => s.hills(s.groups(w)))).toEqual([1, 1, 1, 2, 2, 7]);
    expect([s.between(66, 76), s.between(75, 85), s.between(65, 70)]).toEqual([46, 117, 13]);
  });
  it('twice as wide and high is four times the area', () => { expect([1, 2, 3].map(s.area)).toEqual([1, 4, 9]); expect(s.area(1.5)).toBe(2.25); });
  it('replies', () => checkReplies({
    wait: (['', 'mean', 'two', 'any'] as const).flatMap((g) => [s.waitReply(g, [60]), s.waitReply(g, [60, 10])]),
    note: (['', 'two', 'three', 'four'] as const).flatMap((g) => [s.noteReply(g, false), s.noteReply(g, true)]),
  }));
});
