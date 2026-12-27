import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-lines/05-slope-and-angle.story';
import { checkReplies } from './ideas-story';

const two = (n: number) => Number(n.toFixed(2));
describe('light on the wall', () => {
  it('heights', () => { expect(s.TILTS.map((t) => two(s.height(t)))).toEqual([3.64, 8.39, 17.32, 56.71]); expect(s.height(80) / s.height(40)).toBeCloseTo(6.76, 2); expect(s.height(40) / s.height(20)).toBeCloseTo(2.3, 1); expect(Math.round(s.height(85))).toBe(114); });
  it('slope differences', () => { expect(s.LOWS.map((t) => two(s.difference(t)))).toEqual([0.36, 0.48, 0.89, 3.94]); });
  it('text', () => { const deg = (m: number) => two((Math.atan(m) * 180) / Math.PI); expect(deg(1 / 12)).toBe(4.76); expect(deg(2 * s.slope(15))).toBe(28.19); expect(deg(2)).toBe(63.43); });
  it('replies', () => checkReplies({ beam: allReplies(['double', 'more', 'seven'], s.beamReply), gap: allReplies(['same', 'grow', 'shrink'], s.gapReply) }));
});
