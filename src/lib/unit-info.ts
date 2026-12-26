/** Build-time description of a unit, embedded in pages so the browser can work out its progress. */
import type { CollectionEntry } from 'astro:content';
import { EXERCISES } from '../data/exercises';
import type { Topic } from '../data/curriculum';
import type { MapUnit } from './spiral-units';
import { plainMath } from './plain-math';
import type { UnitInfo } from './unit-state';
import { LEVEL_NAMES, unitsOf } from './units';

export function unitInfo(entry: CollectionEntry<'lessons'>): UnitInfo {
  const own = EXERCISES.filter((e) => e.unit === entry.id);
  return { id: entry.id, title: entry.data.title, practice: own.filter((e) => e.use !== 'quiz').map((e) => [e.id, e.parts.length]), quiz: own.filter((e) => e.use === 'quiz').length };
}

/** Every unit of a topic with its place, for the spiral. A lesson without units counts as one unit. */
export function mapUnits(all: CollectionEntry<'lessons'>[], topic: Topic): MapUnit[] {
  return topic.lessons.map((id) => all.find((l) => l.id === id)).filter((l) => l !== undefined).flatMap((l, k) => {
    const list = unitsOf(all, l.id);
    return (list.length ? list : [l]).map((u, i, own) => ({
      ...unitInfo(u), title: plainMath(u.data.title), topic: topic.id, lesson: plainMath(l.data.title), lessonNo: k + 1, n: i + 1, of: own.length,
      level: u.data.level ? LEVEL_NAMES[u.data.level] : '', minutes: u.data.minutes,
    }));
  });
}
/** JSON for an inline script tag. */
export const inlineJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
