import { describe, expect, it } from 'vitest';
import SlopeRatio from '../src/components/ideas/exp-log/SlopeRatio';
import TangentReach from '../src/components/ideas/exp-log/TangentReach';
import { checkMarkup, checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/exp-log/01-exponential.story';

const all = s.SPLITS.map((x) => x.n as number);
const replies: Record<string, { text: string; done: boolean }[]> = {
  bank: (['', 'under3', 'mid', 'over10'] as const).flatMap((g) => [s.bankReply(g, [1]), s.bankReply(g, [1, 4]), s.bankReply(g, all)]),
  height: (['', 'same', 'four', 'sixteen'] as const).flatMap((g) => [s.heightReply(g, false), s.heightReply(g, true)]),
  base: (['', 'up', 'same', 'down'] as const).flatMap((g) => [s.baseReply(g, false), s.baseReply(g, true)]),
  meet: (['', '2.3', '2.5', '2.7'] as const).flatMap((g) => [2, 2.717, 2.718, 2.72, 3].map((a) => s.meetReply(g, a))),
  walk: (['', 'below', 'on', 'above'] as const).flatMap((g) => [s.walkReply(g, 4, 1), s.walkReply(g, 4, 4), s.walkReply(g, 100, 100)]),
  reach: (['', 'more', 'same', 'less'] as const).flatMap((g) => [s.reachReply(g, false), s.reachReply(g, true)]),
  double: (['', 'half', 'one', 'two', 'show'] as const).map((g) => s.doubleReply(g)),
};
describe('the story of e', () => {
  it('bank: known sums, and every further split adds less', () => {
    expect(s.SPLITS.map((x) => s.money(x.n))).toEqual(['2', '2.25', '2.44', '2.61', '2.7146', '2.7183']);
    const gains = all.slice(1).map((n, i) => s.yearEnd(n) - s.yearEnd(all[i]!)); expect(gains.every((g, i) => g > 0 && (i === 0 || g < gains[i - 1]!))).toBe(true);
    expect(s.during(2, 0.49)).toBe(1); expect(s.during(2, 0.5)).toBeCloseTo(1.5); for (const n of all) expect(s.during(n, 1)).toBeCloseTo(s.yearEnd(n), 6);
  });
  it('straight steps end at the money of the bank, below the curve', () => { for (const n of [1, 2, 4, 12, 100]) { expect(s.walk(n).at(-1)!.y).toBeCloseTo(s.yearEnd(n), 9); expect(s.yearEnd(n)).toBeLessThan(Math.E); } });
  it('slope over height is the derivative at any point', () => { for (const a of [0.5, 2, 3]) for (const x of [-1, 0, 2]) expect((a ** (x + 1e-6) - a ** (x - 1e-6)) / 2e-6 / a ** x).toBeCloseTo(s.ratio(a), 6); });
  it('only bases that round to 2.718 count as found', () => { expect(s.meetReply('', 2.718).done).toBe(true); expect(s.meetReply('', 2.72).done).toBe(false); expect(s.meetReply('', 2.71).done).toBe(false); });
  it('the tangent meets the axis at that distance', () => { for (const c of [1, 2]) for (const x of [-1, 0.4]) { const y = Math.exp(c * x); expect(y - c * y * s.reach(c)).toBeCloseTo(0, 9); } });
  it('replies', () => checkReplies(replies, (t) => t.startsWith('מצאתם') || t.startsWith('המרחק')));
  it('every part renders', () => { for (const props of [{ part: 'base' }, { c: 2 }]) for (const C of [SlopeRatio, TangentReach]) checkMarkup(C as never, props); });
});
