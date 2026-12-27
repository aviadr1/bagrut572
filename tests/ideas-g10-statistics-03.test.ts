import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-statistics/03-center.story';

describe('two kinds of middle', () => {
  it('the median makes the shortest walk', () => {
    expect([s.middle(s.HOUSES), s.mean(s.HOUSES)]).toEqual([2, 4]); expect(s.PLACES.map((x) => s.walk(s.HOUSES, x))).toEqual([16, 18, 22]);
    const all = Array.from({ length: 121 }, (_, i) => i / 10); expect(all.filter((x) => s.walk(s.HOUSES, x) <= 16)).toEqual([2]);
    expect([s.middle([3, 4, 8, 9, 11]), s.walk([3, 4, 8, 9, 11], 8), s.mean([3, 4, 8, 9, 11]), s.mean([3, 4, 8, 9, 21])]).toEqual([8, 13, 7, 9]);
    const four = [0, 2, 6, 10]; expect(s.walk(four, 2)).toBe(s.walk(four, 6)); expect(s.walk(four, 4)).toBe(14); expect(s.walk(four, 1)).toBeGreaterThan(14);
  });
  it('a far house moves only the mean', () => { expect(s.FAR.map((x) => s.mean(s.moved(x)))).toEqual([4, 6, 8, 10]); expect(s.FAR.map((x) => s.middle(s.moved(x)))).toEqual([2, 2, 2, 2]); });
  it('replies', () => checkReplies({
    stop: (['', 'median', 'mean', 'half'] as const).flatMap((g) => [s.stopReply(g, false), s.stopReply(g, true)]),
    far: (['', 'both', 'mean', 'none'] as const).flatMap((g) => [s.farReply(g, false), s.farReply(g, true)]),
  }));
});
