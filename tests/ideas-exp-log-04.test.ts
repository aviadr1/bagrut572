import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/exp-log/04-integrals.story';
import { checkReplies } from './ideas-story';

describe('exp-log/04-integrals', () => {
  it('the stack balances: the centre of mass above every book sits on the edge of the one below', () => {
    const e = s.edges(12); for (let k = 1; k <= 12; k++) { const centre = e.slice(0, k).reduce((a, x) => a + x - 0.5, 0) / k; expect(centre).toBeCloseTo(k < 12 ? e[k]! : 0, 12); }
    expect(s.overhang(4)).toBeCloseTo(25 / 24, 12);
  });
  it('31 and 227 are the first past 2 and 3', () => { for (const [n, d] of [[31, 2], [227, 3]] as const) { expect(s.overhang(n)).toBeGreaterThan(d); expect(s.overhang(n - 1)).toBeLessThan(d); } });
  it('numbers in the text', () => {
    expect([s.harmonic(100), Math.log(100), Math.exp(2)].map((v) => v.toFixed(2))).toEqual(['5.19', '4.61', '7.39']); expect(Math.exp(20 - 0.5772156649) / 1e6).toBeCloseTo(272.4, 0);
    expect([2, 3, 6, 5, 25].map((r) => s.area(r).toFixed(3))).toEqual(['0.693', '1.099', '1.792', '1.609', '3.219']);
  });
  it('replies', () => checkReplies({ stack: allReplies(['one', 'two', 'any'], s.stackReply), area: allReplies(['less', 'same', 'more'], s.areaReply) }));
});
