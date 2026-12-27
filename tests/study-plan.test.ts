import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildSchedule, describeCoverage, finishedUnits, parseSavedPlan, planStatus, planStudy, replan, TOPIC_QUESTIONS, type CatalogUnit, type PlanUnit } from '../src/components/study/StudyPlan';
import type { TopicId } from '../src/data/curriculum';
import { courseById, topicsOf } from '../src/data/courses';
import { LESSON_NEEDS } from '../src/data/lesson-needs';
import { askedAbout, bagrutForTopic, examWeight, yearWeight } from '../src/lib/bagrut-links';
import { othersForTopic } from '../src/data/exam-questions-other';
import { saveGuided } from '../src/lib/interactive-progress';
import { saveQuiz, setLessonDone } from '../src/lib/progress';
import { EXAM_MAP } from '../src/data/exam-map';
import { stateOf } from '../src/lib/unit-state';
import { EXERCISES } from '../src/data/exercises';

/** The plan is for exam 572. */
const TOPICS = topicsOf(courseById('572')!);
import { REAL_QUESTIONS } from '../src/data/exam-questions';
import { estimateUnitTime, unitTime } from '../src/lib/unit-time';

const lesson = (topicId: TopicId, name: string, units: number): PlanUnit[] =>
  Array.from({ length: units }, (_, i) => ({ id: `${topicId}/${name}/${i + 1}`, title: '', minutes: 30, core: 30, full: 90, coreExercises: 3, exercises: 9, coreExam: false, asked: 10 - Number(name), weight: 1, lessonId: `${topicId}/${name}`, lessonTitle: '', topicId, quiz: 3 }));
/** complex 7 lessons, complex-sequences 4, growth 1: as on the site. */
const units = [...Array.from({ length: 7 }, (_, i) => lesson('complex', `0${i + 1}`, 6)).flat(), ...Array.from({ length: 4 }, (_, i) => lesson('complex-sequences', `0${i + 1}`, 5)).flat(), ...lesson('growth', '01', 8)];

