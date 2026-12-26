/** What the student has done in a unit, worked out from the progress store. Browser only. */
import { getResults, isLessonDone, statusFrom } from './progress';

/** Exercises are [id, number of parts]. */
export interface UnitInfo { id: string; title: string; practice: [string, number][]; quiz: [string, number][] }
export type Step = 'read' | 'watch' | 'practice' | 'quiz';
export interface UnitState { read: boolean; watched: boolean; solved: number; practice: number; score: number | null; quiz: number; started: boolean; done: boolean }

const WATCHED = 'bagrut572:watched';
const LAST = 'bagrut572:last-unit';
const load = <T>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback; } catch { return fallback; }
};
const save = (key: string, value: unknown) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked: the page still works */ }
};

export const isWatched = (id: string) => load<string[]>(WATCHED, []).includes(id);
export const markWatched = (id: string) => { if (!isWatched(id)) save(WATCHED, [...load<string[]>(WATCHED, []), id]); };
export const getLast = () => load<{ id: string; step: Step } | null>(LAST, null);
export const setLast = (id: string, step: Step) => save(LAST, { id, step });

export function stateOf(u: UnitInfo): UnitState {
  const results = getResults();
  const solved = (list: [string, number][]) => list.filter(([id, n]) => statusFrom(results[id], n) === 'solved').length;
  const read = isLessonDone(u.id);
  const taken = u.quiz.length > 0 && u.quiz.every(([id]) => results[id]);
  const practised = solved(u.practice);
  return {
    read, watched: isWatched(u.id), solved: practised, practice: u.practice.length,
    score: taken ? solved(u.quiz) : null, quiz: u.quiz.length,
    started: read || practised > 0 || u.quiz.some(([id]) => results[id]),
    done: read && (taken || !u.quiz.length),
  };
}

/** Where to go on: the unit left in the middle, otherwise the first unfinished one after it. Null if nothing was started or all is done. */
export function resumeIn(units: UnitInfo[]): { unit: UnitInfo; step: Step } | null {
  const last = getLast();
  const at = units.findIndex((u) => u.id === last?.id);
  if (at < 0 && !units.some((u) => stateOf(u).started)) return null;
  if (at >= 0 && !stateOf(units[at]).done) return { unit: units[at], step: last!.step };
  const next = [...units.slice(at + 1), ...units.slice(0, at + 1)].find((u) => !stateOf(u).done);
  return next ? { unit: next, step: 'read' } : null;
}
export const linkTo = (r: { unit: UnitInfo; step: Step }) => `/lessons/${r.unit.id}/${r.step === 'read' ? '' : `#${r.step}`}`;
