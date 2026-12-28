/** A graded test uses the same answers and figures as practice. Questions and
 * part slots identify a student's saved answers, even after a CMS save. */
import { z } from 'zod';
import type { TopicId } from '../curriculum.ts';
import { partSchema, figureSchema, decimalPattern } from '../exercises/schema.ts';
import { EXAM_POLICY } from '../exam-info.ts';
import { identifier, lesson, positive, text, unit } from './base.ts';

const part = partSchema.extend({
  slot: z.int().nonnegative(), review: z.union([unit, lesson]).optional(),
  // Keep a decimal string on disk so 33 1/3 points survive the editor's number widget.
  points: z.string().regex(decimalPattern).transform(Number).pipe(z.number().positive()),
});
const question = z.strictObject({
  id: identifier, title: text, stem: text.optional(), lesson, unit: unit.optional(), figure: figureSchema.optional(), parts: part.array().min(1),
});
const common = { id: identifier, title: text, blurb: text };
const schoolQuestion = question.extend({ number: positive, chapter: text.default('') });
const mockQuestion = question.extend({ number: z.literal([1, 2, 3, 4, 5]), chapter: z.enum(['א', 'ב']) });

function validateExam(e: { id: string; questions: z.output<typeof schoolQuestion>[] }, ctx: z.RefinementCtx, picks?: number) {
  const scores = e.questions.map(q => q.parts.reduce((total, p) => total + p.points, 0));
  const full = (n: number) => Math.abs(n - 100) < 1e-8;
  if (picks ? !scores.every(n => full(n * picks)) : !full(scores.reduce((a, b) => a + b, 0)))
    ctx.addIssue({ code: 'custom', path: ['questions'], message: 'Every valid selection must total 100 points' });
  if (picks && new Set(e.questions.map(q => q.chapter)).size > picks)
    ctx.addIssue({ code: 'custom', path: ['questions'], message: 'Selection cannot cover every chapter' });
  for (const [i, q] of e.questions.entries()) {
    if (q.unit && !q.unit.startsWith(q.lesson + '/'))
      ctx.addIssue({ code: 'custom', path: ['questions', i, 'unit'], message: 'Unit belongs to a different lesson' });
    if (q.number !== i + 1 || q.id !== e.id + '-q' + q.number)
      ctx.addIssue({ code: 'custom', path: ['questions', i], message: 'Question numbers and IDs must retain their saved positions' });
    for (const [j, p] of q.parts.entries()) {
      if (p.slot !== j)
        ctx.addIssue({ code: 'custom', path: ['questions', i, 'parts', j], message: 'Part slots must retain their saved positions' });
      if (p.optionFigures && (p.answer.kind !== 'choice' || p.optionFigures.length !== p.answer.options.length))
        ctx.addIssue({ code: 'custom', path: ['questions', i, 'parts', j], message: 'One figure per answer option' });
    }
  }
}
const format = <N extends number, C extends string>(q: z.output<typeof question> & { number: N; chapter: C }) => ({
  ...q, level: 4 as const, topic: q.lesson.split('/')[0] as TopicId, parts: q.parts.map(({ slot, ...p }) => p),
});
export const mockExamSchema = z.strictObject({ ...common, questions: mockQuestion.array().length(5) })
  .superRefine((e, ctx) => validateExam(e, ctx, EXAM_POLICY.picks))
  .transform(e => ({ ...e, questions: e.questions.map(format) }));
export const classTestSchema = z.strictObject({
  ...common, minutes: positive, choose: positive.optional(), questions: schoolQuestion.array().min(1),
}).superRefine((e, ctx) => validateExam(e, ctx, e.choose)).refine(e => (!e.choose || e.choose <= e.questions.length) &&
  e.questions.every(q => q.parts.every(p => p.review && unit.safeParse(p.review).success)), 'Check selection count and review units')
  .transform(e => ({ ...e, questions: e.questions.map(format) }));
