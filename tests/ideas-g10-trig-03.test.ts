import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import CutChoice from '../src/components/ideas/g10-trig/CutChoice';
import TwoArms from '../src/components/ideas/g10-trig/TwoArms';
import * as s from '../src/components/ideas/g10-trig/03-shapes.story';
import { checkMarkup, checkReplies } from './ideas-story';

const d = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);
const { A, B, C } = s.TRI;
const cosDeg = (t: number) => Math.cos((t * Math.PI) / 180);
describe('g10-trig/03-shapes', () => {
  it('areas in the text and in the replies', () => {
    expect([30, 90, 150].map((t) => s.armArea(t).toFixed(2))).toEqual(['15.00', '30.00', '15.00']);
    for (let t = 5; t < 90; t += 5) { expect(s.armArea(t)).toBeCloseTo(s.armArea(180 - t), 9); expect(s.armArea(t + 5)).toBeGreaterThan(s.armArea(t)); }
  });
  it('the triangle and its three heights', () => {
    expect(d(A, B)).toBeCloseTo(8, 9); expect(d(A, C)).toBeCloseTo(10, 9); expect(Math.atan2(B.y, B.x) * 180 / Math.PI).toBeCloseTo(60, 9); expect(d(B, C) ** 2).toBeCloseTo(84, 9);
    const b = s.footOf('B'), c = s.footOf('C'), a = s.footOf('A');
    expect([d(A, b), d(b, C), d(B, b) ** 2, d(A, c), d(c, B), d(C, c) ** 2].map((v) => Math.round(v * 1e6) / 1e6)).toEqual([4, 6, 48, 5, 3, 75]);
    expect(d(B, a) + d(a, C)).toBeCloseTo(d(B, C), 9);
  });
  it('the question at the end', () => {
    expect(0.5 * 10 * 14 * Math.sin(Math.PI / 6)).toBeCloseTo(35, 9);
    expect([10 * cosDeg(30), 14 * cosDeg(30)].map((v) => v.toFixed(2))).toEqual(['8.66', '12.12']);
    const third = Math.sqrt(100 + 196 - 280 * cosDeg(30)); expect(100 + third ** 2).toBeLessThan(196); // obtuse although the angle between the sticks is 30
  });
  it('replies', () => checkReplies({ area: allReplies(['grows', 'turns', 'shrinks'], s.areaReply), cut: allReplies(['A', 'B', 'C'], s.cutReply) }));
  it('markup', () => { checkMarkup(TwoArms); checkMarkup(CutChoice); });
});
