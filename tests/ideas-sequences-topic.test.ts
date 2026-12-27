import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { quoted } from './ideas-sequences-tools';
import * as s from '../src/components/ideas/sequences/topic.story';

describe('opener of sequences', () => {
  it('two boxes: numbers of the text and of the replies', () => {
    quoted('sequences', [['350', s.fixed(5)], ['249', s.share(5)], ['600', s.fixed(10)], ['619', s.share(10)], ['850', s.fixed(15)], ['1541', s.share(15)]]);
    expect(Math.round(s.share(15) - s.fixed(15))).toBe(691);
    for (let n = 1; n < 10; n++) expect(s.share(n)).toBeLessThan(s.fixed(n)); for (let n = 10; n <= 15; n++) expect(s.share(n)).toBeGreaterThan(s.fixed(n));
  });
  it('bounces: one ratio, changing differences', () => {
    s.HEIGHTS.slice(1).forEach((h, i) => expect(h / s.HEIGHTS[i]!).toBeCloseTo(0.8, 12));
    expect([0, 1, 2].map((i) => Number((s.HEIGHTS[i]! - s.HEIGHTS[i + 1]!).toFixed(9)))).toEqual([20, 16, 12.8]); expect(51.2 - 20).toBeCloseTo(31.2); expect(51.2 - 12.8).toBeCloseTo(38.4); expect(Math.round(0.8 * 51.2)).toBe(41);
  });
  it('replies', () => checkReplies({ box: s.boxReply.all(), bounce: s.bounceReply.all() }));
});
