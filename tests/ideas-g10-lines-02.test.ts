import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-lines/02-line-equation.story';
import { checkReplies } from './ideas-story';

describe('a road of a hundred per cent', () => {
  it('angles of the table', () => { expect(s.ROADS.map((v) => Math.round(s.angle(v)))).toEqual([6, 19, 45, 63]); expect(s.angle(34.8)).toBeLessThan(20); });
  it('two thermometers agree once, at -40, and the gap falls by 4 for 5 degrees', () => {
    expect([s.toF(0), s.toF(100), s.toF(-40)]).toEqual([32, 212, -40]); expect(s.MARKS.map((c) => Math.round(s.gap(c)))).toEqual([112, 72, 32, 16, 0]);
    for (let c = -50; c <= 100; c += 5) { expect(s.gap(c)).toBeCloseTo(s.toF(c) - c, 9); expect(s.gap(c) - s.gap(c - 5)).toBeCloseTo(4, 9); expect(Math.abs(s.gap(c)) < 1e-9).toBe(c === -40); }
  });
  it('the candle', () => { const m = (11 - 17) / (5 - 2); expect(17 - 2 * m).toBe(21); expect(21 / -m).toBe(10.5); });
  it('replies', () => checkReplies({ road: allReplies(['wall', 'half', 'mild'], s.roadReply), scale: allReplies(['never', 'zero', 'cold'], s.scaleReply) }));
});
