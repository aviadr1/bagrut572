/** Units and topics as slabs of the spiral. Browser only. */
import type { Slab } from './spiral-picker';
import { getLastOf, linkTo, resumeIn, stateOf, type UnitInfo } from './unit-state';

/** `n` of `of`: place of the unit in its lesson. Titles are plain text. */
export interface MapUnit extends UnitInfo { topic: string; lesson: string; lessonNo: number; n: number; of: number; level: string; minutes: number }
export const countText = (units: UnitInfo[]) => {
  const done = units.filter((u) => stateOf(u).done).length;
  return `${units.length} יחידות${done ? `, הושלמו ${done}` : ''}`;
};
/** Slabs of units, and the place to go on from: the unit left in the middle, the next one, or the first. */
export function unitSlabs(units: MapUnit[]): { slabs: Slab[]; at: number } {
  const resume = resumeIn(units), last = getLastOf(units)?.id;
  const slabs = units.map((u): Slab => {
    const s = stateOf(u);
    return {
      topic: u.topic, label: String(u.n), done: s.done, group: String(u.lessonNo), tag: `שיעור ${u.lessonNo}: ${u.lesson}`, title: u.title,
      meta: [`יחידה ${u.n} מתוך ${u.of}`, u.level, `${u.minutes} דקות קריאה`, s.learned || s.read ? 'נקרא' : '', s.solved ? `תרגול ${s.solved} מתוך ${s.practice}` : '', s.score !== null ? `ציון ${s.score}` : ''].filter(Boolean).join(', '),
      action: s.done ? 'לחזור על זה' : s.started || last === u.id ? 'להמשיך' : 'להתחיל ללמוד',
      href: resume?.unit.id === u.id ? linkTo(resume) : `/lessons/${u.id}/`,
    };
  });
  return { slabs, at: Math.max(0, units.findIndex((u) => u.id === resume?.unit.id)) };
}
