import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/exp-log/05-derivative-graphs.story';
import { checkReplies } from './ideas-story';
import { simpson } from '../src/lib/plot/math';

describe('exp-log/05-derivative-graphs', () => {
  it('distance is the area under the speed', () => { for (const t of [1, 3, 6]) expect(s.away(t)).toBeCloseTo(simpson(s.speed, 0, t), 6); expect(s.away(10)).toBeCloseTo(s.away(6) + simpson((t) => s.speed(t + 1e-12), 6, 10), 3); });
  it('numbers in the text', () => {
    expect([3, 6, 10].map((t) => Math.round(s.away(t)))).toEqual([46, 92, 57]); expect(Math.round(s.away(6) - s.away(10))).toBe(34); expect(s.basket(5)).toBeCloseTo(115.5, 9); expect(s.basket(0)).toBe(110);
    expect([60, 600].map((t) => 0.5 * 0.01 * t * t)).toEqual([18, 1800]);
  });
  it('replies', () => checkReplies({ basket: allReplies(['down', 'half', 'up'], s.basketReply), trip: allReplies(['t3', 't6', 't10'], s.tripReply) }));
});
