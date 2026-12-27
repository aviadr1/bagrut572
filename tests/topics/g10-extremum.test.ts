import { describe, expect, it } from 'vitest';
import { EXERCISES } from '../../src/data/exercises';

/** Checks of this topic only. The general rules (links, formulas, quizzes) are already tested for every topic. */
describe('g10-extremum', () => {
  it('exercise ids start with the topic id', () =>
    expect(EXERCISES.filter((e) => e.topic === 'g10-extremum' && !e.id.startsWith('g10-extremum-')).map((e) => e.id)).toEqual([]));
});
