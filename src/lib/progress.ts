/**
 * Student progress, kept only in this browser (localStorage). Safe to import during SSR.
 * If storage is blocked or full, progress still works in memory until the page is closed.
 */
import { getGuided, GUIDED_KEY, saveGuided, type GuidedState } from './interactive-progress'; // used only inside functions, the two files import each other

export const PROGRESS_KEY = 'bagrut572:progress';
export const PROGRESS_VERSION = 1;
/** Fired on window after every change in this tab. Changes from other tabs arrive through onProgressChange too. */
export const PROGRESS_EVENT = 'bagrut572:progress';

export interface PartResult { correct: boolean; tries: number; at: number }
export type ExerciseResults = Record<number, PartResult>;
export type Results = Record<string, ExerciseResults>;
export type ExerciseStatus = 'new' | 'started' | 'wrong' | 'solved';
/** Scores are percentages, 0 to 100. The key is a unit id (short test) or a lesson id (lesson test). */
export interface QuizResult { best: number; last: number; tries: number; at: number }
export const PASS_MARK = 80;
interface Store { version: number; results: Results; lessons: Record<string, number>; quizzes: Record<string, QuizResult> }

const empty = (): Store => ({ version: PROGRESS_VERSION, results: {}, lessons: {}, quizzes: {} });
let memory: Store | null = null; // used only when a write to localStorage failed

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const SAFE_KEY = /^[a-z0-9][a-z0-9/_-]*$/i;

/** Keeps only well-formed entries, so damaged or hand-edited data can never break a page. */
function sanitize(raw: unknown): Store | null {
  if (!isObj(raw) || raw.version !== PROGRESS_VERSION) return null;
  const out = empty();
  if (isObj(raw.results)) for (const [id, parts] of Object.entries(raw.results)) {
    if (!SAFE_KEY.test(id) || !isObj(parts)) continue;
    const clean: ExerciseResults = {};
    for (const [i, r] of Object.entries(parts)) {
      if (!/^\d{1,3}$/.test(i) || !isObj(r) || typeof r.correct !== 'boolean') continue;
      clean[Number(i)] = {
        correct: r.correct,
        tries: typeof r.tries === 'number' && r.tries >= 1 ? Math.floor(r.tries) : 1,
        at: typeof r.at === 'number' && Number.isFinite(r.at) ? r.at : 0,
      };
    }
    if (Object.keys(clean).length) out.results[id] = clean;
  }
  if (isObj(raw.lessons)) for (const [id, at] of Object.entries(raw.lessons)) {
    if (SAFE_KEY.test(id) && typeof at === 'number' && Number.isFinite(at)) out.lessons[id] = at;
  }
  const score = (n: unknown): n is number => typeof n === 'number' && n >= 0 && n <= 100;
  if (isObj(raw.quizzes)) for (const [id, q] of Object.entries(raw.quizzes)) {
    if (!SAFE_KEY.test(id) || !isObj(q) || !score(q.best) || !score(q.last)) continue;
    out.quizzes[id] = { best: Math.max(q.best, q.last), last: q.last, tries: typeof q.tries === 'number' && q.tries >= 1 ? Math.floor(q.tries) : 1, at: typeof q.at === 'number' && Number.isFinite(q.at) ? q.at : 0 };
  }
  return out;
}

function read(): Store {
  if (memory) return memory;
  try {
    const text = globalThis.localStorage?.getItem(PROGRESS_KEY);
    return (text ? sanitize(JSON.parse(text)) : null) ?? empty();
  } catch { return empty(); }
}

function write(store: Store): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(store));
    memory = null;
  } catch { memory = store; }
  try { window.dispatchEvent(new Event(PROGRESS_EVENT)); } catch { /* no events: nothing to notify */ }
}

/** Saves the latest answer to one part. The latest answer decides the status; tries counts all of them. */
export function recordResult(exerciseId: string, partIndex: number, correct: boolean): void {
  const store = read();
  const parts = (store.results[exerciseId] ??= {});
  parts[partIndex] = { correct, tries: (parts[partIndex]?.tries ?? 0) + 1, at: Date.now() };
  write(store);
}
export function getResults(): Results { return read().results; }

