import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-functions/05-absolute-value.story';

describe('meeting spot and cushion shot', () => {
  const best = (homes: number[]) => { const sum = (x: number) => homes.reduce((t, h) => t + Math.abs(x - h), 0); const v = Array.from({ length: 121 }, (_, i) => i / 10); const low = Math.min(...v.map(sum)); return v.filter((x) => Math.abs(sum(x) - low) < 1e-9); };
  it('the middle friend is the best spot, however far the third one is', () => {
    for (let far = 3; far <= 12; far++) expect(best([1, 2, far])).toEqual([2]);
    expect([4, 2, 5].map((x) => s.walk(x, 9))).toEqual([10, 8, 11]); expect(s.mean(9)).toBe(4);
    expect([Math.min(...best([1, 2, 6, 9])), Math.max(...best([1, 2, 6, 9]))]).toEqual([2, 6]);
    expect([s.walk(1.9, 9) - s.walk(1.8, 9), s.walk(2.2, 9) - s.walk(2.1, 9)].map((d) => Math.round(d * 10))).toEqual([-1, 1]);
  });
  it('only a hit at 6 reaches the target', () => {
    for (let a = 2; a <= 8; a += 0.5) expect(Math.abs(s.path(a)(8) - 1) < 1e-9).toBe(a === 6); expect(s.straight(6)(8)).toBeCloseTo(-1, 12);
    const f = (x: number) => 2 - (2 / 3) * x; expect(f(3)).toBeCloseTo(0, 12); expect(f(9)).toBeCloseTo(-4, 12);
  });
  it('replies', () => checkReplies({ meet: allReplies(s.MEET_GUESSES, s.meetReply), aim: allReplies(s.AIM_GUESSES, s.aimReply) }));
});
