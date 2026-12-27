import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { quoted } from './ideas-sequences-tools';
import * as s from '../src/components/ideas/sequences/03-infinite-sum.story';

describe('infinitely many bounces', () => {
  it('sums of the text, added one by one', () => {
    let t = 0; for (let n = 1; n <= 40; n++) { t += s.bounce(n); expect(s.time(n)).toBeCloseTo(t, 9); } expect(s.LIMIT).toBeCloseTo(5, 12);
    quoted('sequences/03-infinite-sum', [['4.46', s.time(10)], ['4.94', s.time(20)], ['4.9993', s.time(40)], ['0.905', Math.sqrt(25 / 30.5)], ['0.25', Math.sqrt((2 * 0.305) / 9.8)]]);
    expect(Math.abs(0.25 + (0.5 * 0.905) / (1 - 0.905) - 5)).toBeLessThan(0.05);
  });
  it('what is left after the first is a copy', () => expect(s.LIMIT - 1).toBeCloseTo(s.Q * s.LIMIT, 12));
  it('the words about each ratio fit its sums', () => { for (const q of s.RATIOS) { const [a, b] = [s.time(400, q), s.time(401, q)]; expect(Math.abs(a - b) < 1e-9, String(q)).toBe(s.fate(q).startsWith('מתייצבים')); } expect(1 / 1.9).toBeCloseTo(0.526, 3); expect([s.time(3, -1), s.time(4, -1)]).toEqual([1, 0]); });
  it('self-check: the tail from the fourth term', () => { let tail = 0, all = 0; for (let n = 1; n < 60; n++) { const a = 7 * 0.5 ** (n - 1); all += a; if (n >= 4) tail += a; } expect(tail / all).toBeCloseTo(1 / 8, 9); });
  it('replies', () => checkReplies({ time: s.timeReply.all(), copy: s.copyReply.all(), settle: s.settleReply.all() }));
});
