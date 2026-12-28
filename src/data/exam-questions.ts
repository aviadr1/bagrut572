import { realQuestion, SITTINGS } from './exam-catalog/papers.ts';
export { MOED } from './exam-catalog/papers.ts';

/** Descriptions and teaching references only. Link to the original Ministry pages. */
export const REAL_QUESTIONS = SITTINGS.flatMap(s => s.questions.map(q => realQuestion(s, q)));
export type RealQuestion = typeof REAL_QUESTIONS[number];
export type ExamPart = RealQuestion['parts'][number];
