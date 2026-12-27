import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { abs, add, argDeg, fmt, p, sub, toP } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex/03-polar-form.story';

const arrow = (r: number, deg: number) => toP({ r, deg });
describe('polar form page', () => {
  it('heights of the sum of two waves', () => {
    expect(s.SHIFTS.map((d) => fmt(s.sumLen(1, 1, d)))).toEqual(['2', '1.73', '1.41', '1', '0']);
    for (const d of s.SHIFTS) { const top = Math.max(...Array.from({ length: 3600 }, (_, k) => arrow(1, k / 10).y + arrow(1, k / 10 - d).y)); expect(top).toBeCloseTo(s.sumLen(1, 1, d), 5); }
    expect(s.sumLen(1, 1, 170)).toBeCloseTo(0.174, 3); expect(1000 / 100 / 2).toBe(5); expect(1000 / 2000 / 2).toBe(0.25);
  });
  it('the length of 3 and 4 does not depend on time', () => { expect(s.BETWEEN.map((d) => fmt(s.sumLen(3, 4, d)))).toEqual(['7', '5', '1']); for (const t of [0, 77, 200]) expect(abs(add(arrow(3, t), arrow(4, t + 90)))).toBeCloseTo(5); });
  it('voltage between wires', () => {
    expect(s.GAPS.map((d) => fmt(s.gapLen(230, 230, d), 0))).toEqual(['230', '325', '398', '460']); expect(abs(sub(arrow(230, 0), arrow(230, 120)))).toBeCloseTo(230 * Math.sqrt(3), 9);
    const two = add(arrow(230, 0), arrow(230, 120)); expect(abs(two)).toBeCloseTo(230); expect(abs(add(two, arrow(230, 240)))).toBeCloseTo(0);
  });
  it('the self check', () => { const z = p(-1, Math.sqrt(3)); expect(abs(z)).toBeCloseTo(2); expect(argDeg(z)).toBeCloseTo(120); expect(argDeg(p(1, -Math.sqrt(3)))).toBeCloseTo(300); });
  it('replies', () => checkReplies({
    wave: (['', 'two', 'one', 'zero'] as const).flatMap((g) => [s.waveReply(g, false), s.waveReply(g, true)]),
    spin: (['', 'change', 'same', 'zero'] as const).flatMap((g) => [s.spinReply(g, false), s.spinReply(g, true)]),
    wire: (['', 'sum', 'gap', 'one'] as const).flatMap((g) => [s.wireReply(g, false), s.wireReply(g, true)]),
  }));
});
