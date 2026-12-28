import { describe, expect, it } from 'vitest';
import katex from 'katex';
import type { Exercise } from '../src/data/types';
import { EXERCISES } from '../src/data/exercises';
import { figureProblems } from '../src/lib/figure';
import { MOCK_EXAMS } from '../src/data/mock-exams';
import { FORMULAS } from '../src/data/formulas';
import { checkAnswer } from '../src/lib/answers';
import { lessonIdOf } from '../src/lib/units';
import { ALL_LESSONS } from '../src/data/curriculum';

/** Every string is valid LaTeX, and the displayed answer is the value that is checked. */
export function checkExercise(ex: Exercise) {
  expect(ALL_LESSONS).toContain(ex.lesson);
  const texts = [ex.stem ?? '', ...ex.parts.flatMap((p) => [p.prompt, ...(p.hints ?? []), ...p.solution, ...(p.answer.kind === 'choice' ? p.answer.options : [])])];
  for (const t of texts) {
    expect(t.split('$').length % 2, `unbalanced $ in: ${t}`).toBe(1);
    for (const m of t.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) katex.renderToString(m[1] ?? m[2], { throwOnError: true, strict: false });
    expect(t.replace(/\$[^$]*\$/g, ''), `LaTeX outside $: ${t}`).not.toMatch(/\\/);
  }
  for (const p of ex.parts) {
    expect(p.solution.length).toBeGreaterThan(0);
    expect(p.hints?.length, ex.id).toBeGreaterThan(0);
    if (p.answer.kind === 'choice') { expect(p.answer.options[p.answer.correct]).toBeDefined(); expect(new Set(p.answer.options).size).toBe(p.answer.options.length); }
    if (p.answer.kind === 'number' || p.answer.kind === 'complex') {
      const typed = p.answer.display.split('\\approx')[0].replace(/\\frac(\w)(\w)/g, '(($1)/($2))').replace(/\\frac(\w)\{/g, '($1)/{').replace(/\\sqrt (\w)/g, 'sqrt($1)');
      const r = checkAnswer(typed, p.answer);
      expect(r.status, `${ex.id}: ${typed} -> ${r.message}`).toBe('correct');
    }
  }
}

describe('exp-log and growth exercises', () => {
  const all = EXERCISES.filter(e => ['growth', 'exp-log'].includes(e.topic) && !/-d\d+$/.test(e.id));
  it('have unique ids', () => expect(new Set(all.map((e) => e.id)).size).toBe(all.length));
  it.each(all.map((e) => [e.id, e] as const))('%s', (_, e) => checkExercise(e));
});

describe('mock exams', () => {
  it('follow the structure of the real exam', () => {
    expect(MOCK_EXAMS.length).toBe(7);
    for (const e of MOCK_EXAMS) {
      expect(e.questions.map((q) => q.chapter).join('')).toBe('אאאבב');
      for (const q of e.questions) {
        expect(q.parts.length, q.id).toBeGreaterThanOrEqual(3);
        expect(q.parts.length, q.id).toBeLessThanOrEqual(6);
        expect(q.parts.reduce((s, p) => s + p.points, 0), q.id).toBeCloseTo(100 / 3, 9);
        for (const p of q.parts) if (p.review) expect(ALL_LESSONS, `${q.id}: ${p.review}`).toContain(lessonIdOf(p.review));
      }
    }
    expect(MOCK_EXAMS.filter((e) => e.questions.some((q) => q.topic === 'complex-sequences')).length).toBeGreaterThanOrEqual(3);
  });
  const all = MOCK_EXAMS.flatMap((e) => e.questions);
  it('have unique ids', () => expect(new Set(all.map((q) => q.id)).size).toBe(35));
  it('have figures that can be drawn', () => expect(all.flatMap((q) => [q, ...q.parts].flatMap((x) => [x.figure, 'solutionFigure' in x ? x.solutionFigure : undefined].flatMap((f) => (f ? figureProblems(f).map((m) => `${q.id}: ${m}`) : []))))).toEqual([]));
  it.each(all.map((q) => [q.id, q] as const))('%s', (_, q) => checkExercise(q));
});

describe('formula sheet', () => {
  const all = FORMULAS.flatMap((g) => g.items);
  it('has unique titles', () => expect(new Set(all.map((f) => f.title)).size).toBe(all.length));
  it.each(all.map((f) => [f.title, f] as const))('%s', (_, f) => {
    // the page falls back to the lesson, so a renamed unit does not break the build
    expect(ALL_LESSONS, f.link).toContain(lessonIdOf(f.link));
    katex.renderToString(f.tex, { throwOnError: true, strict: false });
    for (const m of (f.note ?? '').matchAll(/\$([^$]+?)\$/g)) katex.renderToString(m[1], { throwOnError: true, strict: false });
  });
});
