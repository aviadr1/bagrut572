/** Build-time description of a unit, embedded in pages so the browser can work out its progress. */
import type { CollectionEntry } from 'astro:content';
import { EXERCISES } from '../data/exercises';
import type { UnitInfo } from './unit-state';

export function unitInfo(entry: CollectionEntry<'lessons'>): UnitInfo {
  const own = EXERCISES.filter((e) => e.unit === entry.id);
  const ids = (quiz: boolean) => own.filter((e) => (e.use === 'quiz') === quiz).map((e): [string, number] => [e.id, e.parts.length]);
  return { id: entry.id, title: entry.data.title, practice: ids(false), quiz: ids(true) };
}
