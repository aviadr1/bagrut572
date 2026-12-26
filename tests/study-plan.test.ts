import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildSchedule, describeCoverage, finishedUnits, parseSavedPlan, planStatus, replan, selectUnitsForBudget, TOPIC_QUESTIONS, type CatalogUnit } from '../src/components/study/StudyPlan';
import { TOPICS, type TopicId } from '../src/data/curriculum';
import { bagrutForTopic } from '../src/lib/bagrut-links';
import { othersForTopic } from '../src/data/exam-questions-other';
import { saveGuided } from '../src/lib/interactive-progress';
import { saveQuiz, setLessonDone } from '../src/lib/progress';
import { EXAM_MAP } from '../src/data/exam-map';

const lesson = (topicId: TopicId, name: string, units: number): CatalogUnit[] =>
  Array.from({ length: units }, (_, i) => ({ id: `${topicId}/${name}/${i + 1}`, title: '', minutes: 8, lessonId: `${topicId}/${name}`, lessonTitle: '', topicId, quiz: 3 }));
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
  const read = (id: string) => ({ id, minutes: Number(readFileSync(`src/content/lessons/${id}.mdx`, 'utf8').match(/^minutes: (\d+)/m)![1]) });
  /** The units of the site, in the order of the page. */
  const unitsFor = (topics: TopicId[]) => TOPICS.filter((t) => topics.includes(t.id)).flatMap((t) => t.lessons.flatMap((lessonId) =>
    readdirSync(`src/content/lessons/${lessonId}`).filter((f) => f.endsWith('.mdx')).sort().map((f): CatalogUnit => ({ ...read(`${lessonId}/${f.slice(0, -4)}`), title: '', lessonId, lessonTitle: '', topicId: t.id, quiz: 3 }))));
  const questionsOf = (t: TopicId): { id: string; exam: string; n: number }[] => [...bagrutForTopic(t), ...othersForTopic(t)].slice(0, 12); // as in plan.astro
  const pool = Object.fromEntries(TOPICS.map((t) => [t.id, questionsOf(t.id)])) as never;
  const A: TopicId[] = ['analytic', 'vectors', 'space', 'complex', 'complex-sequences'];
  const pairs = A.flatMap((a, i) => A.slice(i + 1).map((b): TopicId[] => [a, b, 'exp-log']));
  /** Question numbers in the 572 paper. The solids of other papers stand for question 2. */
  const numbers = (plan: ReturnType<typeof buildSchedule>) => plan.flatMap((d) => (!d.bagrut ? [] : /^5[78]2$/.test(d.bagrut.exam) ? [d.bagrut.n] : questionsOf('space').some((q) => q.id === d.bagrut!.id) ? [2] : [0]));
  const planOf = (topics: TopicId[], days: number) => { const chosen = selectUnitsForBudget(unitsFor(topics), days, false).units; return { chosen, plan: buildSchedule(chosen, days, topics, pool) }; };
  const cases = pairs.flatMap((topics) => [1, 2, 3, 5, 7, 10, 14, 30].map((days) => ({ topics, days, name: `${topics.join(' + ')}, ${days} days` })));

  it.each(cases)('$name: only after all the units of the topic, and no unit is lost', ({ topics, days }) => {
    const { chosen, plan } = planOf(topics, days);
    expect(plan.flatMap((d) => d.units)).toEqual(chosen);
    plan.forEach((day, i) => {
      if (!day.bagrut) return;
      const id = day.bagrut.id, from = topics.filter((t) => questionsOf(t).some((q) => q.id === id));
      const later = plan.slice(i + 1).flatMap((d) => d.units);
      expect(from.some((t) => !later.some((u) => u.topicId === t)), `day ${i + 1}`).toBe(true);
    });
  });
  it.each(cases.filter((c) => c.days >= 7))('$name: no exam question number comes again before the others, and both chapters are there', ({ topics, days }) => {
    const n = numbers(planOf(topics, days).plan);
    const all = new Set(topics.flatMap((t) => TOPIC_QUESTIONS[t]!)).size;
    expect(new Set(n.slice(0, all)).size, n.join()).toBe(Math.min(n.length, all));
    expect(n.some((x) => x <= 3) && n.some((x) => x >= 4), n.join()).toBe(true);
  });
  it.each(cases.filter((c) => c.days >= 3))('$name: the last day has no new units, and no day is overloaded', ({ topics, days }) => {
    const { plan } = planOf(topics, days);
    expect(plan.at(-1)!.units).toEqual([]);
    expect(plan.at(-1)!.bagrut).not.toBeNull();
    expect(Math.max(...plan.map((d) => d.totalMinutes))).toBeLessThanOrEqual(75);
  });
  it('do not repeat a number that was solved before the plan was divided again', () => {
    const topics: TopicId[] = ['complex', 'exp-log'];
    const solved = questionsOf('complex')[0].id;
    expect(numbers(buildSchedule([], 2, topics, pool, '', [`bagrut:${solved}`])).every((x) => x >= 4)).toBe(true);
  });
});

it('no topic is chosen in advance, and a saved choice is kept', () => {
  expect(parseSavedPlan(null, '2027-01-01').topics).toEqual([]);
  expect(parseSavedPlan('{"topics":["space","growth"]}', '2027-01-01').topics).toEqual(['space', 'growth']);
});

describe('a unit in the plan', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('opens on the explanation, and practice comes after everything that teaches', () => {
    const page = readFileSync('src/components/lesson/UnitView.astro', 'utf8');
    const steps = [...page.matchAll(/\{ id: '(\w+)', name:/g)].map((m) => m[1]);
    expect(steps).toEqual(['read', 'watch', 'learn', 'practice', 'quiz']);
    // The plan links to the unit without a step, so the page decides where to start.
    expect(readFileSync('src/components/study/StudyPlan.tsx', 'utf8')).not.toMatch(/\/lessons\/\$\{u\.id\}\/#/);
  });
  it('is finished after the short test, not after the first step', () => {
    const map = new Map<string, string>();
    const storage = { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string, v: string) => void map.set(k, v), removeItem: (k: string) => void map.delete(k) };
    vi.stubGlobal('window', Object.assign(new EventTarget(), { localStorage: storage }));
    vi.stubGlobal('localStorage', storage);
    const [a, b, c] = units, catalog = [a, b, { ...c, quiz: 0 }];
    setLessonDone(a.id, true); setLessonDone(c.id, true);
    saveGuided(b.id, { at: 4, done: 1 });
    expect([...finishedUnits(catalog)]).toEqual([c.id]);
    saveQuiz(a.id, 100); saveQuiz(b.id, 100);
    expect(finishedUnits(catalog).size).toBe(3);
  });
});
