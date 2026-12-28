import { z } from 'zod';

const text = z.string().regex(/\S/, 'Expected non-empty text');
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const unit = z.string().regex(/^[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/);
const link = z.string().regex(/^[a-z0-9-]+\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/);
const version = z.literal(1);
const ordered = { version, order: z.number().int().positive() };
const distinct = (values: string[]) => new Set(values).size === values.length;

export const formulaSchema = z.strictObject({
  id, title: text, tex: text, link, note: text.optional(), official: z.boolean().optional(), keys: text.optional(),
});
export const formulaFile = z.strictObject({
  ...ordered,
  groups: z.array(z.strictObject({ id, title: text, items: z.array(formulaSchema).min(1) })).min(1)
    .refine((groups) => distinct(groups.map((g) => g.id)), 'Duplicate formula group id')
    .refine((groups) => distinct(groups.flatMap((g) => g.items.map((f) => f.id))), 'Duplicate formula id'),
});

export const motivationFile = z.strictObject({
  ...ordered,
  entries: z.array(z.strictObject({ unit, text: text.max(420) }))
    .refine((entries) => distinct(entries.map((e) => e.unit)), 'Duplicate motivation unit'),
});

export const sheetFile = z.strictObject({
  version,
  triage: z.array(z.strictObject({ see: text, tool: text })),
  mistakes: z.array(text),
});

export const optionIds = ['a', 'b', 'c', 'd'] as const;
const optionId = z.enum(optionIds);
const option = z.strictObject({ id: optionId, text });
const question = z.strictObject({
  id, cue: text, unit, why: text, correct: optionId,
  options: z.tuple([option, option, option, option])
    .refine((opts) => distinct(opts.map((o) => o.id)), 'Duplicate option id')
    .refine((opts) => distinct(opts.map((o) => o.text)), 'Duplicate option text'),
});
export const triageFile = z.strictObject({
  ...ordered,
  items: z.array(question).refine((items) => distinct(items.map((q) => q.id)), 'Duplicate triage id'),
});
export type TriageFile = z.infer<typeof triageFile>;
