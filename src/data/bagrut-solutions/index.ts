import type { BagrutFullSolution } from './types.ts';
import { COMPLEX_SOLUTIONS } from './complex.ts';

export const BAGRUT_SOLUTIONS: Record<string, BagrutFullSolution> = Object.fromEntries(
  [...COMPLEX_SOLUTIONS].map((s) => [s.id, s]),
);
