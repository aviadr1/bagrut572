import { describe, expect, it } from 'vitest';
import { linePlane, v3 } from '../src/lib/plot/math';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/vectors/04-relations-and-angles.story';

const deg = (r: number) => (r * 180) / Math.PI;
describe('missing each other in space', () => {
  it('two coordinates can be matched, three never', () => {
    expect(s.equal(2, 1)).toEqual([true, true, false]); expect(s.bead(s.L1, 2)).toEqual([2, 2, 2]); expect(s.bead(s.L2, 1)).toEqual([2, 2, 1]); expect(s.equal(3.5, 2)).toEqual([false, false, false]);
    const n = v3.cross(s.L1.u, s.L2.u); expect(v3.dot(v3.sub(s.L2.a, s.L1.a), n)).not.toBe(0);
    expect(s.equal(1, 2)).toEqual([true, false, true]); expect(s.equal(1, 0.5)).toEqual([false, true, true]);
  });
  it('angle with the floor, both arrows', () => { for (const d of [0, 30, 70, 90]) { const r = (d * Math.PI) / 180; const got = deg(Math.asin(Math.abs(Math.cos(r)))); expect(s.withFloor(d)).toBeCloseTo(got, 9); expect(s.withFloor(180 - d)).toBeCloseTo(got, 9); } });
  it('the ray leaves in the opposite direction, and obeys the law of reflection', () => {
    for (const d of [20, 40, 65]) { const { dirs, floor, wall, from, out } = s.path(d); expect(dirs[2]!.x).toBeCloseTo(-dirs[0]!.x, 12); expect(dirs[2]!.y).toBeCloseTo(-dirs[0]!.y, 12); expect((wall.y - floor.y) / (floor.x - wall.x)).toBeCloseTo(from.y / (from.x - floor.x), 9); expect((out.y - wall.y) / out.x).toBeCloseTo(from.y / (from.x - floor.x), 9); }
  });
  it('the moon: there and back in about 2.5 s', () => { expect((2 * 384400) / 299792).toBeGreaterThan(2.5); expect((2 * 384400) / 299792).toBeLessThan(2.6); });
  it('self-check', () => { const a = linePlane([0, 0, 0], [1, 0, 1], [0, 0, 1], -5); const b = linePlane([0, 0, 0], [1, 0, 3], [0, 0, 1], -5); expect(a.kind === 'meet' && a.angle).toBeCloseTo(45, 9); expect(b.kind === 'meet' && b.angle).toBeCloseTo(71.6, 1); expect(90 - 71.565).toBeCloseTo(18.4, 1); });
  it('replies', () => checkReplies({
    beads: (['', 'one', 'two', 'three'] as const).flatMap((g) => [s.beadReply(g, false), s.beadReply(g, true)]),
    pole: (['', 'd30', 'd60', 'd150'] as const).flatMap((g) => [s.poleReply(g, false), s.poleReply(g, true)]),
    mirror: (['', 'back', 'perp', 'depends'] as const).flatMap((g) => [s.mirrorReply(g, false), s.mirrorReply(g, true)]),
  }));
});
