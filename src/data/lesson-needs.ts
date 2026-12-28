import { catalog } from './syllabus/catalog.ts';

/**
 * The lessons that a lesson leans on, for a plan that cannot hold everything. Only the direct ones: theirs follow.
 * The closing unit of a needed lesson is not needed: it only puts its techniques together.
 * Judged by reading the units and the links between them. A lesson that is not here can be learned alone.
 */
export const LESSON_NEEDS: Record<string, string[]> = catalog.needs;
