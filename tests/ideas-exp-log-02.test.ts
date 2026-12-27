import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/exp-log/02-logarithmic.story';
import { checkReplies } from './ideas-story';

describe('exp-log/02-logarithmic', () => {
  it('numbers in the text', () => {
    expect([10, 100, 1000].map((a) => s.timeTo(a).toFixed(2))).toEqual(['2.30', '4.61', '6.91']);
    expect(s.ones(10)).toBe(3); expect(s.ones(100)).toBe(30); expect(s.DIGITS.slice(0, 10)).toEqual([1, 2, 4, 8, 1, 3, 6, 1, 2, 5]);
    s.DIGITS.forEach((d, i) => expect(Math.floor(10 ** (s.place(i) + 1e-9))).toBe(d));
  });
  it('replies', () => checkReplies({ clock: allReplies(['double', 'ten', 'half'], s.clockReply), digit: allReplies(['ninth', 'third', 'half'], s.digitReply), slope: allReplies(['quarter', 'same', 'four'], s.logSlopeReply) }));
});
