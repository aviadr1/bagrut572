import { OTHER_PAPERS, realQuestion } from './exam-catalog/papers.ts';

/** Selected questions from 571, 581, 472 and 482. Keep the order chosen by the editor. */
export const OTHER_QUESTIONS = OTHER_PAPERS.flatMap(s => s.questions.map(q => ({
  ...realQuestion(s, q), solution: s.solution,
})));
export type OtherQuestion = typeof OTHER_QUESTIONS[number];
export type OtherExam = OtherQuestion['exam'];

/** Newest first, and questions with an arithmetic part after the others. */
const sorted = (list: OtherQuestion[]) => [...list.filter((q) => !q.outside), ...list.filter((q) => q.outside)];
export const othersForUnit = (unit: string) => {
  const direct = sorted(OTHER_QUESTIONS.filter((q) => q.parts.some((p) => p.units.includes(unit))));
  if (direct.length > 1 || !/combined|exam-|bagrut/.test(unit)) return direct;
  const lesson = unit.slice(0, unit.lastIndexOf('/') + 1);
  const whole = OTHER_QUESTIONS.filter((q) => !direct.includes(q) && new Set(q.parts.flatMap((p) => p.units).filter((u) => u.startsWith(lesson))).size > 1);
  return [...direct, ...sorted(whole)];
};
export const othersForLesson = (lesson: string) => sorted(OTHER_QUESTIONS.filter((q) => q.parts.some((p) => p.units.some((u) => u.startsWith(`${lesson}/`)))));
export const othersForTopic = (topic: string) => sorted(OTHER_QUESTIONS.filter((q) => q.topic === topic));
