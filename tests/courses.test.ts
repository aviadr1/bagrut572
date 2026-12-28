import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ALL_TOPICS, TOPICS, type TopicId } from '../src/data/curriculum';
import { lessonsWithNeighbours, yearOf, badgeOf, COURSES, coursesOf, groupsIn, readingRuns, topicsOf, VISIBLE_COURSES, withNeighbours } from '../src/data/courses';
import { EXERCISES } from '../src/data/exercises';
import { unitPolicy } from '../src/data/exercises/policy';
import { FORMULAS } from '../src/data/formulas';
import { GUIDED_IDS } from '../src/lib/interactive';

const G10: TopicId[] = ['g10-algebra', 'g10-functions', 'g10-derivative', 'g10-roots', 'g10-extremum', 'g10-geometry', 'g10-trig', 'g10-lines', 'g10-statistics', 'g10-probability'];
const course = (id: string) => COURSES.find((c) => c.id === id)!;
const css = readFileSync('src/styles/global.css', 'utf8'), figures = readFileSync('src/components/site/TopicFigure.astro', 'utf8');

describe('courses', () => {
  it('every topic is in a course, and no course lists one twice', () => {
    expect(ALL_TOPICS.filter((t) => !coursesOf(t.id).length).map((t) => t.id)).toEqual([]);
    for (const c of COURSES) { const ids = c.groups.flatMap((g) => g.topics); expect(new Set(ids).size, c.id).toBe(ids.length); }
    expect(new Set(ALL_TOPICS.map((t) => t.id)).size).toBe(ALL_TOPICS.length);
  });
  it('572 keeps its eight topics, in the order of the exam', () => {
    expect(topicsOf(course('572')).map((t) => t.id)).toEqual(['analytic', 'vectors', 'space', 'complex', 'complex-sequences', 'exp-log', 'growth', 'sequences']);
    expect(badgeOf(course('572'), 'growth')).toBe('פרק ב׳');
  });
  it('grade 10 has its ten topics in three groups', () => {
    expect(course('g10-4').groups.map((g) => g.topics.length)).toEqual([5, 3, 2]);
    expect(course('g10-4').groups.flatMap((g) => g.topics)).toEqual(G10);
  });
  it('students see only ready topics, and only courses that have one', () => {
    expect(TOPICS.every((t) => t.ready)).toBe(true);
    for (const c of COURSES) {
      const ready = c.groups.flatMap((g) => g.topics).filter((id) => TOPICS.some((t) => t.id === id));
      expect(topicsOf(c).map((t) => t.id)).toEqual(ready);
      expect(groupsIn(c).flatMap((g) => g.topics.map((t) => t.id))).toEqual(ready);
      expect(groupsIn(c).every((g) => g.topics.length)).toBe(true);
      expect(VISIBLE_COURSES.includes(c)).toBe(ready.length > 0);
    }
  });
  it('"next" stays inside a course and never leads to a hidden topic', () => {
    const runs = readingRuns();
    expect(runs.flat().map((t) => t.id).sort()).toEqual(ALL_TOPICS.map((t) => t.id).sort());
    for (const run of runs) if (run.length > 1) { expect(run.every((t) => t.ready)).toBe(true); expect(COURSES.some((c) => run.every((t) => coursesOf(t.id).includes(c)))).toBe(true); }
    const pages = withNeighbours((t) => [`${t.id}/a`, `${t.id}/b`]);
    expect(pages.find((p) => p.page === 'sequences/b')).toMatchObject({ prev: 'sequences/a', next: undefined });
    expect(pages.find((p) => p.page === 'vectors/a')!.prev).toBe('analytic/b');
  });
});

