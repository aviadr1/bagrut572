import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EXERCISES } from '../../src/data/exercises';
import { allReplies } from '../../src/components/ideas/answer';
import * as t0 from '../../src/components/ideas/g10-extremum/topic.story';
import * as t1 from '../../src/components/ideas/g10-extremum/01-method.story';
import * as t2 from '../../src/components/ideas/g10-extremum/02-geometry.story';
import * as t3 from '../../src/components/ideas/g10-extremum/03-on-graphs.story';
import * as t4 from '../../src/components/ideas/g10-extremum/04-with-roots.story';
import { checkReplies } from '../ideas-story';

const page = (id: string) => readFileSync(`src/content/ideas/g10-extremum${id}.mdx`, 'utf8');
const r = (n: number, d = 2) => Number(n.toFixed(d));
/** x of the best value on a fine grid, found without any derivative. */
const argBest = (f: (x: number) => number, a: number, b: number, sign: 1 | -1) => { let at = a; for (let i = 0; i <= 20000; i++) { const x = a + ((b - a) * i) / 20000; if (sign * f(x) > sign * f(at)) at = x; } return at; };

/** Checks of this topic only. The general rules (links, formulas, quizzes) are already tested for every topic. */
describe('g10-extremum', () => {
  it('exercise ids start with the topic id', () =>
    expect(EXERCISES.filter((e) => e.topic === 'g10-extremum' && !e.id.startsWith('g10-extremum-')).map((e) => e.id)).toEqual([]));
});
describe('ideas of g10-extremum', () => {
  it('opener: one more tree', () => {
    expect(t0.ROWS.map(t0.total)).toEqual([600, 750, 800, 750, 600]); expect(argBest(t0.total, 0, 20, 1)).toBeCloseTo(10, 6);
    for (let x = 0; x < 20; x++) expect(t0.total(x + 1) - t0.total(x)).toBe(t0.brings(x) - t0.takes(x));
    expect([t0.brings(0), t0.takes(0), t0.brings(10), t0.takes(10), t0.total(10) - t0.total(9), t0.total(11) - t0.total(10)]).toEqual([58, 20, 38, 40, 2, -2]);
    expect(page('')).toContain('$58$ מול $20$'); expect(page('')).toContain('$38$ מול $40$');
    checkReplies({ tree: allReplies(['none', 'ten', 'many'], t0.treeReply) });
  });
  it('lesson 1: two cuts, and a limited range', () => {
    expect(t1.LEVELS.map(t1.cut)).toEqual([1, 2, 3, 4, 5, null]); for (const k of [9, 13, 24.5]) expect(t1.prod(t1.cut(k)!)).toBeCloseTo(k, 9);
    for (let m = 1; m <= 9; m++) { expect(argBest(t1.prod, 0, m, 1)).toBeCloseTo(t1.best(m), 3); expect((t1.prod(m + 1e-5) - t1.prod(m - 1e-5)) / 2e-5).toBeCloseTo(t1.slope(m), 5); }
    expect([t1.prod(3), t1.prod(1.5), t1.slope(3), t1.slope(4), t1.slope(6), argBest(t1.prod, 7, 9, 1), t1.prod(7), t1.prod(9)]).toEqual([21, 12.75, 4, 2, -2, 7, 21, 9]);
    checkReplies({ merge: allReplies(['apart', 'two', 'merge'], t1.mergeReply), limit: allReplies(['five', 'three', 'mid'], t1.limitReply) });
  });
  it('lesson 2: rope at the shore, and other shapes', () => {
    expect(t2.DEPTHS.map(t2.land)).toEqual([18, 42, 50, 42, 18]); expect(argBest(t2.land, 0, 10, 1)).toBeCloseTo(5, 6); expect(t2.land(6.5)).toBe(45.5);
    expect(t2.SHAPES.map(([s]) => r(t2.areaOf(s)))).toEqual([19.25, 25, 28.87, 31.1, 31.83]);
    for (const [s] of t2.SHAPES) if (s !== 'circle') { const n = Number(s), side = 2 * t2.reach(s) * Math.sin(Math.PI / n); expect(n * side).toBeCloseTo(20, 9); expect((n / 2) * t2.reach(s) ** 2 * Math.sin((2 * Math.PI) / n)).toBeCloseTo(t2.areaOf(s), 9); }
    expect(argBest((x) => x * (12 - 2 * x), 0, 6, 1)).toBeCloseTo(3, 6);
    checkReplies({ shore: allReplies(['square', 'wide', 'deep'], t2.shoreReply), round: allReplies(['same', 'square', 'circle'], t2.roundReply) });
  });
  it('lesson 3: two cars, and a rising line', () => {
    expect(argBest(t3.gap, 0, 3.4, 1)).toBeCloseTo(2, 3); expect([t3.gap(2), t3.racerSpeed(2), r(t3.gap(3.2)), r(t3.gap(1.7))]).toEqual([16, 12, 5.63, 15.49]); expect(t3.gap(t3.MEET)).toBeCloseTo(0, 9); expect(r(t3.MEET)).toBe(3.46);
    for (const k of t3.LIFTS) { expect(argBest((x) => t3.room(x, k), -3, 3, -1)).toBeCloseTo(1, 3); expect(t3.POSTS.map((x) => t3.room(x, k))).toEqual([3 - k, 2 - k, 3 - k]); }
    expect(argBest((x) => 6 * x - x * x, 0, 6, 1)).toBeCloseTo(3, 6);
    checkReplies({ car: allReplies(['half', 'equal', 'late'], t3.carReply), touch: allReplies(['low', 'short', 'both'], t3.touchReply) });
  });
  it('lesson 4: lifeguard, and the nearest point', () => {
    expect(argBest(t4.time, 0, 20, -1)).toBeCloseTo(9, 3); expect([t4.time(9), t4.time(0), t4.time(20), t4.swim(9)].map((v) => r(v))).toEqual([7.2, 8, 7.77, 15]);
    expect(argBest(t4.d, 0, 5, -1)).toBeCloseTo(2, 3); expect([t4.d(2), t4.d2(2), r(t4.d(2.5)), t4.d(0)]).toEqual([1.5, 2.25, 1.58, 2.5]);
    expect(argBest((x) => (x - 4.5) ** 2 + x, 0, 9, -1)).toBeCloseTo(4, 3); expect((4 - 4.5) ** 2 + 4).toBe(4.25); expect(r(Math.sqrt(4.25))).toBe(2.06);
    checkReplies({ swim: allReplies(['straight', 'between', 'full'], t4.swimReply), near: allReplies(['above', 'left', 'start'], t4.nearReply) });
  });
});
