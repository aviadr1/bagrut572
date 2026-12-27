import { describe, expect, it } from 'vitest';
import { checkMarkup, checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-statistics/04-spread.story';
import SumZero from '../src/components/ideas/g10-statistics/SumZero';
import WideAsPossible from '../src/components/ideas/g10-statistics/WideAsPossible';

/** Every way to put n points on whole places lo..hi, in order. */
const all = (n: number, lo: number, hi: number): number[][] => (n === 0 ? [[]] : all(n - 1, lo, hi).flatMap((v) => Array.from({ length: hi - (v.at(-1) ?? lo) + 1 }, (_, i) => [...v, (v.at(-1) ?? lo) + i])));

describe('distance from the mean', () => {
  it('signed distances always cancel', () => { for (const v of all(4, 0, 10)) expect(s.above(v)).toBeCloseTo(s.below(v), 9); });
  it('the widest four points sit at both ends', () => {
    const most = Math.max(...all(4, 0, 10).map(s.sd)); expect(most).toBe(5); expect(all(4, 0, 10).filter((v) => s.sd(v) > most - 1e-9)).toEqual([[0, 0, 10, 10]]);
    expect(s.sd(s.PLANS.even)).toBeCloseTo(Math.sqrt(14.5), 9); expect(s.sd(s.PLANS.middle)).toBeCloseTo(Math.sqrt(12.5), 9); expect(s.planOf([10, 0, 5, 5])).toBe('middle'); expect(s.planOf([4, 5, 5, 6])).toBeUndefined();
  });
  it('the question at the end of the page', () => {
    const six = all(6, 20, 26); expect(Math.max(...six.map(s.sd))).toBeCloseTo(3, 9);
    const held = six.filter((v) => v[0] === 20 && v[5] === 26); const low = Math.min(...held.map(s.sd)); expect(low).toBeCloseTo(Math.sqrt(3), 9); expect(held.filter((v) => s.sd(v) < low + 1e-9)).toEqual([[20, 23, 23, 23, 23, 26]]);
  });
  it('replies', () => checkReplies({
    zero: (['', 'most', 'far', 'never'] as const).flatMap((g) => [s.zeroReply(g, false), s.zeroReply(g, true)]),
    wide: (['', 'even', 'middle', 'ends'] as const).flatMap((g) => [s.wideReply(g, false), s.wideReply(g, true)]),
  }));
  it('pages without JavaScript', () => { checkMarkup(SumZero); checkMarkup(WideAsPossible); });
});
