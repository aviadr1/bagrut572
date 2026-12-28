import { ALL_TOPICS, topicOf, topicOfLesson, type Topic, type TopicId } from './curriculum.ts';
import { catalog } from './syllabus/catalog.ts';
import type { Course } from './syllabus/schema.ts';

export type { Course };
export type CourseId = Course['id'];
export type TopicGroup = Course['groups'][number];
export type YearBlock = NonNullable<Course['year']>[number];

export const COURSES: Course[] = catalog.courses;
export const DEFAULT_COURSE: CourseId = catalog.defaultCourse;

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
