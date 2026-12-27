import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { abs, argDeg, mul, p } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex/topic.story';

const near = (a: { x: number; y: number }, x: number, y: number) => { expect(a.x).toBeCloseTo(x, 9); expect(a.y).toBeCloseTo(y, 9); };
describe('topic page: complex numbers', () => {
  it('only a turn by 90 or 270 gives minus from every number', () => {
    const ok = (a: s.Act, deg: number) => [1, 2, 3].every((n) => { const t = s.act(a, deg, s.act(a, deg, p(n, 0))); return Math.hypot(t.x + n, t.y) < 1e-9; });
    expect(Array.from({ length: 37 }, (_, k) => 10 * k).filter((d) => ok('turn', d))).toEqual([90, 270]); expect(ok('flip', 0)).toBe(false); expect(ok('step', 0)).toBe(false);
    near(s.act('step', 0, s.act('step', 0, p(1, 0))), -1, 0); near(s.act('step', 0, s.act('step', 0, p(2, 0))), 0, 0);
    for (const d of [90, 270]) expect(s.works('turn', d)).toBe(true); expect(s.works('turn', 100)).toBe(false);
  });
  it('powers of 1+i', () => { const q = s.powers(p(1, 1), s.LAST); near(q[2]!, 0, 2); near(q[4]!, -4, 0); near(q[6]!, 0, -8); expect(abs(q[1]!)).toBeCloseTo(1.414, 3); expect(argDeg(q[1]!)).toBeCloseTo(45); });
  it('the self check: 2i and -2i twice are -4', () => { near(mul(p(0, 2), p(0, 2)), -4, 0); near(mul(p(0, -2), p(0, -2)), -4, 0); near(mul(p(0, 4), p(0, 4)), -16, 0); });
  it('replies', () => checkReplies({
    twice: (['', 'flip', 'step', 'turn'] as const).flatMap((g) => [s.twiceReply(g, false), s.twiceReply(g, true)]),
    path: (['', 'line', 'circle', 'spiral'] as const).flatMap((g) => [s.pathReply(g, false), s.pathReply(g, true)]),
  }));
});
