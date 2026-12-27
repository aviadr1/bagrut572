import { describe, expect, it } from 'vitest';
import BoltedSquare from '../src/components/ideas/g10-geometry/BoltedSquare';
import BracedPolygon from '../src/components/ideas/g10-geometry/BracedPolygon';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-geometry/topic.story';
import { checkMarkup, checkReplies } from './ideas-story';

describe('g10-geometry opener', () => {
  it('a frame of bars has no freedom left with n-3 more bars', () => {
    // n corners have 2n coordinates, 3 of them only move the whole frame; every bar takes away one.
    for (const n of [3, 4, 5, 6, 7]) { expect(2 * n - 3 - (n + s.need(n))).toBe(0); expect(s.need(n) + 1).toBe(n - 2); }
  });
  it('replies', () => checkReplies({ bar: allReplies(s.BARS, s.barReply), six: allReplies(s.SIX, s.sixReply) }));
  it('both drawings render', () => { checkMarkup(BoltedSquare as never); checkMarkup(BracedPolygon as never); });
});
