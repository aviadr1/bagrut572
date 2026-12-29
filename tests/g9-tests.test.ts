import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import katex from 'katex';
import { ALL_LESSONS } from '../src/data/curriculum';
import { G9_TESTS } from '../src/data/g9-tests/index';
import { RESOURCES } from '../src/data/resources';
import { ISSUES } from '../src/data/topics/g10-geometry/geo';
import { figureProblems } from '../src/lib/figure';
import { checkAnswer } from '../src/lib/answers';
import { lessonIdOf } from '../src/lib/units';
import { renderMath } from '../src/components/MathText';
import { G9_RULES } from '../src/components/practice/G9Tests';
import { clock, limit, partKey, restore, score, startExam, type Exam } from '../src/components/practice/examState';

const questions = G9_TESTS.flatMap((t) => t.questions);
const points = (q: (typeof questions)[number]) => q.parts.reduce((s, p) => s + p.points, 0);

describe('Grade 9 Track A CMS worksheets and tests structure', () => {
  it('has 4 worksheets in CMS g9-tests.json, 90 minutes each, 4 questions of 25 points each (= 100)', () => {
    expect(G9_TESTS.length).toBe(4);
    expect(new Set(G9_TESTS.map((t) => t.id)).size).toBe(4);
    for (const t of G9_TESTS) {
      expect(t.minutes).toBe(90);
      expect(t.choose).toBeUndefined();
      expect(t.questions.map(points), t.id).toEqual([25, 25, 25, 25]);
    }
  });

  it('every part points to an existing g9-* unit file', () => {
    for (const q of questions) {
      for (const p of q.parts) {
        expect(p.review, `${q.id}`).toMatch(/^g9-/);
        expect(existsSync(`src/content/lessons/${p.review}.mdx`), `${q.id}: ${p.review}`).toBe(true);
        expect(ALL_LESSONS).toContain(lessonIdOf(p.review!));
      }
    }
  });

  it('has 4 verified external worksheet sources in CMS resources.json', () => {
    const g9 = RESOURCES.filter((r) => r.topic.startsWith('g9-'));
    expect(g9.length).toBeGreaterThanOrEqual(4);
    for (const s of g9) {
      expect(s.url).toMatch(/^https:\/\//);
      expect(s.title.trim().length).toBeGreaterThan(0);
      expect(s.source.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('Grade 9 CMS tests drawings, KaTeX, titles, and answers', () => {
  it('every question has a valid PlotFigure drawing with zero issues', () => {
    expect(ISSUES).toEqual([]);
    for (const q of questions) {
      expect(q.figure, `${q.id}: missing figure`).toBeDefined();
    }
    const problems = questions.flatMap((q) =>
      [q.figure, ...q.parts.flatMap((p) => [p.figure, p.solutionFigure, ...(p.optionFigures ?? [])])].flatMap((f) =>
        f ? figureProblems(f).map((m) => `${q.id}: ${m}`) : [],
      ),
    );
    expect(problems).toEqual([]);
  });

  it.each(questions.map((q) => [q.id, q] as const))('%s', (_, q) => {
    expect(q.title, `${q.id}: title must be plain Hebrew`).not.toMatch(/[$\\^]|_\d|[|<>=/]|(^|\s)-[\dA-Za-z(]/);
    const shown = q.parts.flatMap((p) => (p.answer.kind === 'choice' ? [] : [p.answer.display]));
    const texts = [
      q.stem ?? '',
      ...q.parts.flatMap((p) => [p.prompt, ...p.solution, ...(p.answer.kind === 'choice' ? p.answer.options : [])]),
      ...shown.map((d) => (d.includes('$') || /[א-ת]/.test(d) ? d : `$${d}$`)),
    ];
    for (const t of texts) {
      expect(t.split('$').length % 2, `unbalanced $ in: ${t}`).toBe(1);
      for (const m of t.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) {
        katex.renderToString((m[1] ?? m[2])!, { throwOnError: true, strict: false });
      }
      expect(t.replace(/\$\$[^$]*\$\$|\$[^$]*\$/g, ''), `LaTeX outside $: ${t}`).not.toMatch(/\\/);
      expect(t).not.toMatch(/undefined|NaN/);
      expect(renderMath(t).replace(/<[^>]+>/g, ''), `literal ** in: ${t}`).not.toContain('**');
    }
    for (const p of q.parts) {
      expect(p.solution.length, `${q.id}: missing solution`).toBeGreaterThan(0);
      if (p.answer.kind === 'number') {
        expect(checkAnswer(p.answer.display, p.answer).status, `${q.id}: ${p.answer.display}`).toBe('correct');
      }
    }
  });
});

describe('Grade 9 rules, storage, and scoring', () => {
  const t = G9_TESTS[0]! as unknown as Exam;

  it('uses isolated storage keys separate from 572 and grade 10', () => {
    expect([G9_RULES.key, G9_RULES.scoresKey]).toEqual(['bagrut572:g9-exam', 'bagrut572:g9-exam-scores']);
  });

  it('90 minutes default, 1:52:30 with 25% extra time', () => {
    expect(clock(limit({ extra: false }, G9_RULES.duration(t)))).toBe('1:30:00');
    expect(clock(limit({ extra: true }, G9_RULES.duration(t)))).toBe('1:52:30');
  });

  it('all 4 questions are graded and full marks equal 100', () => {
    for (const e of G9_TESTS as unknown as Exam[]) {
      const s = startExam(e, false, G9_RULES);
      expect(s.picked).toEqual([1, 2, 3, 4]);
      for (const q of e.questions) q.parts.forEach((_, i) => { s.self[partKey(q, i)] = 1; });
      expect(score(e, s), e.id).toMatchObject({ total: 100, ungraded: 0 });
    }
  });

  it('restores state after reload, including no-clock mode', () => {
    const s = { ...startExam(t, true, G9_RULES, true), current: 2, answers: { '1-0': '7' } };
    expect(restore(JSON.stringify(s), G9_TESTS as unknown as Exam[], G9_RULES)).toEqual(s);
  });
});
