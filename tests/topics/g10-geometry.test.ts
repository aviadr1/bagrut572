import { describe, expect, it } from 'vitest';
import { EXERCISES } from '../../src/data/exercises';
import { ISSUES } from '../../src/data/topics/g10-geometry/geo';
import { PICS } from '../../src/data/topics/g10-geometry/pics';

/** Checks of this topic only. The general rules (links, formulas, quizzes) are already tested for every topic. */
const guided = import.meta.glob('../../src/data/interactive/g10-geometry/*/*.ts', { eager: true });
const mine = EXERCISES.filter((e) => e.topic === 'g10-geometry');
describe('g10-geometry', () => {
  it('exercise ids start with the topic id', () => expect(mine.filter((e) => !e.id.startsWith('g10-geometry-')).map((e) => e.id)).toEqual([]));
  it('no drawing contradicts its own marks', () => { expect(Object.keys(guided).length).toBeGreaterThan(0); expect(Object.keys(PICS).length).toBeGreaterThan(0); expect(ISSUES).toEqual([]); });
});
