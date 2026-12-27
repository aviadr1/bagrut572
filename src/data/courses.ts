/**
 * What a student chooses: an exam paper, or a grade before the bagrut. A course is a list of topics in groups, and a topic can be in several courses.
 * Adding one is a change of data, here only. A course appears on the site once one of its topics is ready. See docs/courses.md.
 */
import { ALL_TOPICS, topicOf, type Topic, type TopicId } from './curriculum.ts';

export type CourseId = '572' | 'g10-4';
export interface TopicGroup {
  name: string; /** a few words beside the name */ note?: string;
  /** a label for one topic, on summary pages and the map; without it, `name` */ badge?: string;
  /** said about each topic on its own page */ fact?: string;
  topics: TopicId[];
}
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
/** Pages in reading order, each with its neighbours. `of`: the pages of one topic, in order. */
export const withNeighbours = <T>(of: (t: Topic) => T[]) => readingRuns().flatMap((run) => {
  const list = run.flatMap(of);
  return list.map((page, i) => ({ page, prev: list[i - 1], next: list[i + 1] }));
});
