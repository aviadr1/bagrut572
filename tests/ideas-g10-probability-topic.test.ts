import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-probability/topic.story';

const G = ['zero', 'few', 'tens'] as const;
describe('ten thousand coins', () => {
  it('in every run the share ends near a half, and most runs end tens of heads away', () => {
    const gaps = Array.from({ length: s.RUNS }, (_, r) => s.at(r, 10000).gap);
    for (let r = 0; r < s.RUNS; r++) expect(Math.abs(s.at(r, 10000).share - 50)).toBeLessThan(2);
    expect(gaps.filter((g) => g >= 10 && g < 200).length).toBeGreaterThan(s.RUNS / 2);
    expect(new Set(gaps).size).toBeGreaterThan(s.RUNS / 2);
  });
  it('numbers of the text', () => { expect(5067 - 5000).toBe(67); expect(5067 / 100).toBeCloseTo(50.67); expect(s.big(10000)).toBe('10{,}000'); });
  it('replies', () => { for (let r = 0; r < s.RUNS; r++) checkReplies({ coin: (['', ...G] as const).flatMap((g) => [s.coinReply(g, false, r), s.coinReply(g, true, r)]) }); });
});
