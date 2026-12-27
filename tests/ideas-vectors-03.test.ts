import { describe, expect, it } from 'vitest';
import { v3, type V3 } from '../src/lib/plot/math';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/vectors/03-lines-and-planes.story';

describe('three legs', () => {
  it('the board through three posts, by the plane equation', () => {
    for (const f of s.FLOORS) { const [A, B, C] = [[0, 0, f[0]], [1, 0, f[1]], [1, 1, f[2]]] as V3[] as [V3, V3, V3]; const n = v3.cross(v3.sub(B, A), v3.sub(C, A)); expect(s.needed(f)).toBeCloseTo(f[0] - (n[1] * 1) / n[2], 9); expect(Number.isInteger(Math.round(s.needed(f) * 1e6) / 2e5)).toBe(true); }
    expect(s.FLOORS.map(s.needed)).toEqual([1.8, 1, 1.2]);
  });
  it('the plane slides along its normal', () => { expect(s.SHIFTS.map((k) => Number(s.depth(k).toFixed(2)))).toEqual([0, 1.33, 2.67]); for (const q of [[2, 0, 0], [0, 4, 0]] as V3[]) expect(v3.dot(s.NORMAL, q)).toBe(4); expect(v3.dot(s.NORMAL, [-2, 4, 0])).toBe(0); });
  it('shadows', () => {
    expect(s.FLY.map((z) => s.shadow(z)?.x ?? null)).toEqual([2, 3, 6, null]); expect(s.shadow(1)!.t).toBe(1.5);
    for (const z of [0, 0.5, 2.5]) { const { t, x } = s.shadow(z)!; expect(3 + t * (z - 3)).toBeCloseTo(0, 9); expect(2 * t).toBeCloseTo(x, 9); }
    expect(v3.add([0, 0, 3], v3.mul([1, 2, -2], 1.5))).toEqual([1.5, 3, 0]); expect(v3.add([1, 2, 1], v3.mul([1, 2, -2], 1.5))).toEqual([2.5, 5, -2]);
  });
  it('replies', () => checkReplies({
    leg: (['', 'every', 'one', 'none'] as const).flatMap((g) => [s.legReply(g, false), s.legReply(g, true)]),
    shift: (['', 'tilt', 'move', 'both'] as const).flatMap((g) => [s.shiftReply(g, false), s.shiftReply(g, true)]),
    fly: (['', 'stay', 'four', 'six'] as const).flatMap((g) => [s.flyReply(g, false), s.flyReply(g, true)]),
  }));
});
