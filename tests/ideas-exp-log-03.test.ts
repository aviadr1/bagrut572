import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/exp-log/03-investigation.story';
import { checkReplies } from './ideas-story';

describe('exp-log/03-investigation', () => {
  it('numbers in the text', () => {
    expect(s.quotient(Math.E).toFixed(4)).toBe('0.3679'); expect(s.quotient(Math.PI).toFixed(4)).toBe('0.3644'); expect(s.quotient(2)).toBeCloseTo(s.quotient(4), 12); expect(s.quotient(2).toFixed(4)).toBe('0.3466');
    expect(Math.E ** Math.PI).toBeGreaterThan(Math.PI ** Math.E);
    expect(s.enters(1)).toBeCloseTo(s.blood(1), 12); expect(s.enters(0.9)).toBeGreaterThan(s.blood(0.9)); expect(s.enters(1.1)).toBeLessThan(s.blood(1.1));
    expect(s.digitsPow(s.CROSS)).toBeGreaterThan(s.digitsExp(s.CROSS)); expect(s.digitsPow(s.CROSS + 1)).toBeLessThan(s.digitsExp(s.CROSS + 1));
    expect([s.digitsPow(100), s.digitsExp(100), s.digitsExp(1000) - s.digitsPow(1000), s.digitsPow(100) - s.digitsExp(100)].map(Math.round)).toEqual([200, 43, 134, 157]);
    expect([s.digitsPow(2), s.digitsPow(100), s.digitsExp(100), s.digitsPow(1000), s.digitsExp(1000)].map(s.count)).toEqual([31, 201, 44, 301, 435]);
    expect([(1 + 1 / 100) ** 100, (1 + 1 / 1000) ** 100].map((v) => v.toFixed(2))).toEqual(['2.70', '1.11']);
  });
  it('replies', () => checkReplies({ power: allReplies(['epi', 'pie', 'same'], s.powerReply), peak: allReplies(['start', 'equal', 'end'], s.peakReply), race: allReplies(['power', 'exp', 'early'], s.raceReply) }));
});
