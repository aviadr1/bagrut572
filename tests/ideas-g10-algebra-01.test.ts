import { expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-algebra/01-factoring.story';

it('the cut square is the rectangle', () => { for (let b = 1; b < 10; b++) expect(s.area(b)).toBeCloseTo((s.SIDE - b) * (s.SIDE + b)); expect(s.area(3)).toBe(91); expect(19 * 21).toBe(399); expect(80 ** 2 - 21 ** 2).toBe(5959); expect(59 * 101).toBe(5959); });
it('only 3 and 4 fill the corner', () => { expect([0, 1, 2, 3].map((k) => s.corner(k))).toEqual([0, 6, 10, 12]); for (const x of [-4, -3, 0, 2]) expect((x + 3) * (x + 4)).toBeCloseTo(x * x + 7 * x + 12); });
it('self-check', () => { for (const x of [-5, 0, 5, 7]) expect(2 * x * x - 50).toBeCloseTo(2 * (x - 5) * (x + 5)); expect(2 * (-10) ** 2).toBe(200); expect([16 - 1, 64 - 49]).toEqual([15, 15]); });
it('replies', () => checkReplies({ cut: s.cutReply.all(), split: s.splitReply.all() }));
