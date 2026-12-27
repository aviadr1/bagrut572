import { describe, expect, it } from 'vitest';
import { EXERCISES } from '../../src/data/exercises';

/** Checks of this topic only. The general rules (links, formulas, quizzes) are already tested for every topic. */
describe('g10-statistics', () => {
  it('exercise ids start with the topic id', () =>
    expect(EXERCISES.filter((e) => e.topic === 'g10-statistics' && !e.id.startsWith('g10-statistics-')).map((e) => e.id)).toEqual([]));
});