describe('the order of the year', () => {
  const year = yearOf(course('g10-4')).flatMap((b) => b.lessons);
  it('holds every lesson of the course once, in five blocks', () => {
    expect(yearOf(course('g10-4'))).toHaveLength(5);
    expect([...year].sort()).toEqual(topicsOf(course('g10-4')).flatMap((t) => t.lessons).sort());
    expect(new Set(year).size).toBe(year.length);
  });
  it('keeps the order inside every topic', () => {
    for (const t of topicsOf(course('g10-4'))) expect(year.filter((l) => t.lessons.includes(l))).toEqual(t.lessons);
  });
  /** docs/grade10-plan.md, section 5 */
  it.each([
    ['g10-algebra/02', 'g10-lines/01'], ['g10-geometry/01', 'g10-lines/01'], ['g10-algebra/04', 'g10-lines/03'], ['g10-functions/02', 'g10-algebra/05'], ['g10-algebra/06', 'g10-geometry/03'],
    ['g10-geometry/03', 'g10-trig/01'], ['g10-trig/01', 'g10-lines/05'], ['g10-trig/03', 'g10-geometry/04'], ['g10-derivative/05', 'g10-extremum/01'], ['g10-extremum/03', 'g10-roots/01'], ['g10-roots/04', 'g10-extremum/04'], ['g10-statistics/04', 'g10-probability/01'],
  ])('%s comes before %s', (a, b) => { const at = (p: string) => year.findIndex((l) => l.startsWith(p)); expect(at(a)).toBeGreaterThanOrEqual(0); expect(at(a)).toBeLessThan(at(b)); });
  it('"next" follows it, and 572 goes on topic after topic', () => {
    const pages = lessonsWithNeighbours((l) => [l]), next = (l: string) => pages.find((p) => p.page === l)!.next;
    year.forEach((l, i) => expect(next(l)).toBe(year[i + 1]));
    const own = topicsOf(course('572')).flatMap((t) => t.lessons);
    own.forEach((l, i) => expect(next(l)).toBe(own[i + 1]));
    expect(new Set(pages.map((p) => p.page)).size).toBe(ALL_TOPICS.flatMap((t) => t.lessons).length);
  });
  it('the course without one has no page', () => expect(yearOf(course('572'))).toEqual([]));
});

describe('every topic', () => {
  it.each(ALL_TOPICS.map((t) => [t.id, t] as const))('%s has a colour, a drawing and lesson ids of its own', (id, t) => {
    expect(css).toContain(`--t-${id}: #`);
    expect(css).toContain(`[data-topic='${id}'] { --topic: var(--t-${id}); }`);
    if (id !== 'growth') expect(figures).toContain(`topic === '${id}'`); // growth is the last branch
    expect(t.lessons.filter((l) => !new RegExp(`^${id}/\\d\\d-[a-z0-9-]+$`).test(l))).toEqual([]);
    expect(FORMULAS.filter((g) => g.topic === id).flatMap((g) => g.items).filter((f) => coursesOf(f.link.split('/')[0]!).every((c) => !coursesOf(id).includes(c))).map((f) => f.title)).toEqual([]);
  });
  /** What a topic must have before `ready: true`. */
  it.each(TOPICS.map((t) => [t.id, t] as const))('%s is ready: lessons, units, practice and quizzes are there', (_, t) => {
    expect(t.lessons.length).toBeGreaterThan(0);
    for (const lesson of t.lessons) {
      expect(existsSync(`src/content/lessons/${lesson}.mdx`), lesson).toBe(true);
      // The published MDX is the source of truth. A unit with no exercises
      // would disappear entirely if the list were derived from the bank.
      const units = readdirSync(`src/content/lessons/${lesson}`).filter(f => f.endsWith('.mdx'))
        .map(f => lesson + '/' + f.slice(0, -4)).sort();
      expect(units.length, lesson).toBeGreaterThanOrEqual(unitPolicy.minUnits);
      expect(units.length, lesson).toBeLessThanOrEqual(unitPolicy.maxUnits);
      const own = EXERCISES.filter((e) => e.lesson === lesson);
      expect([...new Set(own.map(e => e.unit))].sort(), lesson + ' exercise units').toEqual(units);
      expect(GUIDED_IDS.filter(id => id.startsWith(lesson + '/')), lesson + ' guided units').toEqual(units);
      for (const u of units) {
        expect(own.filter((e) => e.unit === u && e.use !== 'quiz').length, `${u}: practice`).toBeGreaterThanOrEqual(unitPolicy.minPractice(t.id));
        const quizzes = own.filter((e) => e.unit === u && e.use === 'quiz').length;
        expect(quizzes, `${u}: quiz`).toBeGreaterThanOrEqual(unitPolicy.minQuiz);
        expect(quizzes, `${u}: quiz`).toBeLessThanOrEqual(unitPolicy.maxQuiz);
      }
    }
  });
});
