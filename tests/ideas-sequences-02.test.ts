import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { quoted } from './ideas-sequences-tools';
import * as s from '../src/components/ideas/sequences/02-finite-sum.story';

describe('summing without adding', () => {
  it('cup: games are the teams that left', () => { let games = 0; for (let r = 1; r <= s.ROUNDS; r++) { games += s.left(r - 1) / 2; expect(games).toBe(s.TEAMS - s.left(r)); } expect(games).toBe(63); expect(s.left(s.ROUNDS)).toBe(1); });
  it('every rise is q-1 times the term it left', () => { for (let i = 0; i < 4; i++) expect(s.TERMS[i + 1]! - s.TERMS[i]!).toBe(2 * s.TERMS[i]!); expect(1 + 3 + 9 + 27).toBe(40); });
  it('mortgage: paying month by month ends at zero and agrees with the formula', () => {
    let d = s.LOAN, half = 0; for (let n = 1; n <= 240; n++) { expect(s.interest(n)).toBeCloseTo(d * s.RATE, 3); d = d * (1 + s.RATE) - s.PAY; expect(d).toBeCloseTo(s.debt(n), 2); if (!half && d < 500_000) half = n; }
    expect(d).toBeCloseTo(0, 2); expect(half).toBe(148); expect(Math.round(s.debt(120) / 1000)).toBe(618); expect(Math.abs(240 * s.PAY - 1_558_000)).toBeLessThan(1000);
    quoted('sequences/02-finite-sum', [['6490', s.PAY], ['4000', s.interest(1)], ['2490', s.PAY - s.interest(1)], ['618', s.debt(120) / 1000]]);
  });
  it('self-check', () => { const t = [2]; while (t.at(-1)! < 486) t.push(t.at(-1)! * 3); expect(t.at(-1)).toBe(486); expect(t.reduce((a, b) => a + b)).toBe(728); expect((486 - 2) / 2).toBe(242); expect(2 ** 30).toBeGreaterThan(1e9); });
  it('replies', () => checkReplies({ cup: s.cupReply.all(), rise: s.riseReply.all(), debt: s.debtReply.all() }));
});
