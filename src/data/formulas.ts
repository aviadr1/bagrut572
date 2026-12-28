import type { z } from 'zod';
import type { TopicId } from './curriculum';
import { checkUnique, readAids } from './aids/read';
import { formulaFile, type formulaSchema } from './aids/schema';

/** Official means present on the course's Ministry sheet. For 572 we checked
 * 5-MATH-Formula_NEW.pdf on 2026-12-26 (cis notation and +C differ).
 * Grade 10 uses the 4-unit sheet (sheet G, see docs/grade10-plan.md).
 * December 2026 comparison: all line formulas and the power, product and
 * composite rules appear there. The sum and constant multiple rules do not. */
export type Formula = z.infer<typeof formulaSchema>;
export type FormulaGroup = z.infer<typeof formulaFile>['groups'][number] & { topic: TopicId };

const files = import.meta.glob('./aids/formulas/*.yaml', { eager: true, query: '?raw', import: 'default' });
export const FORMULAS: FormulaGroup[] = readAids(files, formulaFile,
  (data) => data.groups.flatMap((g) => g.items.map((f) => f.link)),
).flatMap(({ topic, data }) => data.groups.map((g) => ({ ...g, topic })));

checkUnique(FORMULAS.map((g) => g.id), 'formula group id');
checkUnique(FORMULAS.flatMap((g) => g.items.map((f) => f.id)), 'formula id');
