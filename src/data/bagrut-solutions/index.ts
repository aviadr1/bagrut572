import { solutionSchema, type BagrutFullSolution } from './types.ts';
import { keyed } from '../exam-catalog/base.ts';
import solutions from '../exam-catalog/solutions.json' with { type: 'json' };

export const BAGRUT_SOLUTIONS: Record<string, BagrutFullSolution> = Object.fromEntries(
  keyed(solutionSchema.array().parse(solutions), 'solutions').map(s => [s.id, s]),
);
