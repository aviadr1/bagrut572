import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/exp-log/topic.story';
import { checkReplies } from './ideas-story';

describe('exp-log/topic', () => {
  it('the lake', () => {
    expect(s.cover(29)).toBe(0.5); expect(s.percent(23)).toBe('0.78'); expect(s.percent(15)).toBe('0.0031');
    for (const d of [0, 7, 22, 29, 30]) { const { w, h } = s.corner(d); expect((w * h) / 100).toBeCloseTo(s.cover(d), 12); }
  });
  it('replies', () => checkReplies({ lake: allReplies(['d15', 'd25', 'd29'], s.lakeReply) }));
});
