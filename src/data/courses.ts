/**
 * What a student chooses: an exam paper, or a grade before the bagrut. A course is a list of topics in groups, and a topic can be in several courses.
 * Adding one is a change of data, here only. A course appears on the site once one of its topics is ready. See docs/courses.md.
 */
import { ALL_TOPICS, topicOf, topicOfLesson, type Topic, type TopicId } from './curriculum.ts';

export type CourseId = '572' | 'g10-4' | 'g9-a';
export interface TopicGroup {
  name: string; /** a few words beside the name */ note?: string;
  /** a label for one topic, on summary pages and the map; without it, `name` */ badge?: string;
  /** said about each topic on its own page */ fact?: string;
  topics: TopicId[];
}
/** A stretch of the year: lessons of several topics, in the order to learn them. */
export interface YearBlock { name: string; lessons: string[] }
export interface Course {
  id: CourseId;
  /** grade: listed under "לפי כיתה". paper: under "לפי שאלון בגרות". */
  kind: 'grade' | 'paper';
  /** in the header, on its card and in titles */ name: string;
  /** the colour of its card is the colour of this topic */ card: TopicId;
  /** heading of its home page */ title: string;
  /** on its card, beside the number of topics, when the name does not say it */ units?: string;
  description: string;
  /** one group or more; the order here is the order everywhere */ groups: TopicGroup[];
  /** The order of the year, when it is not topic after topic. Every lesson of the course once. It has a page, /year/<id>/, and "next" in lessons follows it. */
  year?: YearBlock[];
  /** national: a bagrut exam with dates, past papers, mock exams and a study plan. class: tests at school. */
  exams: 'national' | 'class';
  /** The formulas are those of its topics. This is the sheet that students get in the exam, if there is one. */
  formulaSheet?: { url: string; units: string };
}

export const COURSES: Course[] = [
  {
    id: '572', card: 'complex', kind: 'paper', name: 'שאלון 572', title: 'מתמטיקה 5 יחידות, שאלון 572', units: '5 יחידות',
    description: 'שיעורים, תרגילים עם פתרונות מלאים וסימולציות לשאלון 572, מתמטיקה 5 יחידות, לפי מיקוד 2027.',
    groups: [
      { name: 'פרק א', note: 'גאומטרייה, וקטורים ומספרים מרוכבים', badge: 'פרק א׳', fact: 'פרק א׳ בבחינה', topics: ['analytic', 'vectors', 'space', 'complex', 'complex-sequences'] },
      { name: 'פרק ב', note: 'פונקציות', badge: 'פרק ב׳', fact: 'פרק ב׳ בבחינה', topics: ['exp-log', 'growth'] },
      { name: 'בסיס', note: 'נדרש לשאלה שמשלבת מרוכבים וסדרה', badge: 'רקע משאלון 571', fact: 'בסיס משאלון 571, נדרש לשאלה המשולבת', topics: ['sequences'] },
    ],
    exams: 'national',
    formulaSheet: { url: 'https://meyda.education.gov.il/files/Pop/0files/matmatika/Chativa-Elyona/new-curriculum/5-MATH-Formula_NEW.pdf', units: '5 יחידות' },
  },
  {
    id: 'g10-4', card: 'g10-functions', kind: 'grade', name: 'כיתה י׳, 4 יחידות', title: 'מתמטיקה לכיתה י׳, 4 יחידות',
    description: 'שיעורים, תרגילים עם פתרונות מלאים ומבחנים קצרים במתמטיקה לכיתה י׳, 4 יחידות.',
    groups: [
      { name: 'אלגברה וחשבון דיפרנציאלי', topics: ['g10-algebra', 'g10-functions', 'g10-derivative', 'g10-roots', 'g10-extremum'] },
      { name: 'גאומטריה', topics: ['g10-geometry', 'g10-trig', 'g10-lines'] },
      { name: 'סטטיסטיקה והסתברות', topics: ['g10-statistics', 'g10-probability'] },
    ],
    // docs/grade10-plan.md, section 5: two strands side by side. What each lesson needs is checked in tests/courses.test.ts.
    year: [
      { name: 'אלגברה, ישרים ופרבולה', lessons: ['g10-algebra/01-factoring', 'g10-algebra/02-powers-and-roots', 'g10-geometry/01-toolbox', 'g10-algebra/03-equations', 'g10-algebra/04-systems', 'g10-lines/01-points', 'g10-lines/02-line-equation', 'g10-lines/03-two-lines', 'g10-functions/01-read-a-graph', 'g10-functions/02-linear-and-quadratic', 'g10-algebra/05-inequalities'] },
      { name: 'מרובעים, דמיון ותנועה של גרפים', lessons: ['g10-lines/04-shapes', 'g10-algebra/06-fractions', 'g10-geometry/02-midsegment', 'g10-geometry/03-similarity', 'g10-functions/03-powers-and-parity', 'g10-functions/04-transformations', 'g10-functions/05-absolute-value'] },
      { name: 'טריגונומטריה, נגזרת וקיצון', lessons: ['g10-trig/01-ratios', 'g10-trig/02-values', 'g10-derivative/01-rate-of-change', 'g10-derivative/02-rules', 'g10-trig/03-shapes', 'g10-lines/05-slope-and-angle', 'g10-derivative/03-tangent', 'g10-derivative/04-investigation', 'g10-derivative/05-derivative-graph', 'g10-extremum/01-method', 'g10-extremum/02-geometry', 'g10-extremum/03-on-graphs'] },
      { name: 'קטעים מיוחדים ופונקציית שורש', lessons: ['g10-geometry/04-medians-and-heights', 'g10-geometry/05-bisectors', 'g10-roots/01-meet-root', 'g10-roots/02-equations', 'g10-roots/03-derivative', 'g10-roots/04-investigation', 'g10-extremum/04-with-roots'] },
      { name: 'סטטיסטיקה והסתברות', lessons: ['g10-statistics/01-data', 'g10-statistics/02-graphs', 'g10-statistics/03-center', 'g10-statistics/04-spread', 'g10-probability/01-events', 'g10-probability/02-table', 'g10-probability/03-conditional', 'g10-probability/04-tree'] },
    ],
    exams: 'class',
  },
  {
    id: 'g9-a', card: 'g9-graphs', kind: 'grade', name: 'כיתה ט׳, הקבצה א׳', title: 'מתמטיקה לכיתה ט׳, הקבצה א׳',
    description: 'שיעורים, תרגילים עם פתרונות מלאים וסימולציות במתמטיקה לכיתה ט׳, הקבצה א׳.',
    groups: [
      { name: 'אלגברה ופונקציות', topics: ['g9-algebra', 'g9-graphs'] },
      { name: 'גאומטריה', topics: ['g9-geometry', 'g9-similarity'] },
      { name: 'הסתברות', topics: ['g9-probability'] },
    ],
    year: [
      { name: 'כפל מקוצר, משוואות וישרים מקבילים', lessons: ['g9-algebra/01-short-and-equations', 'g9-geometry/01-parallel-lines', 'g9-algebra/02-factoring', 'g9-geometry/02-isosceles'] },
      { name: 'שברים אלגבריים ותכונות הגרף', lessons: ['g9-algebra/03-fractions', 'g9-graphs/01-graph-properties', 'g9-graphs/02-parabola'] },
      { name: 'מרובעים מיוחדים ודמיון משולשים', lessons: ['g9-geometry/03-quadrilaterals', 'g9-similarity/01-similarity-theorems', 'g9-similarity/02-ratios-and-areas'] },
      { name: 'הסתברות', lessons: ['g9-probability/01-basic-and-two-stage'] },
    ],
    exams: 'class',
  },
];
/** Shown when a page belongs to no course in particular and nothing is known about the student. */
export const DEFAULT_COURSE: CourseId = '572';

