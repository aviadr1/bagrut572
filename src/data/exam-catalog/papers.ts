/** One record per sitting. Paper and answer page numbers are independent.
 * The summer 2023 answers for 572 deliberately point to the corresponding 582 file. */
import { z } from 'zod';
import { resourceById, RESOURCES } from '../resources.ts';
import { keyed } from './base.ts';
import { question, sittingSchema, otherPaperSchema } from './schemas.ts';
import main from './sittings.json' with { type: 'json' };
import others from './other-papers.json' with { type: 'json' };

export const MOED: Record<number, string> = { 1: 'חורף', 2: 'חורף, נבצרים', 3: 'חורף, מועד מאוחר', 6: 'קיץ, מועד א', 8: 'קיץ, מועד ב', 9: 'קיץ, מועד מיוחד' };
const mainExam = z.enum(['572', '582']);
const otherExam = z.enum(['571', '581', '472', '482']);
function identity<T extends string>(id: string, code: z.ZodType<T>) {
  const [exam, year, folder] = id.split('-');
  return { exam: code.parse(exam), year: Number(year), folder: Number(folder) };
}
export const SITTINGS = keyed(sittingSchema.array().parse(main), 'sittings').map(s => ({
  ...s, ...identity(s.id, mainExam),
  paper: resourceById(s.paperId, 'exam').url,
  solution: s.solutionId ? resourceById(s.solutionId, 'solution').url : s.solution!,
  answers: s.answerId && resourceById(s.answerId, 'solution').url,
}));

/** The archive table shows the matching paper's own answer key. For the two
 * summer 2023 papers it used Melumad in both the answer and worked roles.
 * Question pages separately deep-link the shared official 582 answer PDFs. */
export function archiveAnswer(key: string) {
  const official = RESOURCES.find(r => r.id === 'answers-' + key);
  const alternate = SITTINGS.find(s => s.id === key)?.solutionId;
  return official ?? (alternate ? resourceById(alternate, 'solution') : undefined);
}
export const OTHER_PAPERS = keyed(otherPaperSchema.array().parse(others), 'other-papers')
  .map(s => ({ ...s, ...identity(s.id, otherExam) }));

/** The legacy ID remains a lookup key, while public pages and Ovad links use -qN. */
export function realQuestion<T extends string>(
  s: { id: string; exam: T; year: number; folder: number; paper: string; answers?: string },
  { n, topic, level, asks, outside, parts, page, answerPage }: z.output<typeof question>,
) {
  return {
    id: s.id + '-' + n, exam: s.exam, year: s.year, folder: s.folder, moed: MOED[s.folder]!,
    n, topic, level, asks, outside, parts, page, paper: s.paper + '#page=' + page,
    ...(answerPage && { answers: s.answers + '#page=' + answerPage }),
  };
}
