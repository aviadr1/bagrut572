/** Test logic without React: drawing the lesson test and summing up results. */
import type { Exercise } from '../data/types';

const shuffled = <T>(list: T[], random: () => number): T[] =>
  list.map((x) => [random(), x] as const).sort((a, b) => a[0] - b[0]).map(([, x]) => x);

/** Takes items from the units in turn, so every unit is tested, prefers a level not yet taken from that unit, and orders by level. */
export function drawTest(items: Exercise[], size = 8, random: () => number = Math.random): Exercise[] {
  const units = new Map<string, Exercise[]>();
  for (const e of shuffled(items, random)) units.set(e.unit ?? e.lesson, [...(units.get(e.unit ?? e.lesson) ?? []), e]);
  const want = Math.min(items.length, Math.max(size, units.size));
  const picked: Exercise[] = [];
  while (picked.length < want) for (const pool of shuffled([...units.values()], random)) {
    if (picked.length >= want) break;
    const fresh = pool.findIndex((e) => !picked.some((p) => (p.unit ?? p.lesson) === (e.unit ?? e.lesson) && p.level === e.level));
    const [e] = pool.splice(Math.max(0, fresh), 1);
    if (e) picked.push(e);
  }
  return picked.sort((a, b) => a.level - b.level);
}

export const percent = (right: number, total: number) => (total ? Math.round((100 * right) / total) : 0);

export interface UnitScore { unit: string; right: number; total: number }
/** right[i] tells whether exercises[i] was answered correctly. Units come out in file order. */
export function byUnit(exercises: Exercise[], right: boolean[]): UnitScore[] {
  const map = new Map<string, UnitScore>();
  exercises.forEach((e, i) => {
    const unit = e.unit ?? e.lesson, s = map.get(unit) ?? { unit, right: 0, total: 0 };
    s.total++; if (right[i]) s.right++;
    map.set(unit, s);
  });
  return [...map.values()].sort((a, b) => a.unit.localeCompare(b.unit));
}
/** The passing rule in words, from the same numbers as the score. */
export const ruleText = (mistakes: number) => (mistakes === 0 ? 'כדי לעבור צריך לענות נכון על הכול.' : mistakes === 1 ? 'אפשר לטעות בשאלה אחת ועדיין לעבור.' : `אפשר לטעות ב־${mistakes} שאלות ועדיין לעבור.`);
