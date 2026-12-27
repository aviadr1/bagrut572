/** What the student has done in a unit, worked out from the progress store. Browser only. */
import { getGuided, isGuidedDone } from './interactive-progress';
import { passMark, getQuiz, getResults, isLessonDone, statusFrom } from './progress';

/** Exercises are [id, number of parts]. */
export interface UnitInfo { id: string; title: string; practice: [string, number][]; quiz: number }
export type Step = 'learn' | 'read' | 'watch' | 'practice' | 'quiz';
export interface UnitState { /** guided lesson finished */ learned: boolean; read: boolean; watched: boolean; solved: number; practice: number; /** best quiz score in percent */ score: number | null; passed: boolean; started: boolean; done: boolean }

const WATCHED = 'bagrut572:watched';
const LAST = 'bagrut572:last-unit';
/** The last unit of every topic, the latest first, so another course or topic does not erase the place. */
const PLACES = 'bagrut572:last-units';
const load = <T>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback; } catch { return fallback; }
};
const save = (key: string, value: unknown) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked: the page still works */ }
};

export const isWatched = (id: string) => load<string[]>(WATCHED, []).includes(id);
export const markWatched = (id: string) => { if (!isWatched(id)) save(WATCHED, [...load<string[]>(WATCHED, []), id]); };
export const getLast = () => load<{ id: string; step: Step } | null>(LAST, null);
export const setLast = (id: string, step: Step) => {
  const topic = (x: string) => x.split('/')[0];
  save(LAST, { id, step });
  save(PLACES, [{ id, step }, ...load<{ id: string; step: Step }[]>(PLACES, []).filter((p) => topic(p.id) !== topic(id))]);
};
/** The last one among these units. */
export const getLastOf = (units: { id: string }[]) => [getLast(), ...load<{ id: string; step: Step }[]>(PLACES, [])].find((p) => p && units.some((u) => u.id === p.id)) ?? null;

export function stateOf(u: UnitInfo): UnitState {
  const results = getResults();
  const solved = (list: [string, number][]) => list.filter(([id, n]) => statusFrom(results[id], n) === 'solved').length;
  const read = isLessonDone(u.id);
  const score = getQuiz(u.id)?.best ?? null, passed = score !== null && score >= passMark(u.quiz);
  const learned = isGuidedDone(u.id);
  const practised = solved(u.practice);
  return {
    learned, read, watched: isWatched(u.id), solved: practised, practice: u.practice.length,
    score, passed, started: learned || read || practised > 0 || score !== null,
    // The test is the proof: someone who knew the material before, or did not press the button under the explanation, is done too.
    done: u.quiz ? passed : read || learned,
  };
}

/** Where to go on: the unit left in the middle, otherwise the first unfinished one after it. Null if nothing was started or all is done. */
export function resumeIn(units: UnitInfo[]): { unit: UnitInfo; step?: Step } | null {
  const last = getLastOf(units);
  const at = units.findIndex((u) => u.id === last?.id);
  if (at < 0 && !units.some((u) => stateOf(u).started)) return null;
  if (at >= 0 && !stateOf(units[at]).done) return { unit: units[at], step: last!.step };
  const next = [...units.slice(at + 1), ...units.slice(0, at + 1)].find((u) => !stateOf(u).done);
  return next ? { unit: next } : null;
}
export const linkTo = (r: { unit: UnitInfo; step?: Step }) => {
  // Units used to open on the guided lesson, so 'learn' was saved also when nobody started it. Then the explanation comes first.
  const step = r.step === 'learn' && !getGuided(r.unit.id).at ? undefined : r.step;
  return `/lessons/${r.unit.id}/${step ? `#${step}` : ''}`;
};
