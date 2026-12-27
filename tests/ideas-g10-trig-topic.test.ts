import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import TreeShadow from '../src/components/ideas/g10-trig/TreeShadow';
import * as s from '../src/components/ideas/g10-trig/topic.story';
import { checkMarkup, checkReplies } from './ideas-story';

describe('g10-trig opener', () => {
  it('one ratio for the stick and the tree', () => {
    for (let t = 30; t <= 70; t++) expect(s.STICK / s.shadow(s.STICK, t)).toBeCloseTo(s.TREE / s.shadow(s.TREE, t), 12);
    expect([60, 30].map((t) => (s.TREE / s.shadow(s.TREE, t)).toFixed(2))).toEqual(['1.73', '0.58']); expect(s.TREE / s.STICK).toBe(4);
  });
  it('replies', () => checkReplies({ shadow: allReplies(['stick', 'same', 'tree'], s.shadowReply) }));
  it('markup', () => checkMarkup(TreeShadow));
});
