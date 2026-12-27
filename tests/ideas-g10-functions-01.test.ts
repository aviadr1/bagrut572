import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-functions/01-read-a-graph.story';

describe('one line, two stories', () => {
  it('the road follows the line: as a distance directly, as a speed by the area under it', () => {
    let km = 0; const n = 5000; for (let i = 0; i < n; i++) km += s.height(((i + 0.5) * 5) / n) * (5 / n); expect(km).toBeCloseTo(s.ROAD, 3); expect(s.place('speed', 5)).toBe(s.ROAD);
    expect([2, 4].map((t) => s.place('speed', t))).toEqual([60, 180]); expect([2, 4, 5].map((t) => s.place('far', t))).toEqual([60, 60, 0]);
  });
  it('both lines rise, the balance turns at 4 and is 0 at 2 and 7', () => {
    for (let t = 0; t < 10; t += 0.5) { expect(s.sold(t + 0.5)).toBeGreaterThan(s.sold(t)); expect(s.bought(t + 0.5)).toBeGreaterThan(s.bought(t)); expect(s.balance(t + 0.5) > s.balance(t)).toBe(t >= 4); }
    expect(s.YEARS.map((y) => +s.balance(y).toFixed(9))).toEqual([2, 0, -2, 0, 2]); expect(s.balance(5)).toBeCloseTo(-4 / 3, 9);
  });
  it('replies', () => checkReplies({ flat: allReplies(s.FLAT_GUESSES, s.flatReply), gap: allReplies(s.GAP_GUESSES, s.gapReply) }));
});
