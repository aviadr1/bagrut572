import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-trig/01-ratios.story';
import { checkReplies } from './ideas-story';

const sinDeg = (d: number) => Math.sin((d * Math.PI) / 180);
describe('g10-trig/01-ratios', () => {
  it('numbers in the text and in the replies', () => {
    expect([2, 10].map((d) => s.rise(d).toFixed(2))).toEqual(['0.70', '3.50']);
    s.WALKS.forEach((d) => expect((s.rise(d) / d).toFixed(2)).toBe('0.35'));
    expect([19, 20, 35, 45].map((a) => (100 * s.tanDeg(a)).toFixed(1))).toEqual(['34.4', '36.4', '70.0', '100.0']);
    expect(35 - 100 * s.tanDeg(19)).toBeLessThan(100 * s.tanDeg(20) - 35);
    expect(s.angleOf(0.35).toFixed(2)).toBe('19.29'); expect((0.35 * 90).toFixed(1)).toBe('31.5');
    expect(Math.round(100 * (s.tanDeg(10) - s.tanDeg(5)))).toBe(9); expect(Math.round(100 * (s.tanDeg(45) - s.tanDeg(40)))).toBe(16);
    expect(s.RAMP).toBeCloseTo(7.2, 9); expect(s.angleOf(1 / 12).toFixed(2)).toBe('4.76'); expect(Math.round(s.angleOf(0.6 / 1.5))).toBe(22); expect(0.2 / (1 / 12)).toBeGreaterThan(2);
    expect((50 * sinDeg(s.angleOf(0.2))).toFixed(2)).toBe('9.81'); expect((50 * sinDeg(45)).toFixed(2)).toBe('35.36');
  });
  it('replies', () => checkReplies({ walk: allReplies(['up', 'same', 'down'], s.walkReply), percent: allReplies(['a35', 'a31', 'a19'], s.percentReply), ramp: allReplies(['m1', 'm3', 'm7'], s.rampReply) }));
});
