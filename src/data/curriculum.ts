/**
 * Topics and lessons. Each topic is described in its own file, topics/<id>/topic.ts; here they are only listed.
 * Which topics make up a course, and in what order, is in courses.ts. How to add one: docs/courses.md.
 * Lesson id === path of the mdx file under src/content/lessons. Scripts load this file with plain node, so there is no import.meta.glob here.
 */
import type { Topic } from './topics/types.ts';
import analytic from './topics/analytic/topic.ts';
import vectors from './topics/vectors/topic.ts';
import space from './topics/space/topic.ts';
import complex from './topics/complex/topic.ts';
import complexSequences from './topics/complex-sequences/topic.ts';
import expLog from './topics/exp-log/topic.ts';
import growth from './topics/growth/topic.ts';
import sequences from './topics/sequences/topic.ts';
import g10Algebra from './topics/g10-algebra/topic.ts';
import g10Functions from './topics/g10-functions/topic.ts';
import g10Derivative from './topics/g10-derivative/topic.ts';
import g10Roots from './topics/g10-roots/topic.ts';
import g10Extremum from './topics/g10-extremum/topic.ts';
import g10Geometry from './topics/g10-geometry/topic.ts';
import g10Trig from './topics/g10-trig/topic.ts';
import g10Lines from './topics/g10-lines/topic.ts';
import g10Statistics from './topics/g10-statistics/topic.ts';
import g10Probability from './topics/g10-probability/topic.ts';
import g9Algebra from './topics/g9-algebra/topic.ts';
import g9Graphs from './topics/g9-graphs/topic.ts';
import g9Geometry from './topics/g9-geometry/topic.ts';
import g9Similarity from './topics/g9-similarity/topic.ts';
import g9Probability from './topics/g9-probability/topic.ts';
export type { Topic };
export type TopicId = 'analytic' | 'vectors' | 'space' | 'complex' | 'complex-sequences' | 'exp-log' | 'growth' | 'sequences'
  | 'g10-algebra' | 'g10-functions' | 'g10-derivative' | 'g10-roots' | 'g10-extremum' | 'g10-geometry' | 'g10-trig' | 'g10-lines' | 'g10-statistics' | 'g10-probability'
  | 'g9-algebra' | 'g9-graphs' | 'g9-geometry' | 'g9-similarity' | 'g9-probability';

/** PUBLIC_DRAFTS=1 (a local preview) shows topics that are not ready, exactly as students will see them. */
const DRAFTS = import.meta.env?.PUBLIC_DRAFTS === '1';
/** Every topic, also those that are still being written. For building pages, checks and lookups by id. */
export const ALL_TOPICS: Topic[] = [
  analytic, vectors, space, complex, complexSequences, expLog, growth, sequences,
  g10Algebra, g10Functions, g10Derivative, g10Roots, g10Extremum, g10Geometry, g10Trig, g10Lines, g10Statistics, g10Probability,
  g9Algebra, g9Graphs, g9Geometry, g9Similarity, g9Probability,
].map((t) => (DRAFTS ? { ...t, ready: true } : t));
/** The topics that students see. Every list on the site is made from these. */
export const TOPICS = ALL_TOPICS.filter((t) => t.ready);
export const topicOf = (id: string) => ALL_TOPICS.find((t) => t.id === id);
/** The topic of a lesson or unit id. */
export const topicOfLesson = (id: string) => ALL_TOPICS.find((t) => t.lessons.includes(id.split('/').slice(0, 2).join('/')));
/** Lessons of every topic, also of hidden ones. */
export const ALL_LESSONS = ALL_TOPICS.flatMap((t) => t.lessons);
