import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/growth/topic.story';
import { checkReplies } from './ideas-story';

describe('growth/topic', () => {
  it('numbers in the text', () => {
    expect(Math.round(s.grams(48) / s.EARTH / 100) * 100).toBe(3700); expect(s.grams(16)).toBeLessThan(1000); expect(s.grams(17)).toBeGreaterThan(1000); expect(s.grams(20)).toBeGreaterThan(1e6); expect(s.grams(19)).toBeLessThan(1e6);
    expect(s.weight(48)).toContain('כדור הארץ'); expect(s.HOURS.every((h) => (s.weight(h).split('$').length % 2) === 1)).toBe(true);
  });
  it('replies', () => checkReplies({ germ: allReplies(['kilo', 'ton', 'earth'], s.germReply) }));
});
