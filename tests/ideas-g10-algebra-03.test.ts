import { expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-algebra/03-equations.story';

it('the corner is 25 for every x', () => { for (const x of [1, 2.5, 3, 5, -13]) expect(s.whole(x) - s.shape(x)).toBeCloseTo(25, 9); expect(s.shape(3)).toBe(s.TARGET); expect(s.shape(-13)).toBe(s.TARGET); });
it('x^2 = 5x at 0 and 5 only', () => { const hits = []; for (let i = -10; i <= 60; i++) if (Math.abs((i / 10) ** 2 - i / 2) < 1e-9) hits.push(i / 10); expect(hits).toEqual([0, 5]); });
it('self-check and the question to think about', () => { for (const x of [2, -8]) expect(x * x + 6 * x).toBe(16); for (const x of [3, 7]) expect(x * x + 21).toBe(10 * x); });
it('replies', () => checkReplies({ corner: s.cornerReply.all(), count: s.countReply.all() }));
