import { describe, expect, it } from 'vitest';
import { v3 } from '../src/lib/plot/math';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/space/02-areas-and-volumes.story';

describe('why a third', () => {
  it('the cup', () => { expect(s.part(0.5)).toBe(0.125); expect(s.part(0.8)).toBeCloseTo(0.512, 9); expect(10 ** 3 / 10 ** 2).toBe(10); });
  it('three equal pyramids fill the cube', () => {
    expect(s.PARTS.map((q) => s.volume(q.base))).toEqual([1 / 3, 1 / 3, 1 / 3].map((x) => expect.closeTo(x, 12)));
    const edges = s.PARTS.map((q) => q.base.map((v) => v3.len(v3.sub(v, s.V)).toFixed(6)).sort()); expect(edges[1]).toEqual(edges[0]); expect(edges[2]).toEqual(edges[0]); for (const q of s.PARTS) expect(q.base).not.toContainEqual(s.V);
  });
  it('piles of cards approach 32', () => { expect(s.TRUE).toBe(32); expect(s.COUNTS.map((n) => s.pile(n).toFixed(3))).toEqual(['31.778', '31.944', '31.995']); expect(s.leftSide(6)).toBe(10); });
  it('the papyrus', () => { expect((16 * 12) / 3 - (4 * 6) / 3).toBe(56); let sum = 0; const n = 20000; for (let i = 0; i < n; i++) sum += ((4 - (2 * (i + 0.5)) / n) ** 2 * 6) / n; expect(sum).toBeCloseTo(56, 6); expect(((16 + 4) / 2) * 6).toBe(60); });
  it('replies', () => checkReplies({
    cup: (['', 'half', 'quarter', 'eighth'] as const).flatMap((g) => [s.cupReply(g, false), s.cupReply(g, true)]),
    third: (['', 'half', 'third', 'quarter'] as const).flatMap((g) => [s.thirdReply(g, false), s.thirdReply(g, true)]),
    push: (['', 'up', 'same', 'down'] as const).flatMap((g) => [s.pushReply(g, false), s.pushReply(g, true)]),
  }));
});
