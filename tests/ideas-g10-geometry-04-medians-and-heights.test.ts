import { describe, expect, it } from 'vitest';
import CutThrough from '../src/components/ideas/g10-geometry/CutThrough';
import FingerTip from '../src/components/ideas/g10-geometry/FingerTip';
import { allReplies } from '../src/components/ideas/answer';
import { checkMarkup, checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-geometry/04-medians-and-heights.story';

describe('a triangle on a fingertip', () => {
  // Strips parallel to the base: the width grows with the distance u from the corner.
  const sum = (from: number, to: number, f: (u: number) => number) => { const n = 4000, d = (to - from) / n; return Array.from({ length: n }, (_, i) => f(from + (i + 0.5) * d) * d).reduce((a, b) => a + b, 0); };
  it('balances two thirds along the median', () => { expect(sum(0, s.MEDIAN, (u) => u * u) / sum(0, s.MEDIAN, (u) => u)).toBeCloseTo(s.POINT, 4); expect(s.lean(s.POINT)).toBe(0); expect(s.lean(4)).toBeGreaterThan(0); expect(s.lean(10)).toBeLessThan(0); });
  it('the cut through it leaves 44 percent, and still balances', () => { expect(s.above(s.POINT)).toBeCloseTo(400 / 9, 9); expect(100 * sum(0, 8, (u) => u) / sum(0, 12, (u) => u)).toBeCloseTo(s.above(8), 6); expect(sum(0, 8, (u) => u * (8 - u))).toBeCloseTo(sum(8, 12, (u) => u * (u - 8)), 3); });
  it('self-check', () => { expect((12 * 2) / 3).toBe(8); expect((63 * 4) / 9).toBe(28); });
  it('replies', () => checkReplies({ spot: allReplies(s.SPOTS, s.spotReply), cut: allReplies(s.CUTS, s.cutReply) }));
  it('both drawings render', () => { checkMarkup(FingerTip as never); checkMarkup(CutThrough as never); });
});
