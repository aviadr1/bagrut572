import { describe, expect, it } from 'vitest';
import { buildSchedule, describeCoverage, selectUnitsForBudget, TOPIC_QUESTIONS, type CatalogUnit } from '../src/components/study/StudyPlan';
import type { TopicId } from '../src/data/curriculum';
import { EXAM_MAP } from '../src/data/exam-map';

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

describe('exam structure', () => {
  it('says which question each topic is, as in the mapped exams', () => {
    const seen: Partial<Record<TopicId, Set<number>>> = {};
    for (const q of EXAM_MAP.flatMap((s) => s.questions)) (seen[q.topic] ??= new Set()).add(q.n);
    for (const [topic, questions] of Object.entries(TOPIC_QUESTIONS)) {
      if (topic === 'space') continue; // solids are part of the vectors question
      expect([...(seen[topic as TopicId] ?? [])].sort(), topic).toEqual(questions);
    }
  });
  it('counts complex and complex-sequences once, and growth not at all', () => {
    const c = describeCoverage(['complex', 'complex-sequences', 'growth']);
    expect(c).toMatchObject({ questions: [3], enough: false });
    expect(c.notes.join()).toContain('גדילה ודעיכה נמצאת בתוכנית');
    expect(describeCoverage(['analytic', 'vectors', 'growth']).enough).toBe(false);
    expect(describeCoverage(['analytic', 'vectors', 'complex'])).toMatchObject({ questions: [1, 2, 3], enough: false });
  });
  it('approves choices that cover 3 questions from both chapters', () => {
    expect(describeCoverage(['complex', 'exp-log'])).toMatchObject({ questions: [3, 4, 5], enough: true });
    expect(describeCoverage(['analytic', 'space', 'exp-log']).questions).toEqual([1, 2, 4, 5]);
  });
  it('gives an exam question 50 minutes', () => {
    const q = { id: 'q', sittingLabel: '', exam: '572', n: 3, examUrl: '', solutionUrl: '' };
    expect(buildSchedule([], 1, ['complex'], { complex: [q] } as never)[0].totalMinutes).toBe(50);
  });
});
