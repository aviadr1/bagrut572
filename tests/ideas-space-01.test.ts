import { describe, expect, it } from 'vitest';
import { rad, v3, type V3 } from '../src/lib/plot/math';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/space/01-angles-in-solids.story';

const angle = (a: V3, b: V3) => (Math.acos(v3.dot(a, b) / (v3.len(a) * v3.len(b))) * 180) / Math.PI;
describe('angles in solids', () => {
  it('the road, against a direct computation in space', () => {
    for (const t of [0, 30, 60, 85]) { const c = Math.cos(rad(30)); const d: V3 = [Math.sin(rad(t)), Math.cos(rad(t)) * c, Math.cos(rad(t)) * 0.5]; expect(90 - angle(d, [0, 0, 1])).toBeCloseTo(s.slope(t), 6); }
    expect(s.TURNS.map((t) => Number(s.slope(t).toFixed(1)))).toEqual([30, 25.7, 14.5, 0]); expect(s.gain(60)).toBeCloseTo(0.25, 9);
  });
  it('the rod, against a direct computation in space', () => {
    const rod: V3 = [Math.cos(rad(40)), 0, Math.sin(rad(40))]; for (const t of [0, 30, 60, 90]) expect(angle(rod, [Math.cos(rad(t)), Math.sin(rad(t)), 0])).toBeCloseTo(s.between(t), 6);
    for (let t = 5; t <= 90; t += 5) expect(s.between(t)).toBeGreaterThan(s.between(t - 5)); expect(s.between(0)).toBeCloseTo(40, 6); expect(s.between(90)).toBeCloseTo(90, 6);
  });
  it('edge and face of the pyramid', () => { for (let h = 1; h <= 7; h++) expect(s.faceAngle(h)).toBeGreaterThan(s.edgeAngle(h)); expect(s.faceAngle(4)).toBeCloseTo(53.1, 1); expect(s.edgeAngle(4)).toBeCloseTo(43.3, 1); expect((Math.atan(4 / 6) * 180) / Math.PI).toBeCloseTo(33.7, 1); expect(3 * Math.SQRT2).toBeCloseTo(4.24, 2); });
  it('replies', () => checkReplies({
    road: (['', 'same', 'half', 'third'] as const).flatMap((g) => [s.roadReply(g, false), s.roadReply(g, true)]),
    rod: (['', 'shadow', 'across', 'all'] as const).flatMap((g) => [s.rodReply(g, false), s.rodReply(g, true)]),
    steep: (['', 'edge', 'face', 'depends'] as const).flatMap((g) => [s.steepReply(g, false), s.steepReply(g, true)]),
  }));
});
