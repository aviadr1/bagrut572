import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-lines/04-shapes.story';
import { checkReplies } from './ideas-story';

describe('a triangle on the tip of a pencil', () => {
  it('the balance point divides the median 2:1 in any triangle', () => {
    for (let n = 0; n < 100; n++) {
      const v = n ? [{ x: (n * 5) % 13, y: (n * 7) % 11 }, { x: -((n * 3) % 9) - 1, y: (n * 2) % 7 }, { x: (n * 11) % 8, y: -((n * 13) % 9) - 1 }] : s.FIRST; const g = s.centre(v), m = s.middle(v[0]!, v[1]!);
      expect(g.x - v[2]!.x).toBeCloseTo(2 * (m.x - g.x), 9); expect(g.y - v[2]!.y).toBeCloseTo(2 * (m.y - g.y), 9);
    }
    expect(s.centre(s.FIRST)).toEqual({ x: 0, y: -1 }); expect(s.centre([{ x: 1, y: 7 }, { x: 6, y: 2 }, { x: -1, y: 0 }])).toEqual({ x: 2, y: 3 });
  });
  it('the sliding corner', () => { expect(s.area()).toBe(12); expect(s.TOPS.map((x) => Number(s.perimeter(x).toFixed(2)))).toEqual([16, 17.21, 20.85, 25.86]); });
  it('replies', () => checkReplies({ balance: allReplies(['half', 'double', 'varies'], s.balanceReply), slide: allReplies(['grow', 'shrink', 'same'], s.slideReply) }));
});
