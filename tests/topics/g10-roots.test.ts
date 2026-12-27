import { describe, expect, it } from 'vitest';
import { EXERCISES } from '../../src/data/exercises';
import { allReplies } from '../../src/components/ideas/answer';
import * as t from '../../src/components/ideas/g10-roots/topic.story';
import * as a from '../../src/components/ideas/g10-roots/01-meet-root.story';
import * as b from '../../src/components/ideas/g10-roots/02-equations.story';
import * as c from '../../src/components/ideas/g10-roots/03-derivative.story';
import * as d from '../../src/components/ideas/g10-roots/04-investigation.story';
import { checkReplies } from '../ideas-story';

/** Checks of this topic only. The general rules (links, formulas, quizzes) are already tested for every topic. */
describe('g10-roots', () => {
  it('exercise ids start with the topic id', () =>
    expect(EXERCISES.filter((e) => e.topic === 'g10-roots' && !e.id.startsWith('g10-roots-')).map((e) => e.id)).toEqual([]));
});
describe('g10-roots: idea of the topic', () => {
  it('numbers', () => {
    expect(t.LENGTHS.map(t.swing)).toEqual([1, 2, 3, 4]); expect(t.swing(2).toFixed(2)).toBe('2.83'); expect(t.swing(3).toFixed(2)).toBe('3.46');
    expect((2 * Math.PI) / Math.sqrt(9.81)).toBeCloseTo(2.006, 3);
  });
  it('replies', () => checkReplies({ swing: allReplies(['two', 'three', 'four'], t.swingReply) }));
});
describe('g10-roots/01-meet-root', () => {
  it('numbers', () => {
    expect([-7, 8, 9, 10].map(a.inside)).toEqual([16, 1, 0, -1]); expect(a.LEVELS.map(a.gap)).toEqual([0, 0, 0, 2, 4, 6]);
  });
  it('replies', () => checkReplies({ side: allReplies(['sixteenth', 'eighth', 'half'], a.sideReply), gate: allReplies(['zero', 'nine', 'never'], a.gateReply), sink: allReplies(['below', 'axis', 'torn'], a.sinkReply) }));
});
describe('g10-roots/02-equations', () => {
  it('numbers', () => {
    expect(b.PLACES.map(b.state)).toEqual(['none', 'opposite', 'equal']); expect(b.LINES.map((k) => b.meets(k).length)).toEqual([1, 2, 1, 0]); expect(b.meets(0)).toEqual([0, 1]); expect(b.meets(0.25)).toEqual([0.25]);
  });
  it('replies', () => checkReplies({ ghost: allReplies(['one', 'two', 'moves'], b.ghostReply), line: allReplies(['down', 'same', 'jump'], b.lineReply) }));
});
describe('g10-roots/03-derivative', () => {
  it('numbers', () => {
    expect(c.grow(10)).toBeCloseTo(0.0499, 4); expect(c.strip(10)).toBe(0.05); for (const s of c.SIDES) expect(c.grow(s)).toBeLessThan(c.strip(s));
    expect([0, 1, 2, 3, 4, 5].map(c.slope)).toEqual([0.5, 1, 2, 4, 8, 16]);
  });
  it('replies', () => checkReplies({ grow: allReplies(['one', 'tenth', 'twentieth'], c.growReply), end: allReplies(['zero', 'settle', 'free'], c.endReply) }));
});
describe('g10-roots/04-investigation', () => {
  it('numbers', () => {
    expect(d.MARKS.map(d.height)).toEqual([4, 0, 1]); expect(d.slope(4)).toBe(0); expect(d.slope(9)).toBeCloseTo(1 / 3); expect(d.slope(1)).toBe(-1);
    expect([2, 4, 6].map(d.under)).toEqual([0, -4, 0]);
  });
  it('replies', () => checkReplies({ trail: allReplies(['one', 'two', 'three'], d.trailReply), top: allReplies(['min', 'max', 'none'], d.topReply) }));
});
