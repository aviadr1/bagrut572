import { describe, expect, it } from 'vitest';
import LadderSlide from '../src/components/ideas/analytic/LadderSlide';
import { checkMarkup, checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/analytic/05-loci.story';

const len = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);
describe('the story of the ladder', () => {
  it('the ladder keeps its length and the point its place', () => { for (const t of [0, 20, 47, 90]) { expect(len(s.foot(t), s.head(t))).toBeCloseTo(4, 9); for (const k of s.STEPS) { expect(len(s.step(k, t), s.foot(t))).toBeCloseTo(k, 9); expect(len(s.step(k, t), s.head(t))).toBeCloseTo(4 - k, 9); } } });
  it('the middle draws a circle, the low point an ellipse', () => { for (const t of [0, 10, 55, 90]) { expect(len(s.step(2, t), { x: 0, y: 0 })).toBeCloseTo(2, 9); const q = s.step(1, t); expect(q.x ** 2 / 9 + q.y ** 2).toBeCloseTo(1, 9); } });
  it('a right angle exactly on the circle, no angle at the ends', () => {
    for (const d of [10, 90, 200]) { const at = (r: number) => ({ x: r * Math.cos((d * Math.PI) / 180), y: r * Math.sin((d * Math.PI) / 180) }); expect(s.viewAngle(at(3))).toBeCloseTo(90, 6); expect(s.viewAngle(at(2.8))!).toBeGreaterThan(90); expect(s.viewAngle(at(3.2))!).toBeLessThan(90); }
    for (const x of [-3, 3]) expect(s.viewAngle({ x, y: 0 })).toBeNull();
  });
  it('self-check: ladder 6, point 2 from the top', () => { for (const t of [0, 0.7, Math.PI / 2]) { const foot = { x: 6 * Math.cos(t), y: 0 }, head = { x: 0, y: 6 * Math.sin(t) }; const q = { x: head.x + (foot.x - head.x) / 3, y: head.y + (foot.y - head.y) / 3 }; expect(len(q, head)).toBeCloseTo(2, 9); expect(q.x ** 2 / 4 + q.y ** 2 / 16).toBeCloseTo(1, 9); } });
  it('replies', () => checkReplies({
    mid: (['', 'in', 'out', 'line'] as const).flatMap((g) => [s.midReply(g, false), s.midReply(g, true)]),
    low: (['', 'circle', 'flat', 'tall'] as const).flatMap((g) => [s.lowReply(g, false), s.lowReply(g, true)]),
    view: (['', 'line', 'full', 'holes'] as const).flatMap((g) => [s.viewReply(g, 0, false), s.viewReply(g, 4, false), s.viewReply(g, 4, true)]),
  }));
  it('both parts render', () => checkMarkup(LadderSlide as never, { part: 'low' }));
});
