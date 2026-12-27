import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-functions/topic.story';

describe('filling a vessel', () => {
  const step = (v: s.Vessel, t: number) => s.height(v, t + 1) - s.height(v, t); const times = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  it('starts empty, ends full', () => { for (const v of ['glass', 'bowl', 'flask'] as const) { expect(s.height(v, 0)).toBeCloseTo(0, 9); expect(s.height(v, 10)).toBeCloseTo(10, 9); } });
  it('the shape of the vessel shows in the graph', () => { for (const t of times) { expect(step('glass', t)).toBeCloseTo(1, 9); expect(step('bowl', t + 1)).toBeLessThan(step('bowl', t)); expect(step('flask', t + 1)).toBeGreaterThan(step('flask', t)); } });
  it('replies', () => checkReplies({ fill: allReplies(s.FILL_GUESSES, s.fillReply) }));
});
