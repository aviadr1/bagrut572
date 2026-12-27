import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/exp-log/06-optimization.story';
import { checkReplies } from './ideas-story';

describe('exp-log/06-optimization', () => {
  it('exact chances, and the shuffles agree with them', () => {
    expect(s.SKIPS.map((k) => (100 * s.chance(k)).toFixed(1))).toEqual(['10.0', '28.3', '39.9', '37.3', '18.9']);
    expect(Math.max(...Array.from({ length: 10 }, (_, k) => s.chance(k)))).toBe(s.chance(3));
    for (const k of s.SKIPS) { let w = 0; for (let i = 0; i < 20000; i++) if (s.won(s.deal(i), k)) w++; expect(Math.abs(w / 20000 - s.chance(k))).toBeLessThan(0.015); }
  });
  it('a miss near the top costs little', () => {
    expect([0.1, 0.2, 0.4].map((d) => (100 * s.loss(d)).toFixed(1))).toEqual(['0.5', '1.9', '7.1']); expect((100 * s.loss(-0.2)).toFixed(1)).toBe('2.1');
    expect(1 - s.many(1.2 / Math.E) * Math.E).toBeCloseTo(s.loss(0.2), 12); expect(s.loss(0.2) / s.loss(0.1)).toBeGreaterThan(3.7);
  });
  it('replies', () => checkReplies({ skip: allReplies(['s0', 's1', 's3', 's8'], s.skipReply), flat: allReplies(['same', 'ten', 'two'], s.flatReply) }));
});
