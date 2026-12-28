import { keyed } from './exam-catalog/base.ts';
import { pattern } from './exam-catalog/schemas.ts';
import { MOED, SITTINGS } from './exam-catalog/papers.ts';
import patterns from './exam-catalog/patterns.json' with { type: 'json' };

/** The public map and the per-part index are projections of the same sitting. */
export const EXAM_MAP = SITTINGS.map(s => ({
  id: s.id, exam: s.exam, year: s.year, season: s.folder < 6 ? 'winter' as const : 'summer' as const,
  moed: MOED[s.folder]!.replace(/^קיץ, /, ''), url: s.paper,
  questions: s.questions.map(({ n, topic, skills }) => ({ n, topic, skills })),
}));
export type ExamSitting = typeof EXAM_MAP[number];
export type ExamQuestion = ExamSitting['questions'][number];
function exampleLabel(id: string) {
  const exam = EXAM_MAP.find(s => s.id === id);
  if (!exam?.questions.some(q => q.topic === 'complex-sequences')) throw new Error('Invalid complex sequence example: ' + id);
  const season = exam.season === 'winter' ? 'חורף' : 'קיץ';
  return [exam.exam, season, exam.year, ...(exam.season === 'summer' ? [exam.moed] : [])].join(' ');
}
export const COMPLEX_SEQ_PATTERNS = keyed(pattern.array().parse(patterns), 'patterns')
  .map(({ id, exams, ...row }) => ({ ...row, exams: exams.map(exampleLabel) }));
