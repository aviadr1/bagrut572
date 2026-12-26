import { ALL_LESSONS } from '../data/curriculum';
export const LEVEL_NAMES: Record<number, string> = { 1: 'חימום', 2: 'רגיל', 3: 'מאתגר', 4: 'רמת בגרות' };
/** Lesson id that an entry (lesson or unit) belongs to. */
export const lessonIdOf = (id: string) => id.split('/').slice(0, 2).join('/');
export const isUnitId = (id: string) => id.split('/').length === 3 && ALL_LESSONS.includes(lessonIdOf(id));
/** Units of a lesson in file order. */
export const unitsOf = <T extends { id: string }>(entries: T[], lessonId: string): T[] =>
  entries.filter((e) => e.id.startsWith(`${lessonId}/`)).sort((a, b) => a.id.localeCompare(b.id));
