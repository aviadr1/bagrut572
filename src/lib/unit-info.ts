/** Build-time description of a unit, embedded in pages so the browser can work out its progress. */
import type { CollectionEntry } from 'astro:content';
import { EXERCISES } from '../data/exercises';
import type { UnitInfo } from './unit-state';

export function unitInfo(entry: CollectionEntry<'lessons'>): UnitInfo {
  const own = EXERCISES.filter((e) => e.unit === entry.id);
  return { id: entry.id, title: entry.data.title, practice: own.filter((e) => e.use !== 'quiz').map((e) => [e.id, e.parts.length]), quiz: own.filter((e) => e.use === 'quiz').length };
}
