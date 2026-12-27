import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-probability/02-table.story';

describe('one number decides the table', () => {
  it('every table keeps its sums, and only 10 to 50 is possible', () => {
    for (let m = 0; m <= 60; m++) { const c = s.cells(m); expect([c.both + c.sport, c.both + c.music, c.both + c.sport + c.music + c.none]).toEqual([60, 50, 100]); expect(s.possible(m)).toBe(m >= 10 && m <= 50); }
    expect(s.cells(30)).toEqual({ both: 30, sport: 30, music: 20, none: 20 });
  });
  it('the smallest overlap of 18 and 20 out of 30 is 8', () => expect(Array.from({ length: 19 }, (_, m) => m).find((m) => 30 - 18 - 20 + m >= 0)).toBe(8));
  it('replies', () => checkReplies({ teller: allReplies(['teller', 'both', 'any'], s.tellerReply), free: allReplies(['zero', 'one', 'two'], s.freeReply) }));
});
