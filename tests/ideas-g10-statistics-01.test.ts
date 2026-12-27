import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-statistics/01-data.story';

describe('who is missing from the table', () => {
  it('both samples settle, each on its own number', () => {
    expect(Math.abs(s.LOTTERY.at(-1)! - 62.5)).toBeLessThan(1.5); expect(Math.abs(s.PHONES.at(-1)! - 42.92)).toBeLessThan(1.5);
    expect(s.PHONES.at(-1)).toBeLessThan(50); expect(Math.abs(s.LOTTERY[0]! - 62.5)).toBeGreaterThan(Math.abs(s.LOTTERY.at(-1)! - 62.5));
    expect(100 - 57.08).toBeCloseTo(s.LIST);
  });
  it('the two sizes of stones add up, and the order turns', () => {
    for (const t of ['a', 'b'] as const) for (const i of [0, 1] as const) expect(s.STONES.small[t][i] + s.STONES.large[t][i]).toBe(s.STONES.all[t][i]);
    const r = (v: s.View) => [s.rate(s.STONES[v].a), s.rate(s.STONES[v].b)].map(Math.round);
    expect([r('small'), r('large'), r('all')]).toEqual([[93, 87], [73, 69], [78, 83]]);
    expect((100 * 34) / 80).toBe(42.5);
  });
  it('replies', () => checkReplies({
    poll: (['', 'exact', 'near', 'wrong'] as const).flatMap((g) => [s.pollReply(g, false), s.pollReply(g, true)]),
    stones: (['', 'a', 'b', 'same'] as const).flatMap((g) => [s.stoneReply(g, false), s.stoneReply(g, true)]),
  }));
});
