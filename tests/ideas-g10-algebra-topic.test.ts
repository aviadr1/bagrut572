import { expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { STEPS, trickReply, value } from '../src/components/ideas/g10-algebra/topic.story';

it('the trick: every step follows from the one before, and it ends at 1 for any number', () => {
  for (const x of [-7, 0, 0.5, 4, 20]) { const by = [x, x + 3, 2 * (x + 3), 2 * (x + 3) - 4, (2 * (x + 3) - 4) / 2, (2 * (x + 3) - 4) / 2 - x]; STEPS.forEach((_, i) => expect(value(i, x)).toBeCloseTo(by[i]!, 9)); expect((3 * x + 12) / 3 - x).toBeCloseTo(4, 9); }
});
it('replies', () => checkReplies({ trick: trickReply.all() }));
