import { z } from 'zod';
import { checkMoment } from './read.ts';

const text = z.string().regex(/\S/);
const record = z.strictObject({
  version: z.number().refine(v => v === 1),
  id: z.string().regex(/^[a-z0-9-]+\/[A-Z][A-Za-z0-9]*$/),
  title: text, instructions: text, question: text,
  options: z.array(z.strictObject({ id: text, label: text })).min(2).max(4),
  caption: text.optional(), headers: z.array(text).min(1).optional(),
  cases: z.array(z.strictObject({
    id: text, text, summary: text, explanation: text.optional(),
  })).min(1).optional(),
});
export type Moment = z.input<typeof record>;
export const momentSchema = record.superRefine((v, ctx) => {
  try { checkMoment(v); }
  catch (e) { ctx.addIssue({ code: 'custom', message: (e as Error).message }); }
});
