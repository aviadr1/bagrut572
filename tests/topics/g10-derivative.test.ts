import { describe, expect, it } from 'vitest';
import { EXERCISES } from '../../src/data/exercises';
import { allReplies } from '../../src/components/ideas/answer';
import { cubicCount, meets, POLYS, polyOf } from '../../src/components/sims/g10-derivative/polys';
import * as t0 from '../../src/components/ideas/g10-derivative/topic.story';
import * as t1 from '../../src/components/ideas/g10-derivative/01-rate-of-change.story';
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
});
