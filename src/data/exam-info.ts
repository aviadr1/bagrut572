import type { z } from 'zod';
import { date, examFactsSchema, fact, slot } from './exam-catalog/schemas.ts';
import facts from './exam-catalog/facts.json' with { type: 'json' };

const { policy, schedule, removed, winter, summerA, summerB, ...rest } = examFactsSchema.parse(facts);
const { items, prefix, heading, warning, ...source } = removed;
const scheduledFact = ({ label, draft, ...f }: z.output<typeof date>) => f;
export const EXAM_DATES = [winter, summerA, summerB];
export const EXAM_POLICY = policy;
export const EXAM_SCHEDULE_PAGE = schedule;
export const EXCLUSIONS = items;
export const EXCLUSION_TITLE = heading;
export const EXCLUSION_WARNING = warning;
export const EXAM_INFO = {
  ...rest, removed: { ...source, value: prefix + ': ' + items.join('; ') + '.' },
  winter: scheduledFact(winter), summerA: scheduledFact(summerA), summerB: scheduledFact(summerB),
};
export type ExamFact = z.output<typeof fact> & { slot?: z.output<typeof slot> };