describe('the time of a unit', () => {
  it('counts every step of the unit page', () => {
    const t = estimateUnitTime({ read: 8, video: { minutes: 12, start: 120 }, guided: 7, practice: [{ level: 1, parts: 3 }, { level: 2, parts: 2 }, { level: 3, parts: 2 }], quiz: 4 });
    expect(t).toEqual({ full: 8 + 10 + 7 + 6 + 8 + 12 + 8, core: 8 + 6 + 8 + 8, coreExercises: 2, exercises: 3, coreExam: false });
  });
  it('has one whole exam question in the core of a closing unit, and nothing for what is absent', () => {
    const practice = [{ level: 1, parts: 2 }, { level: 4, parts: 4 }, { level: 4, parts: 5 }] as const;
    expect(estimateUnitTime({ read: 5, practice: [...practice], quiz: 0, closing: true })).toEqual({ full: 99, core: 45, coreExercises: 1, exercises: 3, coreExam: true });
    expect(estimateUnitTime({ read: 5, practice: [...practice], quiz: 0 }).core).toBe(9);
    expect(estimateUnitTime({ read: 5, practice: [], quiz: 0, closing: true })).toEqual({ full: 5, core: 5, coreExercises: 0, exercises: 0, coreExam: false });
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

const SITE = Object.fromEntries(await Promise.all(TOPICS.map(async (t) => [t.id, await Promise.all(t.lessons.flatMap((lessonId) =>
  readdirSync(`src/content/lessons/${lessonId}`).filter((f) => f.endsWith('.mdx')).sort().map(async (f): Promise<CatalogUnit> => {
    const id = `${lessonId}/${f.slice(0, -4)}`;
    const front = readFileSync(`src/content/lessons/${id}.mdx`, 'utf8'), number = (key: string) => Number(front.match(new RegExp(`^${key}: (\\d+)`, 'm'))![1]);
    return { id, title: '', lessonId, lessonTitle: '', topicId: t.id, quiz: 3, asked: askedAbout(lessonId), weight: examWeight(id), ...(await unitTime(id, number('minutes'), number('level'))) };
  })))]))) as Record<TopicId, CatalogUnit[]>;

describe('exam questions in the plan', () => {
  /** The units of the site, in the order of the page, with the real estimate. */
  const unitsFor = (topics: TopicId[]) => TOPICS.filter((t) => topics.includes(t.id)).flatMap((t) => SITE[t.id]);
  const questionsOf = (t: TopicId): { id: string; exam: string; n: number; parts: string[][]; weight: number }[] => [...bagrutForTopic(t), ...othersForTopic(t)].map((q) => ({ id: q.id, exam: q.exam, n: q.n, parts: q.parts.map((p) => p.units), weight: yearWeight(q.year) }));
  const pool = Object.fromEntries(TOPICS.map((t) => [t.id, questionsOf(t.id)])) as never;
  const A: TopicId[] = ['analytic', 'vectors', 'space', 'complex', 'complex-sequences'];
  const pairs = A.flatMap((a, i) => A.slice(i + 1).map((b): TopicId[] => [a, b, 'exp-log']));
  /** Question numbers in the 572 paper. The solids of other papers stand for question 2. */
  const numbers = (plan: ReturnType<typeof buildSchedule>) => plan.flatMap((d) => (!d.bagrut ? [] : /^5[78]2$/.test(d.bagrut.exam) ? [d.bagrut.n] : questionsOf('space').some((q) => q.id === d.bagrut!.id) ? [2] : [0]));
  const planOf = (topics: TopicId[], days: number, minutesPerDay = 60, showAllUnits = false) => { const p = planStudy(unitsFor(topics), { days, minutesPerDay, showAllUnits, topics }, pool); return { ...p, chosen: p.units, plan: p.schedule }; };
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
  it.each(cases.filter((c) => c.days >= 14))('$name: no exam question number comes again before the others, and both chapters are there', ({ topics, days }) => {
    const n = numbers(planOf(topics, days, 240).plan);
    const all = new Set(topics.flatMap((t) => TOPIC_QUESTIONS[t]!)).size;
    expect(new Set(n.slice(0, all)).size, n.join()).toBe(Math.min(n.length, all));
    expect(n.some((x) => x <= 3) && n.some((x) => x >= 4), n.join()).toBe(true);
  });
  it.each(cases)('$name: a question between units is one the student learned all of', ({ topics, days }) => {
    for (const minutes of [60, 120, 240]) planOf(topics, days, minutes).plan.forEach((d, i, plan) => {
      if (d.bagrut && plan.slice(i).some((x) => x.units.length > 0) && days > 1) expect(d.beyond, `${minutes} minutes, day ${i + 1}`).toBe(false);
    });
  });
  it.each(cases.filter((c) => c.days >= 3))('$name: the last day has no new units, and no day is longer than the student has', ({ topics, days }) => {
    for (const minutes of [30, 60, 120, 240]) {
      const { plan, mode } = planOf(topics, days, minutes);
      expect(plan.at(-1)!.units).toEqual([]);
      expect(plan.at(-1)!.bagrut).not.toBeNull();
      // Only a single task can be longer than the day.
      for (const d of plan) if (d.units.length + (d.bagrut ? 1 : 0) > 1) expect(d.totalMinutes, `${minutes} minutes, day ${d.dayNumber}`).toBeLessThanOrEqual(minutes);
      if (mode === 'part') expect(plan.slice(0, -Math.max(1, Math.floor(days / 7))).reduce((s, d) => s + d.totalMinutes, 0) / (minutes * (days - Math.max(1, Math.floor(days / 7)))), `${minutes}: time in use`).toBeGreaterThan(0.6);
    }
  });
  it('takes a unit after the ones before it and after what its lesson leans on', () => {
    for (const { topics, days } of cases) for (const minutes of [60, 120]) {
      const { chosen, mode } = planOf(topics, days, minutes);
      if (mode !== 'part') continue;
      const ids = new Set(chosen.map((u) => u.id)), all = unitsFor(topics);
      const isClosing = (u: CatalogUnit) => all.filter((x) => x.lessonId === u.lessonId).at(-1) === u;
      for (const u of chosen) {
        const before = all.filter((x) => (x.lessonId === u.lessonId && x.id < u.id) || ((LESSON_NEEDS[u.lessonId] ?? []).includes(x.lessonId) && !isClosing(x)));
        for (const x of before) expect(ids.has(x.id), `${topics} ${days}: ${u.id} without ${x.id}`).toBe(true);
      }
    }
  }, 60_000);
  it('knows real lessons only, and each leans on lessons of the site', () => {
    const ids = TOPICS.flatMap((t) => t.lessons);
    for (const [id, needs] of Object.entries(LESSON_NEEDS)) for (const x of [id, ...needs]) expect(ids).toContain(x);
  });
  describe.each([8, 15, 31].flatMap((days) => [60, 90, 120, 240].map((minutes) => ({ days, minutes }))))('of analytic, vectors and exp-log in $days days of $minutes minutes', ({ days, minutes }) => {
    const topics: TopicId[] = ['analytic', 'vectors', 'exp-log'];
    const { chosen, plan, bothChapters } = planOf(topics, days, minutes);
    const ids = new Set(chosen.map((u) => u.id));
    const learned = (list: string[]) => list.every((u) => ids.has(u));
    /** The share of all the parts of a question number that the plan teaches. */
    const share = (n: number) => {
      const parts = REAL_QUESTIONS.filter((q) => q.n === n && topics.includes(q.topic)).flatMap((q) => q.parts);
      return parts.filter((p) => learned(p.units)).length / parts.length;
    };
    it('has an exam question in the core of every closing unit, and counts its time', () => {
      for (const u of chosen) if (EXERCISES.some((e) => e.unit === u.id && e.level === 4) && u.id.match(/combined|exam|bagrut/)) {
        expect(u.coreExam, u.id).toBe(true);
        expect(u.minutes, u.id).toBeGreaterThanOrEqual(30);
      }
    });
    it('teaches something of both chapters, and three questions when there is time', () => {
      const both = Math.max(share(1), share(2)) > 0.1 && Math.max(share(4), share(5)) > 0.1;
      // 8 hours are too few for both, and then the page says so.
      if (days * minutes > 480) expect(both).toBe(true);
      else expect(bothChapters).toBe(false);
      if (days * minutes >= 1350) expect([1, 2, 4, 5].filter((n) => share(n) > 0.25).length).toBeGreaterThanOrEqual(3);
    });
    it('has the hyperbola, that was never asked, only when all the asked units are in', () => {
      for (const more of [0, 30]) {
        const list = planOf(topics, days, minutes + more).chosen;
        if (list.some((u) => u.asked === 0)) expect(list.filter((u) => u.asked > 0)).toHaveLength(unitsFor(topics).filter((u) => u.asked > 0).length);
      }
    });
    it('keeps to the time', () => {
      for (const d of plan) if (d.units.length + (d.bagrut ? 1 : 0) > 1) expect(d.totalMinutes).toBeLessThanOrEqual(minutes);
    });
  });
  it('gives the time of a known lesson to others, and counts it for the questions', () => {
    const topics: TopicId[] = ['analytic', 'exp-log'], all = unitsFor(topics);
    const known = all.filter((u) => u.lessonId === 'exp-log/01-exponential' || u.lessonId === 'exp-log/02-logarithmic').map((u) => u.id);
    const options = { days: 15, minutesPerDay: 60, showAllUnits: false, topics };
    const before = planStudy(all, options, pool), after = planStudy(all.filter((u) => !known.includes(u.id)), { ...options, settled: known }, pool);
    expect(after.units.some((u) => known.includes(u.id))).toBe(false);
    expect(after.units.filter((u) => !before.units.some((x) => x.id === u.id)).length).toBeGreaterThan(5);
    expect(after.units.some((u) => u.lessonId === 'exp-log/03-investigation')).toBe(true);
  });
  it('says how much time would be enough, and that much is enough', () => {
    const topics: TopicId[] = ['analytic', 'vectors', 'exp-log'];
    const short = planOf(topics, 14);
    expect(short.mode).toBe('part');
    expect(short.chosen.length).toBeLessThan(unitsFor(topics).length);
    expect(short.coreNeeds).toBeGreaterThan(60);
    expect(planOf(topics, 14, short.coreNeeds)).toMatchObject({ mode: 'core', coreNeeds: short.coreNeeds });
    expect(planOf(topics, 14, short.coreNeeds).chosen).toHaveLength(unitsFor(topics).length);
    expect(planOf(topics, 3)).toMatchObject({ coreNeeds: 0, allNeeds: 0 });
    expect(planOf(topics, 90, 240).mode).toBe('all');
  });
  it('shows all the units when asked to, with their real time', () => {
    const { plan, chosen } = planOf(['analytic', 'vectors', 'exp-log'], 7, 60, true);
    expect(chosen).toHaveLength(unitsFor(['analytic', 'vectors', 'exp-log']).length);
    expect(Math.max(...plan.map((d) => d.totalMinutes))).toBeGreaterThan(60);
  });
  it('do not repeat a number that was solved before the plan was divided again', () => {
    const topics: TopicId[] = ['complex', 'exp-log'];
    const solved = questionsOf('complex')[0].id;
    expect(numbers(buildSchedule([], 2, topics, pool, '', [`bagrut:${solved}`])).every((x) => x >= 4)).toBe(true);
  });
});

it('keeps the lessons marked as known', () => {
  expect(parseSavedPlan('{"known":["growth/01-models",3]}', '2027-01-01').known).toEqual(['growth/01-models']);
  expect(parseSavedPlan('{}', '2027-01-01').known).toEqual([]);
});

it('keeps the time a day, and gives an old plan one hour', () => {
  expect(parseSavedPlan('{"minutesPerDay":120}', '2027-01-01').minutesPerDay).toBe(120);
  expect(parseSavedPlan('{"minutesPerDay":-5}', '2027-01-01').minutesPerDay).toBe(60);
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
    const [a, b, c, d] = units, catalog = [a, b, { ...c, quiz: 0 }, d];
    setLessonDone(a.id, true); setLessonDone(c.id, true);
    saveGuided(b.id, { at: 4, done: 1 });
    expect([...finishedUnits(catalog)]).toEqual([c.id]);
    saveQuiz(a.id, 100); saveQuiz(b.id, 100);
    expect(finishedUnits(catalog).size).toBe(3);
    // Passed, not read: the test alone is enough, here and on the unit pages. A failed one is not.
    saveQuiz(d.id, 0);
    expect(finishedUnits(catalog).has(d.id)).toBe(false);
    saveQuiz(d.id, 100);
    expect(finishedUnits(catalog).has(d.id)).toBe(true);
    expect(stateOf({ id: d.id, title: '', practice: [], quiz: 3 })).toMatchObject({ read: false, learned: false, passed: true, done: true });
  });
});