const idsOf = (c: Course) => c.groups.flatMap((g) => g.topics);
/** The topics of a course that students can see, in order. */
export const topicsOf = (c: Course): Topic[] => idsOf(c).map((id) => topicOf(id)!).filter((t) => t.ready);
/** Its groups with the visible topics only; a group without any is left out. */
export const groupsIn = (c: Course) => c.groups.map((g) => ({ ...g, topics: g.topics.map((id) => topicOf(id)!).filter((t) => t.ready) })).filter((g) => g.topics.length);
/** The courses that students can see. */
export const VISIBLE_COURSES = COURSES.filter((c) => topicsOf(c).length > 0);
export const courseById = (id: string | null | undefined) => COURSES.find((c) => c.id === id);
/** Every course that a topic is part of; the first is its home when nothing else decides. */
export const coursesOf = (topic: string) => COURSES.filter((c) => idsOf(c).includes(topic as TopicId));
/** For data-for: the visible courses of a topic. Of a hidden topic, all of them. */
export const forTopic = (topic: string) => { const all = coursesOf(topic), seen = all.filter((c) => VISIBLE_COURSES.includes(c)); return (seen.length ? seen : all).map((c) => c.id).join(' '); };
export const groupOf = (c: Course, topic: string) => c.groups.find((g) => g.topics.includes(topic as TopicId));
export const badgeOf = (c: Course, topic: string) => { const g = groupOf(c, topic); return g?.badge ?? g?.name ?? ''; };

/**
 * Topics that a reader walks through one after another: "next" never leaves a course, and never leads from a ready topic to a hidden one.
 * A topic of two courses is in the run of the first. Each hidden topic is a run of its own.
 */
export function readingRuns(): Topic[][] {
  const seen = new Set<string>();
  const fresh = (list: Topic[]) => list.filter((t) => !seen.has(t.id) && !!seen.add(t.id));
  return [...COURSES.map((c) => fresh(topicsOf(c))), ...fresh(ALL_TOPICS.filter((t) => !t.ready)).map((t) => [t])].filter((r) => r.length);
}
/** The blocks of the year with the lessons that students can see. Empty for a course that goes topic after topic. */
export const yearOf = (c: Course) => (c.year ?? []).map((b) => ({ ...b, lessons: b.lessons.filter((id) => topicOfLesson(id)?.ready) })).filter((b) => b.lessons.length);
const neighbours = <T>(list: T[]) => list.map((page, i) => ({ page, prev: list[i - 1], next: list[i + 1] }));
/** Lesson pages with their neighbours: by the order of the year where a course has one, otherwise topic after topic. `of`: the pages of one lesson. */
export const lessonsWithNeighbours = <T>(of: (lesson: string) => T[]) => readingRuns().flatMap((run) => {
  const own = run.flatMap((t) => t.lessons), year = COURSES.filter((c) => c.year && run[0].ready && topicsOf(c).includes(run[0])).flatMap((c) => yearOf(c).flatMap((b) => b.lessons)).filter((l) => own.includes(l));
  return neighbours([...year, ...own.filter((l) => !year.includes(l))].flatMap(of));
});
/** Pages in reading order, each with its neighbours. `of`: the pages of one topic, in order. */
export const withNeighbours = <T>(of: (t: Topic) => T[]) => readingRuns().flatMap((run) => {
  return neighbours(run.flatMap(of));
});
