import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-statistics/topic.story';

describe('the dogs in the park', () => {
  it('counts who is above the mean', () => {
    for (const k of s.STOPS) { const v = Array.from({ length: s.DOGS }, (_, i) => (i < k ? 3 : 4)), m = v.reduce((a, b) => a + b, 0) / v.length; expect(s.legs(k)).toBeCloseTo(m, 12); expect(s.above(k)).toBe(v.filter((q) => q > m).length); }
    expect(s.legs(1)).toBe(3.95); expect(s.above(1)).toBe(19);
  });
  it('replies', () => checkReplies({ dogs: (['', 'half', 'all', 'one'] as const).flatMap((g) => [s.dogReply(g, false), s.dogReply(g, true)]) }));
});
