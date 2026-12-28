import type { Topic } from './topics/types.ts';
import { catalog } from './syllabus/catalog.ts';
export type { Topic };
export type { TopicId } from './syllabus/schema.ts';

/** PUBLIC_DRAFTS=1 (a local preview) shows topics that are not ready, exactly as students will see them. */
const DRAFTS = import.meta.env?.PUBLIC_DRAFTS === '1';
/** Every topic, also those that are still being written. For building pages, checks and lookups by id. */
export const ALL_TOPICS: Topic[] = catalog.topics.map((t) => (DRAFTS ? { ...t, ready: true } : t));
/** The topics that students see. Every list on the site is made from these. */
export const TOPICS = ALL_TOPICS.filter((t) => t.ready);
export const topicOf = (id: string) => ALL_TOPICS.find((t) => t.id === id);
/** The topic of a lesson or unit id. */
export const topicOfLesson = (id: string) => ALL_TOPICS.find((t) => t.lessons.includes(id.split('/').slice(0, 2).join('/')));
/** Lessons of every topic, also of hidden ones. */
export const ALL_LESSONS = ALL_TOPICS.flatMap((t) => t.lessons);
