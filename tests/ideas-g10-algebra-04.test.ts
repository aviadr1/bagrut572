import { expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-algebra/04-systems.story';

it('only 12 rabbits give 94 feet', () => { const hit = Array.from({ length: 36 }, (_, r) => r).filter((r) => s.feet(r) === s.FEET); expect(hit).toEqual([12]); expect([0, 17, 23].map(s.feet)).toEqual([70, 104, 116]); });
it('rectangles from the rope', () => { expect(s.sides(21)).toEqual([3, 7]); expect(s.sides(25)).toEqual([5]); expect(s.sides(30)).toEqual([]); for (let a = 9; a <= 25; a++) for (const x of s.sides(a)) expect(x * (10 - x)).toBeCloseTo(a, 9); });
it('self-check', () => { expect(24 + 16).toBe(40); expect(24 * 8 + 16 * 5).toBe(272); });
it('replies', () => checkReplies({ cage: s.cageReply.all(), rope: s.ropeReply.all() }));
