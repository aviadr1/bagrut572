import { expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-algebra/06-fractions.story';

it('the average never reaches 60', () => { expect(s.average(30)).toBeCloseTo(30, 9); expect(s.average(60)).toBeCloseTo(40, 9); expect(s.average(90)).toBeCloseTo(45, 9); expect(s.average(120)).toBeCloseTo(48, 9); expect(s.average(300).toFixed(1)).toBe('54.5'); expect(s.average(1e9)).toBeLessThan(60); expect(120 / (60 / 60 + 60 / 20)).toBe(30); });
it('the fraction is x+2 except at 2', () => { for (let i = 0; i <= 8; i++) { const x = i / 2; expect(s.quotient(x)).toBe(x === 2 ? null : x + 2); } });
it('self-check', () => { const f = (x: number) => [x * x / (x - 3), 9 / (x - 3)]; expect(f(-3)[0]).toBe(f(-3)[1]); });
it('replies', () => checkReplies({ back: s.backReply.all(), hole: s.holeReply.all() }));
