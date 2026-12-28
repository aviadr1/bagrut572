import type { Topic } from '../topics/types.ts';
import { files } from './files.ts';
import { curriculumSchema, type Course } from './schema.ts';

/** Resolve one validated revision for the existing student, admin and Node APIs. */
export function resolveCurriculum(input: unknown) {
  const { order, topics, courses } = curriculumSchema.parse(input);
  const orderedCourses: Course[] = order.courses.map(id => {
    const { version, ...course } = courses[id];
    return course;
  });
  const ids = new Set(orderedCourses.flatMap(c => c.groups.flatMap(g => g.topics)));
  const needs: Record<string, string[]> = {};
  const orderedTopics: Topic[] = Array.from(ids, id => {
    const { version, lessons, ...topic } = topics[id];
    for (const lesson of lessons) {
      if (lesson.needs?.length) needs[lesson.id] = lesson.needs;
    }
    return { ...topic, lessons: lessons.map(l => l.id) };
  });
  return { courses: orderedCourses, defaultCourse: order.defaultCourse, topics: orderedTopics, needs };
}
export const catalog = resolveCurriculum(files);
