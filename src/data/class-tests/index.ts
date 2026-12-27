/** The class tests of grade 10, 4 units, in the order of the year, each with the lessons that come before it (docs/grade10-plan.md, section 5). */
import { topicOf } from '../curriculum.ts';
import type { ClassTest } from './make.ts';
import t1 from './test-1.ts';
import t2 from './test-2.ts';
import t3 from './test-3.ts';
import t4 from './test-4.ts';
import t5 from './test-5.ts';
import year from './year.ts';

export type { ClassTest };
export interface TestGroup { id: string; title: string; about: string; tests: ClassTest[]; /** lesson ids */ lessons: string[] }
const of = (topic: string, ...slugs: string[]) => slugs.map((s) => `g10-${topic}/${s}`);
export const TEST_GROUPS: TestGroup[] = [
  { id: 'test-1', title: 'מבחן 1', about: 'משוואת ישר, משוואות ומערכות, פרבולה, חפיפת משולשים', tests: t1, lessons: [
    ...of('algebra', '01-factoring', '02-powers-and-roots', '03-equations', '04-systems', '05-inequalities'), ...of('functions', '01-read-a-graph', '02-linear-and-quadratic'),
    ...of('geometry', '01-toolbox'), ...of('lines', '01-points', '02-line-equation', '03-two-lines')] },
  { id: 'test-2', title: 'מבחן 2', about: 'מרובע על הצירים, דמיון, הזזת גרפים, ערך מוחלט', tests: t2, lessons: [
    ...of('algebra', '06-fractions'), ...of('functions', '03-powers-and-parity', '04-transformations', '05-absolute-value'), ...of('geometry', '02-midsegment', '03-similarity'), ...of('lines', '04-shapes')] },
  { id: 'test-3', title: 'מבחן 3', about: 'טריגונומטריה, שיפוע וזווית, חקירת פולינום, גרף הנגזרת', tests: t3, lessons: [
    ...of('trig', '01-ratios', '02-values', '03-shapes'), ...of('lines', '05-slope-and-angle'), ...of('derivative', '01-rate-of-change', '02-rules', '03-tangent', '04-investigation', '05-derivative-graph')] },
  { id: 'test-4', title: 'מבחן 4', about: 'קווים מיוחדים במשולש, פונקציית שורש, בעיות קיצון', tests: t4, lessons: [
    ...of('geometry', '04-medians-and-heights', '05-bisectors'), ...of('roots', '01-meet-root', '02-equations', '03-derivative', '04-investigation'), ...of('extremum', '01-method', '02-geometry', '03-on-graphs', '04-with-roots')] },
  { id: 'test-5', title: 'מבחן 5', about: 'סטטיסטיקה והסתברות', tests: t5, lessons: [
    ...of('statistics', '01-data', '02-graphs', '03-center', '04-spread'), ...of('probability', '01-events', '02-table', '03-conditional', '04-tree')] },
  { id: 'test-year', title: 'מבחן שנתי', about: 'כל החומר של השנה', tests: year, lessons: [] },
];
export const CLASS_TESTS = TEST_GROUPS.flatMap((g) => g.tests);
/** Names of the chapters of the yearly test. */
export const CHAPTERS: Record<string, string> = { א: 'סטטיסטיקה והסתברות', ב: 'גאומטריה', ג: 'חשבון דיפרנציאלי' };
export const CLASS_SHEET = 'https://meyda.education.gov.il/files/Pop/0files/matmatika/Chativa-Elyona/new-curriculum/4-MATH-Formula_NEW.pdf';

export const topicsOfTest = (t: ClassTest) => [...new Set(t.questions.flatMap((q) => q.parts.map((x) => x.review!.split('/')[0]!)))];
/** Students see a test only when every topic it uses is ready. */
export const isReady = (t: ClassTest) => topicsOfTest(t).every((id) => topicOf(id)?.ready);
