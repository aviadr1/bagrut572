import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { quoted } from './ideas-sequences-tools';
import * as s from '../src/components/ideas/sequences/04-recursion-and-subsequences.story';

describe('the place everything is drawn to', () => {
  it('halve and add one', () => { expect(s.steps(10, 0.5, 1, 4)).toEqual([10, 6, 4, 3, 2.5]); expect(s.steps(-6, 0.5, 1, 4)).toEqual([-6, -2, 0, 1, 1.5]); expect(s.pull(10, 10).toFixed(3)).toBe('2.008'); expect(s.pull(-6, 10).toFixed(3)).toBe('1.992'); expect(s.pull(2, 10)).toBe(2); });
  it('only -2 gives equal ratios', () => {
    expect(s.TERMS).toEqual([1, 7, 25, 79]); expect(s.TERMS.map((a) => a + 2)).toEqual([3, 9, 27, 81]); const ok = []; for (let c = -6; c <= 6; c += 0.5) { const [a, b] = s.ratios(c); if (Math.abs(a - b) < 1e-9) ok.push(c); } expect(ok).toEqual([-2]);
    expect(s.ratios(0)[0]).toBe(7); expect(s.ratios(0)[1]).toBeCloseTo(3.57, 2);
  });
  it('doses', () => { quoted('sequences/04-recursion-and-subsequences', [['0.435', 0.5 ** (24 / 20)], ['177', s.LEVEL], ['77', s.LEVEL - 100], ['23', 200 - s.LEVEL]]); const gap = s.dose(200, 8) - s.dose(100, 8); expect(gap).toBeCloseTo(100 * s.STAY ** 7, 9); expect(gap.toFixed(1)).toBe('0.3'); expect(Math.round(s.dose(100, 8))).toBe(177); expect(Math.round(s.dose(200, 8))).toBe(177); });
  it('self-check', () => { const a = s.steps(3, 4, -6, 2); expect(a).toEqual([3, 6, 18]); expect(a.map((x) => x - 2)).toEqual([1, 4, 16]); expect(a.map((x) => x + 2)).toEqual([5, 8, 20]); });
  it('replies', () => checkReplies({ pull: s.pullReply.all(), from: s.fromReply.all(), dose: s.doseReply.all() }));
});
