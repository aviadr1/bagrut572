import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import katex from 'katex';
import { ALL_LESSONS } from '../src/data/curriculum';
import { CHAPTERS, CLASS_TESTS, TEST_GROUPS, isReady, topicsOfTest } from '../src/data/class-tests';
import { ISSUES } from '../src/data/topics/g10-geometry/geo';
import { figureProblems } from '../src/lib/figure';
import { checkAnswer } from '../src/lib/answers';
import { lessonIdOf } from '../src/lib/units';
import { CLASS_RULES } from '../src/components/practice/ClassTests';
import { RULES, clock, limit, partKey, restore, score, startExam, whyNot, type Exam } from '../src/components/practice/examState';

const questions = CLASS_TESTS.flatMap((t) => t.questions);
const five = CLASS_TESTS.filter((t) => !t.choose), year = CLASS_TESTS.filter((t) => t.choose);
const points = (q: (typeof questions)[number]) => q.parts.reduce((s, p) => s + p.points, 0);

describe('structure (docs/grade10-plan.md, "Proposed class tests")', () => {
  it('five tests and a yearly one, two versions of each', () => {
    expect(TEST_GROUPS.map((g) => g.tests.length)).toEqual([2, 2, 2, 2, 2, 2]);
    expect(new Set(CLASS_TESTS.map((t) => t.id)).size).toBe(12);
  });
  it('tests 1 to 5: 90 minutes, four questions of 25 points, all answered', () => {
    expect(five.length).toBe(10);
    for (const t of five) { expect(t.minutes).toBe(90); expect(t.questions.map(points), t.id).toEqual([25, 25, 25, 25]); }
  });
  it('yearly: three hours, eight questions of 20 points in three chapters, five answered', () => {
    for (const t of year) {
      expect([t.minutes, t.choose]).toEqual([180, 5]);
      expect(t.questions.map((q) => q.chapter).join('')).toBe('אאאבבגגג');
      expect(t.questions.map(points), t.id).toEqual(Array(8).fill(20));
    }
    expect(Object.keys(CHAPTERS).join('')).toBe('אבג');
  });
  it('every part leads to a unit that exists', () => {
    for (const q of questions) for (const p of q.parts) {
      expect(existsSync(`src/content/lessons/${p.review}.mdx`), `${q.id}: ${p.review}`).toBe(true);
      expect(ALL_LESSONS).toContain(lessonIdOf(p.review!));
    }
  });
  it('every lesson of the grade stands under one test', () => {
    const listed = TEST_GROUPS.flatMap((g) => g.lessons);
    expect([...listed].sort()).toEqual(ALL_LESSONS.filter((l) => l.startsWith('g10-')).sort());
  });
  it('a test uses only lessons that were taught before it', () => {
    const seen = new Set<string>();
    for (const g of TEST_GROUPS) {
      g.lessons.forEach((l) => seen.add(l));
      for (const t of g.tests) for (const q of t.questions) for (const p of q.parts) expect(seen, `${q.id}: ${p.review}`).toContain(lessonIdOf(p.review!));
    }
  });
  it('knows which topics a test needs', () => {
    for (const t of CLASS_TESTS) { expect(topicsOfTest(t).length).toBeGreaterThan(0); expect(typeof isReady(t)).toBe('boolean'); }
  });
});

describe('text, answers, drawings', () => {
  it('drawings can be drawn and obey the givens', () => {
    expect(ISSUES).toEqual([]);
    expect(questions.flatMap((q) => [q.figure, ...q.parts.flatMap((p) => [p.figure, p.solutionFigure, ...(p.optionFigures ?? [])])]
      .flatMap((f) => (f ? figureProblems(f).map((m) => `${q.id}: ${m}`) : [])))).toEqual([]);
  });
  it.each(questions.map((q) => [q.id, q] as const))('%s', (_, q) => {
    const shown = q.parts.flatMap((p) => (p.answer.kind === 'choice' ? [] : [p.answer.display]));
    const texts = [q.stem ?? '', ...q.parts.flatMap((p) => [p.prompt, ...p.solution, ...(p.answer.kind === 'choice' ? p.answer.options : [])]),
      ...shown.map((d) => (d.includes('$') || /[א-ת]/.test(d) ? d : `$${d}$`))];
    for (const t of texts) {
      expect(t.split('$').length % 2, `unbalanced $ in: ${t}`).toBe(1);
      for (const m of t.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) katex.renderToString((m[1] ?? m[2])!, { throwOnError: true, strict: false });
      expect(t.replace(/\$\$[^$]*\$\$|\$[^$]*\$/g, ''), `LaTeX outside $: ${t}`).not.toMatch(/\\/);
      expect(t).not.toMatch(/undefined|NaN/);
    }
    for (const p of q.parts) {
      expect(p.solution.length).toBeGreaterThan(0);
      if (p.answer.kind === 'number') expect(checkAnswer(p.answer.display, p.answer).status, `${q.id}: ${p.answer.display}`).toBe('correct');
    }
  });
});

describe('rules and storage', () => {
  const t = five[0]! as Exam, y = year[0]! as Exam;
  it('keeps its own keys, apart from the exams of 572', () => {
    expect([CLASS_RULES.key, CLASS_RULES.scoresKey]).toEqual(['bagrut572:class-exam', 'bagrut572:class-exam-scores']);
    expect([RULES.key, RULES.scoresKey]).toEqual(['bagrut572:exam', 'bagrut572:exam-scores']);
  });
  it('90 minutes and three hours, with extra time on request', () => {
    expect(clock(limit({ extra: false }, CLASS_RULES.duration(t)))).toBe('1:30:00');
    expect(clock(limit({ extra: true }, CLASS_RULES.duration(y)))).toBe('3:45:00');
  });
  it('all questions are graded in tests 1 to 5', () => expect(startExam(t, false, CLASS_RULES).picked).toEqual([1, 2, 3, 4]));
  it('full marks give 100', () => {
    for (const e of CLASS_TESTS as Exam[]) {
      const s = startExam(e, false, CLASS_RULES);
      if (!s.picked.length) s.picked = [1, 2, 4, 6, 7];
      for (const q of e.questions) q.parts.forEach((_, i) => { s.self[partKey(q, i)] = 1; });
      expect(score(e, s), e.id).toMatchObject({ total: 100, ungraded: 0 });
    }
  });
  it('yearly: one question of every chapter is needed', () => {
    const why = (picked: number[], q: number) => whyNot(y.questions, picked, q, 5);
    expect(why([1, 2, 3], 4)).toBeNull();
    expect(why([1, 2, 3, 4], 5)).toMatch(/פרק ג/);
    expect(why([1, 2, 3, 4], 6)).toBeNull();
    expect(why([1, 2, 4, 6, 7], 8)).toMatch(/חמש/);
  });
  it('comes back after a reload, also without a clock', () => {
    const s = { ...startExam(t, true, CLASS_RULES, true), current: 3, answers: { '1-2': '40' } };
    expect(restore(JSON.stringify(s), CLASS_TESTS as Exam[], CLASS_RULES)).toEqual(s);
  });
});
