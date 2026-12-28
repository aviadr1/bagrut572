import * as z from 'zod/mini';
import { courseFiles, topicFiles } from './files.ts';

// The file names are also the stable public IDs used by routes, progress and topic artwork.
const keys = <T extends object>(files: T) => Object.keys(files) as (keyof T & string)[];
export const courseId = z.enum(keys(courseFiles));
export const topicId = z.enum(keys(topicFiles));
export const text = z.string().check(z.regex(/\S/));
const lessonId = z.string().check(z.regex(/^[a-z0-9-]+\/\d\d-[a-z0-9-]+$/));
const distinct = (ids: string[]) => new Set(ids).size === ids.length;
const topic = z.strictObject({
  version: z.literal(1),
  id: topicId,
  title: text,
  short: z.optional(text),
  blurb: text,
  ready: z.boolean(),
  lessons: z.array(z.strictObject({
    id: lessonId,
    needs: z.optional(z.array(lessonId).check(z.refine(distinct, 'Duplicate prerequisite'))),
  })).check(z.minLength(1)),
});
const group = z.strictObject({
  name: text, note: z.optional(text), badge: z.optional(text), fact: z.optional(text),
  topics: z.array(topicId).check(z.minLength(1)),
});
const block = z.strictObject({ name: text, lessons: z.array(lessonId).check(z.minLength(1)) });
const course = z.strictObject({
  version: z.literal(1),
  id: courseId,
  card: topicId,
  kind: z.enum(['paper', 'grade']),
  name: text,
  title: text,
  units: z.optional(text),
  description: text,
  groups: z.array(group).check(z.minLength(1)),
  year: z.optional(z.array(block).check(z.minLength(1))),
  exams: z.enum(['national', 'class']),
  formulaSheet: z.optional(z.strictObject({ url: z.httpUrl(), units: text })),
});
export type Course = Omit<z.infer<typeof course>, 'version'>;
export type TopicId = z.infer<typeof topicId>;

const records = z.strictObject({
  order: z.strictObject({
    version: z.literal(1),
    defaultCourse: courseId,
    courses: z.array(courseId).check(z.length(keys(courseFiles).length), z.refine(distinct, 'List each course once')),
  }),
  // Enum-keyed records require every file, and reject unknown keys.
  courses: z.record(courseId, course),
  topics: z.record(topicId, topic),
});

export const curriculumSchema = records.check(z.superRefine(({ topics, courses }, ctx) => {
  const issue = (path: (string | number)[], message: string) => ctx.addIssue({ code: 'custom', path, message });
  const lessons = new Map<string, string[]>();
  for (const id of keys(topics)) {
    const t = topics[id];
    if (id !== t.id) issue(['topics', id, 'id'], 'Topic ID must match its folder');
    t.lessons.forEach((lesson, i) => {
      if (!lesson.id.startsWith(id + '/') || lessons.has(lesson.id)) {
        issue(['topics', id, 'lessons', i], 'Lesson must belong to this topic and occur once: ' + lesson.id);
      }
      lessons.set(lesson.id, lesson.needs ?? []);
    });
  }

  // Direct prerequisites are independent of the reading order (e.g. the foundation group in 572).
  const visiting = new Set<string>(), done = new Set<string>();
  function visit(id: string) {
    if (done.has(id)) return;
    visiting.add(id);
    for (const need of lessons.get(id)!) {
      const path = ['topics', id.split('/')[0], 'lessons', id, 'needs'];
      if (!lessons.has(need)) issue(path, 'Unknown prerequisite: ' + need);
      else if (visiting.has(need)) issue(path, 'Prerequisite cycle through ' + need);
      else visit(need);
    }
    visiting.delete(id);
    done.add(id);
  }
  for (const id of lessons.keys()) visit(id);

  const used = new Set<TopicId>();
  for (const id of keys(courses)) {
    const c = courses[id];
    const members = c.groups.flatMap(g => g.topics);
    if (id !== c.id) issue(['courses', id, 'id'], 'Course ID must match its file');
    if (!distinct(members)) issue(['courses', id, 'groups'], 'Topic occurs twice in this course');
    if (!members.includes(c.card)) issue(['courses', id, 'card'], 'Card topic must belong to this course');
    members.forEach(t => used.add(t));
    if (!c.year) continue;
    const year = c.year.flatMap(b => b.lessons);
    const expected = members.flatMap(t => topics[t].lessons.map(l => l.id));
    if (!distinct(year) || year.length !== expected.length || expected.some(l => !year.includes(l))) {
      issue(['courses', id, 'year'], 'Year must contain every lesson of this course exactly once');
    }
  }
  for (const id of keys(topics)) if (!used.has(id)) issue(['topics', id], 'Topic outside all courses');
}));
