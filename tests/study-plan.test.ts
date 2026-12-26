import { describe, expect, it } from 'vitest';
import { buildSchedule, describeCoverage, parseSavedPlan, planStatus, replan, selectUnitsForBudget, TOPIC_QUESTIONS, type CatalogUnit } from '../src/components/study/StudyPlan';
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

describe('dates', () => {
  const none = {} as never;
  const plan = { ...parseSavedPlan(null, '2027-01-01'), days: 10, examDate: '2027-01-11' };
  const saved = JSON.stringify(plan);
  const labels = (p: typeof plan) => buildSchedule(units.slice(0, 20), p.days, [], none, p.startDate).map((d) => d.dateLabel);

  it('do not move when the plan is opened again', () => {
    const later = parseSavedPlan(saved, '2027-01-06');
    expect(planStatus(later, '2027-01-06')).toEqual({ dayIndex: 5, daysLeft: 5, phase: 'active' });
    expect(labels(later)).toEqual(['1.1', '2.1', '3.1', '4.1', '5.1', '6.1', '7.1', '8.1', '9.1', '10.1']);
  });
  it('are recovered for a plan saved without a start date', () => {
    const { startDate: _, settled: __, ...old } = plan;
    expect(parseSavedPlan(JSON.stringify(old), '2027-01-06').startDate).toBe('2027-01-01');
    expect(parseSavedPlan(JSON.stringify({ ...old, examDate: '' }), '2027-01-06')).toMatchObject({ startDate: '2027-01-06', days: 10 });
  });
  it('know the exam day, a past exam and a finished plan', () => {
    expect(planStatus(plan, '2027-01-11').phase).toBe('exam-today');
    expect(planStatus(plan, '2027-01-13').phase).toBe('exam-passed');
    expect(planStatus({ ...plan, examDate: '' }, '2027-01-10')).toMatchObject({ daysLeft: 1, phase: 'active' });
    expect(planStatus({ ...plan, examDate: '' }, '2027-01-11').phase).toBe('ended');
    expect(planStatus({ ...plan, examDate: '2027-01-20' }, '2027-01-11')).toMatchObject({ daysLeft: 9, phase: 'ended' });
  });
  it('after missed days, spread what is left up to the exam and not past it', () => {
    const next = replan(plan, '2027-01-06', ['complex/01/1']);
    expect(next).toMatchObject({ startDate: '2027-01-06', days: 5, settled: ['complex/01/1'] });
    expect(labels(next).at(-1)).toBe('10.1');
    expect(replan(plan, '2027-01-13', [])).toEqual(plan);
  });
  it('survive a change of the clock and damaged data', () => {
    expect(planStatus({ days: 30, startDate: '2027-03-20', examDate: '' }, '2027-03-30').dayIndex).toBe(10);
    expect(parseSavedPlan('{"startDate":"2027-02-31","examDate":"x","settled":5}', '2027-01-06')).toMatchObject({ startDate: '2027-01-06', examDate: '', settled: [] });
    expect(parseSavedPlan('{"startDate":"2028-01-01"}', '2027-01-06').startDate).toBe('2027-01-06');
    expect(parseSavedPlan('not json', '2027-01-06')).toMatchObject({ days: 14, startDate: '2027-01-06' });
  });
});

describe('exam questions in the plan', () => {
  const topics: TopicId[] = ['complex', 'complex-sequences', 'growth'];
  const pool = Object.fromEntries(topics.map((t) => [t, Array.from({ length: 12 }, (_, i) => ({ id: `${t}-${i}`, sittingLabel: '', exam: '572', n: 3, examUrl: '', solutionUrl: '' }))])) as never;
  const planOf = (days: number) => buildSchedule(selectUnitsForBudget(units, days, false).units, days, topics, pool);

  it.each([1, 2, 3, 7, 10, 14, 30])('in %i days come only after all the units of their topic, and no unit is lost', (days) => {
    const plan = planOf(days);
    expect(plan.flatMap((d) => d.units)).toEqual(selectUnitsForBudget(units, days, false).units);
    plan.forEach((day, i) => {
      if (!day.bagrut) return;
      const topic = day.bagrut.id.replace(/-\d+$/, '');
      expect(plan.slice(i + 1).flatMap((d) => d.units).filter((u) => u.topicId === topic), `day ${i + 1}`).toEqual([]);
    });
  });
  it.each([3, 7, 10, 14])('leave the last of %i days without new units and not the heaviest', (days) => {
    const plan = planOf(days), last = plan.at(-1)!;
    expect(last.units).toEqual([]);
    expect(last.bagrut).not.toBeNull();
    expect(Math.max(...plan.map((d) => d.totalMinutes))).toBeLessThanOrEqual(75);
    expect(last.totalMinutes).toBeLessThanOrEqual(Math.max(...plan.slice(0, -1).map((d) => d.totalMinutes)) + 10);
  });
});
