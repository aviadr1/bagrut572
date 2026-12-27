import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-probability/03-conditional.story';

describe('the group gets smaller', () => {
  it('families that stay', () => expect((['all', 'older', 'any'] as const).map(s.left)).toEqual([4, 2, 3]));
  it('a thousand people', () => {
    expect(s.people(1)).toEqual({ sick: 10, hit: 8, miss: 2, alarm: 99, clear: 891, positive: 107 });
    for (const r of s.RATES) { const v = s.people(r); expect(v.hit + v.miss + v.alarm + v.clear).toBe(1000); expect(Object.values(v).every((x) => Number.isInteger(x) && x > 0)).toBe(true); }
    expect(s.RATES.map(s.chance)).toEqual(['7.5', '29.6', '47.1', '77.4', '88.9']);
  });
  it('replies', () => checkReplies({ kids: allReplies(['half', 'third', 'quarter'], s.kidReply), test: allReplies(['high', 'half', 'low'], s.testReply) }));
});
