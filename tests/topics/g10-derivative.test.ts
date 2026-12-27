import { describe, expect, it } from 'vitest';
import { EXERCISES } from '../../src/data/exercises';
import { allReplies } from '../../src/components/ideas/answer';
import { cubicCount, meets, POLYS, polyOf } from '../../src/components/sims/g10-derivative/polys';
import * as t0 from '../../src/components/ideas/g10-derivative/topic.story';
import * as t1 from '../../src/components/ideas/g10-derivative/01-rate-of-change.story';
import * as t2 from '../../src/components/ideas/g10-derivative/02-rules.story';
import * as t3 from '../../src/components/ideas/g10-derivative/03-tangent.story';
import * as t4 from '../../src/components/ideas/g10-derivative/04-investigation.story';
import * as t5 from '../../src/components/ideas/g10-derivative/05-derivative-graph.story';
import { checkReplies } from '../ideas-story';

/** Checks of this topic only. The general rules (links, formulas, quizzes) are already tested for every topic. */
describe('g10-derivative', () => {
  it('exercise ids start with the topic id', () =>
    expect(EXERCISES.filter((e) => e.topic === 'g10-derivative' && !e.id.startsWith('g10-derivative-')).map((e) => e.id)).toEqual([]));
  it('polynomials: the derivative is the slope, its zeros are right, and so is the kind', () => {
    for (const q of POLYS) {
      for (const x of [-1.3, 0.2, 0.9, 1.7]) expect((q.f(x + 1e-5) - q.f(x - 1e-5)) / 2e-5).toBeCloseTo(q.d(x), 5);
      for (const z of q.zeros) { expect(q.d(z.x)).toBeCloseTo(0, 12); const s = [q.d(z.x - 0.1), q.d(z.x + 0.1)].map(Math.sign).join(); expect({ '1,-1': 'מקסימום', '-1,1': 'מינימום', '1,1': 'לא קיצון' }[s]).toBe(z.kind); }
    }
  });
  it('number of meeting points with y=k', () => {
    for (let k = -4; k <= 4; k += 0.5) expect(meets(polyOf('cubic'), k), String(k)).toHaveLength(cubicCount(k));
    expect([-1.5, -1, -0.5, 0, 1].map((k) => meets(polyOf('quartic'), k).length)).toEqual([0, 2, 4, 3, 2]);
  });
});
describe('ideas of g10-derivative', () => {
  it('zoom', () => { expect(t0.ZOOMS.map(t0.bend).map((v) => +v.toFixed(6))).toEqual([100, 10, 1, 0.1]); checkReplies({ zoom: allReplies(['more', 'same', 'straight'], t0.zoomReply) }); });
  it('lesson 1', () => {
    expect(t1.STEPS.map(t1.meanSpeed).map((v) => +v.toFixed(6))).toEqual([25, 22.5, 20.5, 20.05]); expect(t1.added(0.1)).toBeCloseTo(2.01, 10);
    checkReplies({ fall: allReplies(['ten', 'twenty', 'twentyfive'], t1.fallReply), square: allReplies(['corner', 'one', 'two'], t1.squareReply) });
  });
  it('lesson 2', () => {
    for (const h of [0.1, 0.5, 2]) expect(t2.more(h)).toBeCloseTo((10 + h) ** 3 - 1000, 9);
    expect(t2.more(0.1)).toBeCloseTo(30.301, 9); expect(t2.bars(0.1) + t2.corner(0.1)).toBeCloseTo(0.301, 9); expect(t2.third(1)).toBe(6); expect([1.5 / 0.75, 1.8 / 0.6].map((v) => +v.toFixed(9))).toEqual([2, 3]);
    checkReplies({ cube: allReplies(['tiny', 'ten', 'thirty'], t2.cubeReply), side: allReplies(['width', 'height', 'same'], t2.sideReply), wheel: allReplies(['three', 'five', 'six'], t2.wheelReply) });
  });
  it('lesson 3', () => {
    expect(t3.PEEKS.map((x) => +(t3.cube(x) - t3.guide(x)).toFixed(6))).toEqual([0.875, 0.128, 0.031, 0.001208]);
    expect(t3.FEET.map(t3.foot)).toEqual([0.5, 1, 1.5, 2]);
    for (const a of t3.AGAIN) { const b = t3.again(a); expect(3 * a * a * (b - a) + a ** 3).toBeCloseTo(t3.cube(b), 10); }
    checkReplies({ peek: allReplies(['two', 'six', 'eight'], t3.peekReply), foot: allReplies(['zero', 'two', 'three'], t3.footReply), again: allReplies(['never', 'one', 'two'], t3.againReply) });
  });
  it('lesson 4', () => {
    for (const x of [0.4, 2, 3.3, 5, 5.7]) expect((t4.trail(x + 1e-5) - t4.trail(x - 1e-5)) / 2e-5).toBeCloseTo(t4.steep(x), 4);
    expect([1, 2, 4].map(t4.land)).toEqual([37, 32, 64]);
    const count = (k: number) => { let n = 0; for (let i = 0; i < 5060; i++) if ((t4.land(i / 1000 + 0.0003) - k) * (t4.land((i + 1) / 1000 + 0.0003) - k) < 0) n++; return n; };
    for (const k of [10, 31, 33, 36, 38, 63, 65]) expect(count(k), String(k)).toBe(t4.shores(k));
    expect(t4.LEVELS.map(t4.shores)).toEqual([3, 3, 1]); expect([20, 35, 50, 66].map(t4.islands)).toEqual([1, 2, 1, 0]);
    checkReplies({ fog: allReplies(['yes', 'no', 'unknown'], t4.fogReply), sea: allReplies(['always', 'heights', 'end'], t4.seaReply) });
  });
  it('lesson 5', () => {
    for (const t of [0.3, 2, 3.7, 4.6]) { expect((t5.way(t + 1e-5) - t5.way(t - 1e-5)) / 2e-5).toBeCloseTo(t5.speed(t), 5); expect(t5.second(t, 2.5) - t5.way(t)).toBeCloseTo(2.5, 9); }
    const clock = Array.from({ length: 21 }, (_, i) => i / 4);
    expect(clock.reduce((a, b) => (t5.way(b) > t5.way(a) ? b : a))).toBe(4); expect(clock.reduce((a, b) => (t5.speed(b) > t5.speed(a) ? b : a))).toBe(2); expect(clock.at(-1)).toBe(t5.END);
    checkReplies({ far: allReplies(['two', 'four', 'five'], t5.farReply), pair: allReplies(['same', 'gap', 'grows'], t5.pairReply) });
  });
});