/** wrong: some part's latest answer is wrong. solved: all parts right. started: some right, some not answered. */
export function statusFrom(parts: ExerciseResults | undefined, partCount: number): ExerciseStatus {
  if (!parts) return 'new';
  let right = 0;
  for (let i = 0; i < partCount; i++) {
    if (!parts[i]) continue;
    if (!parts[i].correct) return 'wrong';
    right++;
  }
  return right === 0 ? 'new' : right === partCount ? 'solved' : 'started';
}

export function isLessonDone(id: string): boolean { return id in read().lessons; }
export function getLessonsDone(): string[] { return Object.keys(read().lessons); }
export function setLessonDone(id: string, done: boolean): void {
  const store = read();
  if (done) store.lessons[id] = Date.now(); else delete store.lessons[id];
  write(store);
}

/** Saves a test score (percent) and keeps the best one. */
export function saveQuiz(id: string, score: number): void {
  const store = read(), old = store.quizzes[id];
  const last = Math.round(Math.min(100, Math.max(0, score)));
  store.quizzes[id] = { best: Math.max(old?.best ?? 0, last), last, tries: (old?.tries ?? 0) + 1, at: Date.now() };
  write(store);
}
export function getQuiz(id: string): QuizResult | null { return read().quizzes[id] ?? null; }
export function getQuizzes(): Record<string, QuizResult> { return read().quizzes; }

/** Guided lessons live under their own key. Backup, restore and reset cover them too. */
function guidedOf(raw: unknown): Record<string, GuidedState> {
  const out: Record<string, GuidedState> = {};
  if (isObj(raw)) for (const [id, g] of Object.entries(raw)) {
    if (!SAFE_KEY.test(id) || !isObj(g) || !Number.isInteger(g.at) || (g.at as number) < 0) continue;
    const notes = isObj(g.notes) ? Object.fromEntries(Object.entries(g.notes).filter(([, v]) => typeof v === 'string')) as Record<number, string> : null;
    out[id] = { at: g.at as number, ...(typeof g.done === 'number' && { done: g.done }), ...(notes && { notes }) };
  }
  return out;
}
function readGuided(): Record<string, GuidedState> {
  try { return guidedOf(JSON.parse(globalThis.localStorage?.getItem(GUIDED_KEY) ?? '{}')); } catch { return {}; }
}

export function exportProgress(): string { return JSON.stringify({ ...read(), guided: readGuided() }, null, 2); }

/** Merges a file made by exportProgress into the current progress; the newer answer wins. False if the file is not valid. */
export function importProgress(json: string): boolean {
  let incoming: Store | null = null, guided: Record<string, GuidedState> = {};
  try { const raw = JSON.parse(json); incoming = sanitize(raw); guided = guidedOf(raw?.guided); } catch { return false; }
  if (!incoming) return false;
  const store = read();
  for (const [id, parts] of Object.entries(incoming.results)) {
    const mine = (store.results[id] ??= {});
    for (const key of Object.keys(parts)) {
      const i = Number(key);
      if (!mine[i] || parts[i].at > mine[i].at) mine[i] = parts[i];
    }
  }
  for (const [id, at] of Object.entries(incoming.lessons)) store.lessons[id] = Math.max(store.lessons[id] ?? 0, at);
  for (const [id, q] of Object.entries(incoming.quizzes)) {
    const mine = store.quizzes[id];
    store.quizzes[id] = mine ? { ...(q.at > mine.at ? q : mine), best: Math.max(q.best, mine.best), tries: Math.max(q.tries, mine.tries) } : q;
  }
  for (const [id, g] of Object.entries(guided)) {
    const mine = getGuided(id), done = mine.done ?? g.done;
    saveGuided(id, { at: Math.max(mine.at, g.at), ...(done !== undefined && { done }), notes: { ...g.notes, ...mine.notes } });
  }
  write(store);
  return true;
}

export function resetProgress(): void {
  try { globalThis.localStorage?.removeItem(GUIDED_KEY); } catch { /* blocked */ }
  write(empty());
}

/** Subscribe to changes from this tab and from other tabs. Returns the unsubscribe function. */
export function onProgressChange(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (e: StorageEvent) => { if (e.key === PROGRESS_KEY || e.key === GUIDED_KEY || e.key === null) listener(); };
  window.addEventListener(PROGRESS_EVENT, listener);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(PROGRESS_EVENT, listener);
    window.removeEventListener('storage', onStorage);
  };
}
