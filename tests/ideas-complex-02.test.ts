import { describe, expect, it } from 'vitest';
import MidpointSides from '../src/components/ideas/complex/MidpointSides';
import { checkMarkup, checkReplies } from './ideas-story';
import { add, mul, p, scale, sub } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex/02-gauss-plane.story';

describe('Gauss plane page', () => {
  it('the presets are of the kind they are called', () => { for (const [k, v] of Object.entries(s.SHAPES)) expect(s.kindOf(v.q)).toBe(k); });
  it('opposite sides are the same number, half the diagonal, for any quadrilateral', () => {
    for (let k = 0; k < 200; k++) { const q = [0, 1, 2, 3].map((i) => p((k * (7 + i) + i) % 9, (k * (5 + 2 * i) + 3 * i) % 9)) as s.Quad; const [u, v] = s.sides(q); expect(u).toEqual(v); expect(u).toEqual(scale(sub(q[2], q[0]), 0.5)); }
    expect(s.sides(s.SHAPES.convex.q)[0]).toEqual(p(2.5, 1));
  });
  it('times i', () => { expect(s.timesI(p(3, 1), 1)).toEqual(p(-1, 3)); expect(s.timesI(p(3, 1), 2)).toEqual(p(-3, -1)); expect(s.timesI(p(3, 1), 4)).toEqual(p(3, 1)); });
  it('the self check', () => { const a = p(1, 1), b = p(4, 2), side = mul(p(0, 1), sub(b, a)); expect(side).toEqual(p(-1, 3)); expect(add(b, side)).toEqual(p(3, 5)); expect(sub(b, side)).toEqual(p(5, -1)); expect(add(a, side)).toEqual(p(0, 4)); expect(sub(a, side)).toEqual(p(2, -2)); });
  it('replies', () => checkReplies({
    shape: (['', 'always', 'convex', 'any'] as const).flatMap((g) => [s.shapeReply(g, false), s.shapeReply(g, true)]),
    side: (['', 'long', 'turn', 'same'] as const).flatMap((g) => [s.sideReply(g, false), s.sideReply(g, true)]),
    turn: (['', 'swap', 'quarter', 'half'] as const).flatMap((g) => [s.turnReply(g, false), s.turnReply(g, true)]),
  }));
  it('the second part renders', () => checkMarkup(MidpointSides as never, { part: 'side' }));
});
