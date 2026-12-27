import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-probability/01-events.story';

const D = [1, 2, 3, 4, 5, 6];
describe('three dice and four throws', () => {
  it('all 216 throws give the same counts', () => {
    const all = D.flatMap((a) => D.flatMap((b) => D.map((c) => a + b + c)));
    expect([all.length, all.filter((x) => x === 9).length, all.filter((x) => x === 10).length]).toEqual([216, 25, 27]);
    expect([s.NINE.length, s.TEN.length, s.upTo(s.NINE, 6), s.upTo(s.TEN, 6)]).toEqual([6, 6, 25, 27]);
    expect(s.NINE.map((t) => `${t.of.join('')}:${t.orders}`)).toEqual(['126:6', '135:6', '144:3', '225:3', '234:6', '333:1']);
    expect([(2500 / 216).toFixed(1), (2700 / 216).toFixed(1)]).toEqual(['11.6', '12.5']);
  });
  it('all 1296 series of four throws', () => {
    const none = D.flatMap((a) => D.flatMap((b) => D.flatMap((c) => D.map((d) => [a, b, c, d])))).filter((x) => !x.includes(6)).length;
    expect(none).toBe(625); expect(s.none(4)).toBeCloseTo(none / 1296); expect([s.some(4), s.added(7), (62500 / 1296).toFixed(1)]).toEqual(['51.8', '116.7', '48.2']);
    expect(s.none(3)).toBeGreaterThan(0.5); expect(s.none(4)).toBeLessThan(0.5);
  });
  it('replies', () => checkReplies({ dice: allReplies(['same', 'nine', 'ten'], s.diceReply), six: allReplies(['sum', 'half', 'sixth'], s.sixReply) }));
});
