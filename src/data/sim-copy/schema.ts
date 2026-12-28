import { z } from 'zod';

/** A renderer owns the available actions and live values. Editors may change
 * wording and move a value inside its sentence, never rebind a task's check. */
const text = z.string().regex(/\S/).refine(value => {
  const found = slots(value);
  return found.every((_, index) => found.includes('[[' + (index + 1) + ']]'));
}, 'יש לשמור כל מספר מקום פעם אחת');
const messages = z.record(z.string().regex(/^[a-zA-Z]\w*$/), text);
const tasks = z.record(z.string().regex(/^[a-zA-Z]+\d+$/), z.strictObject({
  ask: text.optional(), ask2: text.optional(), ask3: text.optional(), why: text.optional(), why2: text.optional(), text: text.optional(),
}).refine(t => !!t.ask || !!t.text, 'Missing task prompt'));
const goals = z.record(z.string().regex(/^[a-zA-Z]+\d+$/), z.strictObject({
  def: text.optional(), why: text, chip: text.optional(),
}));

export const simCopySchema = z.strictObject({
  opening: messages.optional(), tasks: tasks.optional(), goals: goals.optional(),
  quiz: messages.optional(), readouts: messages.optional(), diagram: messages.optional(), controls: messages.optional(),
  answers: messages.refine(options => new Set(Object.values(options).map(v => v.trim())).size === Object.keys(options).length,
    'לכל אפשרות דרושה תווית אחרת').optional(),
  scenes: z.record(z.string(), messages).optional(), loci: z.record(z.string(), messages).optional(),
});
export type SimCopy = z.output<typeof simCopySchema>;

export function slots(template: string): string[] {
  return template.match(/\[\[\d+\]\]/g) ?? [];
}

/** Each word, task and live interpolation must stay connected to the component
 * that consumes it. Reject unbound values before saving to the content branch. */
type Branch = { [key: string]: string | Branch };
export function copyContract(record: SimCopy): z.ZodType {
  const visit = (node: string | Branch): z.ZodType => {
    if (typeof node !== 'string') return z.strictObject(Object.fromEntries(
      Object.entries(node).map(([key, child]) => [key, visit(child)]),
    ));
    const expected = slots(node).sort().join(' ');
    return text.refine(value => slots(value).sort().join(' ') === expected, 'יש לשמור על הערכים המשתנים ' + expected);
  };
  return simCopySchema.and(visit(record));
}
