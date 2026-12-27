/** The course a page shows, in the browser. It is decided in the head, by course-head.js. */
import { useSyncExternalStore } from 'react';
import { courseById, DEFAULT_COURSE, type Course, type CourseId } from '../data/courses';

declare global { interface Window { course: { show(id: string): void; choose(id: string): void } } }
/** Null while the home page asks which one. */
export const currentCourse = (): CourseId | null => courseById(document.documentElement.dataset.course)?.id ?? null;
/** True for an element of the course that is shown, and for one of no course in particular. */
export const isInCourse = (el: Element) => {
  const own = el.closest<HTMLElement>('[data-for]');
  return !own || own.dataset.for!.split(' ').includes(document.documentElement.dataset.course!);
};
/** For a link to something of another course: shows that course, so the reader sees what the link promised. */
export const showCourseOf = (el: Element | null | undefined) => {
  if (el && !isInCourse(el)) window.course.show(el.closest<HTMLElement>('[data-for]')!.dataset.for!.split(' ')[0]!);
};
const never = () => () => {};
/** Changing the course loads the page again, so a component only needs the one it started with. The server renders the default course. */
export const useCourse = (): Course => courseById(useSyncExternalStore(never, () => currentCourse() ?? DEFAULT_COURSE, () => DEFAULT_COURSE))!;
