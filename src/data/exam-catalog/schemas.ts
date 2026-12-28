/** Used for both CMS save validation and the published data. Keep imports free of exam content. */
import { z } from 'zod';
import { identifier, lesson, positive, text, topic, unique, unit, url } from './base.ts';

export const questionPart = z.strictObject({
  parts: text, technique: text,
  // Removed material (e.g. arithmetic sequences) is described but has no unit.
  units: z.array(unit).default([]),
});
export const question = z.strictObject({
  n: positive, page: positive, answerPage: positive.optional(), topic, level: z.literal([1, 2, 3]),
  outside: z.boolean().default(false), asks: text, parts: z.array(questionPart).min(1),
  video: url.regex(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}(?:&|$)/).optional(),
});
const playlist = url.regex(/^https:\/\/www\.youtube\.com\/playlist\?list=/).optional();
const sittingId = z.string().regex(/^(572|582)-\d{4}-[123689]$/);
export const sittingSchema = z.strictObject({
  id: sittingId, paperId: identifier, answerId: identifier.optional(), playlist, guyai: url.optional(),
  solution: url.optional(), solutionId: identifier.optional(),
  questions: z.array(question.extend({
    skills: z.array(text).min(1), extraId: identifier.optional(), extraLabel: text.optional(),
  })).length(5),
}).superRefine((s, ctx) => {
  if (s.paperId !== 'paper-' + s.id) ctx.addIssue({ code: 'custom', message: 'Incorrect paper reference' });
  if (s.answerId && !['answers-572-', 'answers-582-'].some(prefix => s.answerId === prefix + s.id.slice(4)))
    ctx.addIssue({ code: 'custom', path: ['answerId'], message: 'Answer key belongs to another sitting' });
  if (!!s.solutionId === !!s.solution) ctx.addIssue({ code: 'custom', message: 'Select a worked solution or provide its URL' });
  s.questions.forEach((q, i) => {
    if (q.n !== i + 1 || !!q.answerPage !== !!s.answerId || !!q.extraId !== !!q.extraLabel)
      ctx.addIssue({ code: 'custom', path: ['questions', i], message: 'Verify number, answer page and extra solution' });
  });
});
export const otherPaperSchema = z.strictObject({
  id: z.string().regex(/^(571|581|472|482)-\d{4}-[123689]$/),
  paper: url, answers: url.optional(), playlist, solution: url, questions: z.array(question).min(1),
}).refine(s => unique(s.questions.map(q => q.n)) && s.questions.every(q => !!q.answerPage === !!s.answers),
  'Question numbers must be unique and every answer page needs a document');

const asset = { id: identifier, title: text, url, source: text };
const count = z.int().nonnegative();
export const assetSchema = z.discriminatedUnion('access', [
  z.strictObject({ ...asset, access: z.enum(['free', 'register', 'unknown']) }),
  z.strictObject({ ...asset, access: z.literal('counts'), free: count, members: count, paid: count }),
]);
export const lessonLinks = z.strictObject({ lesson, assets: identifier.array().min(1).refine(unique) });

const fragment = z.string().regex(/^(?:page=|q)[1-9]\d*$/).optional();
const linkedQuestion = z.strictObject({ n: positive, asks: text, units: unit.array().min(1), fragment, solutionFragment: fragment });
export const mockSchema = z.strictObject({
  id: identifier, title: text, source: text, site: text, note: text, year: z.string().regex(/^\d{4}$/).optional(),
  resourceId: identifier.optional(), paper: url.optional(), solution: url.optional(), questions: linkedQuestion.array().min(1),
}).refine(m => !!m.resourceId !== !!m.paper && unique(m.questions.map(q => q.n)),
  'Provide one paper reference and use unique question numbers');

export const pattern = z.strictObject({ id: identifier, pattern: text, how: text, exams: sittingId.array().min(1).refine(unique) });

const provenance = {
  source: url, official: z.boolean(), asOf: z.string().regex(/^\d{4}-\d\d(-\d\d)?$/).optional(), note: text.optional(),
};
export const fact = z.strictObject({ value: text, ...provenance });
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
export const slot = z.strictObject({ date: z.iso.date(), start: time.optional(), end: time.optional() })
  .refine(s => (!s.start && !s.end) || !!(s.start && s.end && s.end > s.start), 'Check exam hours');
export const date = fact.extend({ label: text, draft: z.boolean(), slot });
export const examFactsSchema = z.strictObject({
  code: text, schedule: url,
  policy: z.strictObject({ durationMinutes: positive, picks: positive.min(2).max(5), extraMultiplier: z.number().min(1) }),
  duration: fact, structure: fact, chapters: fact, points: fact, adapted: fact, weight: fact, aids: fact, formulaSheet: fact,
  removed: z.strictObject({ ...provenance, prefix: text, heading: text, warning: text, items: text.array().min(1) }),
  winter: date, summerA: date, summerB: date,
}).refine(f => f.winter.slot.date < f.summerA.slot.date && f.summerA.slot.date < f.summerB.slot.date,
  'Exam dates must be in chronological order');

export const settingsSchema = z.strictObject({
  sheet: url, heading: text, instructions: text,
  formats: z.strictObject({ minutes: positive, questions: positive, choose: positive.optional(), description: text }).array().min(1),
  chapters: z.strictObject({ id: text, name: text }).array().min(1),
  groups: z.strictObject({ id: identifier, title: text, about: text, tests: identifier.array().min(1), lessons: lesson.array().default([]) }).array().min(1),
});

export const guidanceSchema = z.strictObject({ id: identifier, units: unit.array().min(1), step: text });
const mapping = z.strictObject({ topic, unit });
export const fallbackSchema = z.strictObject({
  step: text,
  units: mapping.array().refine(rows => unique(rows.map(r => r.topic))),
  wholeTopics: mapping.array().refine(rows => unique(rows.map(r => r.unit))),
});
