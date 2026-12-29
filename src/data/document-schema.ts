import { z } from 'zod';

const text = z.string().refine(s => s.trim() !== '', 'נדרש תוכן');
export const outbound = z.string().regex(/^https?:\/\//i).refine(url => URL.canParse(url), 'כתובת קישור לא תקינה');
const source = z.strictObject({ title: text, url: outbound });
const reading = { story: z.never().optional(), level: z.never().optional(), technique: z.never().optional(), title: text, summary: text, minutes: z.number().int().positive(), goals: z.array(text).default([]) };
/** `story`: the real problem the lesson opens with, in one line. Units, the ideas page and the home page lead to the lesson through it. */
export const overviewSchema = z.strictObject({ ...reading, story: text.max(200) });
export const unitSchema = z.strictObject({
  ...reading, minutes: reading.minutes.max(8), level: z.number().int().min(1).max(4), technique: text,
  // Existing lessons can have more than two goals. Flag these for review without discarding any.
  goals: z.array(text).min(1),
});
export const lessonSchema = z.union([unitSchema, overviewSchema]);
export const ideaSchema = z.strictObject({ title: text, question: text, sources: z.array(source).min(1) });
export const proofSchema = z.strictObject({
  title: text, question: text, formulas: z.array(text).min(1), unit: text, order: z.number(),
  sources: z.array(source).default([]),
});
