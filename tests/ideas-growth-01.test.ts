import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/growth/01-models.story';
import { checkReplies } from './ideas-story';

describe('growth/01-models', () => {
  it('dice', () => {
    expect(s.HALF_ROUNDS.toFixed(1)).toBe('3.8'); for (let i = 1; i < 30; i++) { const l = s.rounds(i, 10000); expect(l).toHaveLength(15); expect(s.reachedAt(l, 0.5)).toBe(4); expect(s.reachedAt(l, 0.25)).toBe(8); }
    expect(s.rounds(3, 100)[0]).toBe(100); expect(s.reachedAt([10, 9], 0.5)).toBeNull();
  });
  it('carbon and doubling', () => {
    expect(s.AGES.map((a) => (100 * s.carbon(a)).toFixed(1))).toEqual(['50.0', '25.0', '12.5', '0.1']); expect(Math.round((5730 * Math.log(0.527)) / Math.log(0.5) / 100)).toBe(53);
    expect([1, 2, 7, 20].map((r) => Math.round(r * s.doubling(r)))).toEqual([70, 70, 72, 76]); expect(s.doubling(2)).toBeCloseTo(35, 1); expect(s.doubling(7).toFixed(1)).toBe('10.2'); expect((100 * 0.5 ** 0.5).toFixed(1)).toBe('70.7');
  });
  it('replies', () => { const l = s.rounds(3, 100); checkReplies({ dice: (['', 'less', 'same', 'more'] as const).flatMap((g) => [s.diceReply(g, l, 0), s.diceReply(g, l, 14)]), carbon: allReplies(['none', 'quarter', 'half'], s.carbonReply), double: allReplies(['y7', 'y10', 'y14'], s.doubleReply) }); });
});
