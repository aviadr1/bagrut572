import type { TopicId } from '../curriculum.ts';

/** Editorial requirements for every ready unit (AGENTS.md). */
const emphasis = new Set<TopicId>(['sequences', 'complex', 'complex-sequences']);
export const unitPolicy = {
  minUnits: 3, maxUnits: 8,
  minQuiz: 3, maxQuiz: 5,
  minPractice: (topic: TopicId) => emphasis.has(topic) ? 6 : 4,
};
