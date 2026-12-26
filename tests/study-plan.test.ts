import { describe, expect, it } from 'vitest';
import { selectUnitsForBudget, type CatalogUnit } from '../src/components/study/StudyPlan';
import type { TopicId } from '../src/data/curriculum';

const lesson = (topicId: TopicId, name: string, units: number): CatalogUnit[] =>
  Array.from({ length: units }, (_, i) => ({ id: `${topicId}/${name}/${i + 1}`, title: '', minutes: 8, lessonId: `${topicId}/${name}`, lessonTitle: '', topicId }));
/** complex 7 lessons, complex-sequences 4, growth 1: as on the site. */
const units = [...Array.from({ length: 7 }, (_, i) => lesson('complex', `0${i + 1}`, 6)).flat(), ...Array.from({ length: 4 }, (_, i) => lesson('complex-sequences', `0${i + 1}`, 5)).flat(), ...lesson('growth', '01', 8)];

describe('a short plan', () => {
  it.each([1, 2, 3, 5, 7])('of %i days never has a unit without, or before, the opening unit of its lesson', (days) => {
    const picked = selectUnitsForBudget(units, days, false).units;
    expect(picked.length).toBeGreaterThan(0);
    for (const u of picked) {
      const opening = picked.findIndex((x) => x.id === `${u.lessonId}/1`);
      expect(opening, u.id).toBeGreaterThanOrEqual(0);
      expect(opening).toBeLessThanOrEqual(picked.indexOf(u));
    }
  });
  it('of 3 days opens and closes lessons in every chosen topic, inside the budget', () => {
    const { units: picked, trimmed } = selectUnitsForBudget(units, 3, false);
    expect(trimmed).toBe(true);
    expect(picked.map((u) => u.id)).toEqual(expect.arrayContaining(['complex/01/1', 'complex/01/6', 'complex-sequences/01/1', 'complex-sequences/01/5', 'growth/01/1', 'growth/01/8']));
    expect(picked.reduce((s, u) => s + u.minutes, 0)).toBeLessThanOrEqual(96);
  });
});
