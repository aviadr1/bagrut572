import { readdirSync, readFileSync } from 'node:fs';
import katex from 'katex';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import { plainFormula, plainMath } from '../src/lib/plain-math';
import { EXERCISES } from '../src/data/exercises';
import { MOCK_EXAMS } from '../src/data/mock-exams';

const ROOT = 'src/content';
const files = readdirSync(ROOT, { recursive: true, encoding: 'utf8' }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.mdx'));
const HEB = /[\u05D0-\u05EA]/;
/** Notation that right-to-left text scrambles or shows raw, once the $formulas$ are taken out. */
const RAW: [string, RegExp][] = [
  ['TeX', /[$\\{}^]|_[\dA-Za-z(]/],
  ['a relation or an absolute value outside $...$', /[|<>=≤≥≠]/],
  ['a fraction outside $...$', /[\dA-Za-z]\/[\dA-Za-z]/],
  ['a minus outside $...$', /−|(^|\s)-[\dA-Za-z(]|\d-/],
];
const problems = (text: string) => {
  const formulas = [...text.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
  const rest = text.replace(/\$[^$]+\$/g, '');
  const out = RAW.filter(([, re]) => re.test(rest)).map(([what]) => what);
  for (const f of formulas) {
    if (HEB.test(f.replace(/\\text\{[^}]*\}/g, ''))) out.push(`Hebrew inside $${f}$`);
    try { katex.renderToString(f, { throwOnError: true, strict: false }); plainFormula(f); } catch (e) { out.push(String(e)); }
  }
  return out;
};

describe('titles, summaries and goals in the frontmatter', () => {
  it.each(files)('%s', (file) => {
    const data = parse(readFileSync(`${ROOT}/${file}`, 'utf8').split(/^---\s*$/m)[1]);
    // The title of a lesson or an idea is also shown as plain text (pager, plan, map, tests), so it holds no formula.
    // Titles of formula pages are always rendered.
    if (file.startsWith('formulas/')) expect(problems(data.title), 'title').toEqual([]);
    else expect(data.title, 'title').not.toMatch(/[$\\^]|_\d/);
    // After a Hebrew word "1/f" reads "f/1", unless a left-to-right mark comes first.
    expect(data.title, 'title: put U+200E before the fraction').not.toMatch(/[\u05BE\u05D0-\u05EA] ?\d+\/[A-Za-z]/);
    for (const key of ['summary', 'question']) if (data[key]) expect(problems(data[key]), key).toEqual([]);
    for (const goal of data.goals ?? []) expect(problems(goal), goal).toEqual([]);
  });
  it('finds the two faults that were live', () => {
    expect(problems('התנאי |q| < 1 הופך לאי־שוויון.')).not.toEqual([]);
    expect(problems('מבודדים את q^n.')).not.toEqual([]);
    expect(problems('התנאי $|q|\\lt1$ הופך לאי־שוויון.')).toEqual([]);
  });
  it('turns formulas into readable plain text for the page title and the meta description', () => {
    expect(plainMath('הוא $|q|\\lt1$ תמיד')).toBe('הוא \u2066|q|<1\u2069 תמיד');
    expect(plainFormula('S=\\frac{a_1}{1-q}')).toBe('S=a₁/(1−q)');
    expect(plainFormula('\\text{cis}\\frac{360^\\circ}n')).toBe('cis360°/n');
    expect(plainFormula('\\sqrt[n]{|w|}')).toBe('ⁿ√(|w|)');
    expect(plainFormula('a_n\\overline{a_n}')).toBe('aₙa\u0304ₙ');
  });
});

describe('titles of exercises and exam questions', () => {
  // Cards, test results and the exam show them as plain text, so a title holds no formula at all, not even inside $...$.
  const titles = [...EXERCISES, ...MOCK_EXAMS.flatMap((e) => e.questions)].map((e) => [e.id, e.title] as const);
  it.each(titles)('%s', (_, title) => { expect(title).not.toContain('$'); expect(problems(title)).toEqual([]); });
  it('finds the fault that was live', () => expect(problems('כפל ב־e^x כדי לקבל ריבועית')).not.toEqual([]));
});
