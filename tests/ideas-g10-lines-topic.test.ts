import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-lines/topic.story';

const len = (v: { x: number; y: number }[]) => v.map((a, i) => { const b = v[(i + 1) % v.length]!; return (a.x - b.x) ** 2 + (a.y - b.y) ** 2; });
const turn = (v: { x: number; y: number }[]) => Math.sign(v.reduce((t, a, i) => { const b = v[(i + 1) % v.length]!; return t + a.x * b.y - b.x * a.y; }, 0));
describe('a ship made of points', () => {
  it('every rule keeps the lengths; only the mirror changes the side', () => {
    for (const r of s.ORDER) { const v = s.SHIP.map(s.RULES[r].of); expect(len(v)).toEqual(len(s.SHIP)); expect(turn(v)).toBe(r === 'flip' ? -turn(s.SHIP) : turn(s.SHIP)); for (const a of v) { expect(Math.abs(a.x)).toBeLessThan(7.6); expect(Math.abs(a.y)).toBeLessThan(6.6); } }
    expect(s.RULES.turn.of(s.SHIP[0]!)).toEqual({ x: -5, y: 2 });
  });
  it('replies', () => checkReplies({ ship: allReplies(['move', 'mirror', 'turn'], s.shipReply) }));
});
