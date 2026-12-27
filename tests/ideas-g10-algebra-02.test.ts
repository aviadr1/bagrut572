import { expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-algebra/02-powers-and-roots.story';

it('folding keeps the shape only at root 2', () => { expect(s.half(Math.SQRT2)).toBeCloseTo(Math.SQRT2, 12); expect([2, 1.5, 1.41].map((r) => s.half(r).toFixed(2))).toEqual(['1.00', '1.33', '1.42']); expect((297 / 210).toFixed(3)).toBe('1.414'); expect((420 / 297).toFixed(3)).toBe('1.414'); });
it('the shortcut is shorter, except with a side of 0', () => { expect(s.direct(4)).toBe(5); expect(s.direct(0)).toBe(s.LEG); for (const b of [0.5, 1, 2, 4]) expect(s.direct(b)).toBeLessThan(s.LEG + b); expect((3 + 4) ** 2 - (9 + 16)).toBe(2 * 3 * 4); });
it('self-check', () => { expect(Math.sqrt(50) * Math.sqrt(2)).toBeCloseTo(10, 9); expect(Math.sqrt(36 + 64)).toBe(10); expect(Math.sqrt(12)).toBeCloseTo(2 * Math.sqrt(3), 9); });
it('replies', () => checkReplies({ fold: s.foldReply.all(), walk: s.walkReply.all() }));
