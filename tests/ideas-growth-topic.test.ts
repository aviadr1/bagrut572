import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/growth/topic.story';
import { checkReplies } from './ideas-story';

describe('growth/topic', () => {
  it('numbers in the text', () => {
    expect(Math.round(s.grams(48) / s.EARTH / 100) * 100).toBe(3700); expect(s.grams(16)).toBeLessThan(1000); expect(s.grams(17)).toBeGreaterThan(1000); expect(s.grams(20)).toBeGreaterThan(1e6); expect(s.grams(19)).toBeLessThan(1e6);
    expect(s.weight(48)).toContain('כדור הארץ'); expect(s.HOURS.every((h) => (s.weight(h).split('$').length % 2) === 1)).toBe(true);
  });
  it('three dishes: alike at 3 hours, eleven times apart at 10', () => {
    expect(s.DISH_HOURS.map((h) => s.DISHES.map((d) => Math.round(s.count(d.food, h))))).toEqual([[75, 79, 80], [244, 297, 320], [564, 972, 1280], [912, 2878, 10240]]);
    expect(Math.floor(s.count(Infinity, 10) / s.count(1000, 10))).toBe(11); for (const d of s.DISHES) expect(s.count(d.food, 0)).toBeCloseTo(10, 9);
  });
  it('replies', () => checkReplies({ germ: allReplies(['kilo', 'ton', 'earth'], s.germReply), dish: allReplies(['same', 'two', 'ten'], s.dishReply) }));
});
