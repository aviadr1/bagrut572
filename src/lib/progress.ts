/**
 * Student progress, kept only in this browser (localStorage). Safe to import during SSR.
 * If storage is blocked or full, progress still works in memory until the page is closed.
 */
import { GUIDED_KEY, type GuidedState } from './interactive-progress'; // used only inside functions, the two files import each other

export const PROGRESS_KEY = 'bagrut572:progress';
export const PROGRESS_VERSION = 1;
/** Fired on window after every change in this tab. Changes from other tabs arrive through onProgressChange too. */
export const PROGRESS_EVENT = 'bagrut572:progress';

/** correct: the latest answer. won: it was right at least once. missed: when it was last answered wrong. level: weight for points (0 for test questions, whose points come from the score). */
export interface PartResult { correct: boolean; tries: number; at: number; won?: true; missed?: number; level?: number }
export type ExerciseResults = Record<number, PartResult>;
export type Results = Record<string, ExerciseResults>;
export type ExerciseStatus = 'new' | 'started' | 'wrong' | 'solved';
/** Scores are percentages, 0 to 100. The key is a unit id (short test) or a lesson id (lesson test). */
export interface QuizResult { best: number; last: number; tries: number; at: number }
export const PASS_MARK = 80;
/** One slip never fails a test of 3 questions or more. Longer tests allow a fifth of the questions. */
export const allowedMistakes = (questions: number) => (questions < 3 ? 0 : Math.max(1, Math.floor(questions * (1 - PASS_MARK / 100) + 1e-9)));
/** The lowest passing score, in percent, of a test with this many questions. */
export const passMark = (questions: number) => (questions > 0 ? Math.round((100 * (questions - allowedMistakes(questions))) / questions) : PASS_MARK);
/** lessons: marked as done now. read: first time each was marked, kept when unmarked. days: dates in Israel with any activity. */
export interface Store { version: number; results: Results; lessons: Record<string, number>; read: Record<string, number>; quizzes: Record<string, QuizResult>; days: string[] }

const empty = (): Store => ({ version: PROGRESS_VERSION, results: {}, lessons: {}, read: {}, quizzes: {}, days: [] });
let memory: Store | null = null; // used only when a write to localStorage failed

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const LEVELS = [0, 1, 2, 3, 4];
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
        ...(r.won === true && { won: true as const }),
        ...(typeof r.missed === 'number' && Number.isFinite(r.missed) && { missed: r.missed }),
        ...(LEVELS.includes(r.level as number) && { level: r.level as number }),
      };
    }
    if (Object.keys(clean).length) out.results[id] = clean;
  }
  for (const key of ['lessons', 'read'] as const) if (isObj(raw[key])) for (const [id, at] of Object.entries(raw[key])) {
    if (SAFE_KEY.test(id) && typeof at === 'number' && Number.isFinite(at)) out[key][id] = at;
  }
  if (Array.isArray(raw.days)) out.days = [...new Set(raw.days.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d)))].sort();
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

/** silent: import and reset, which are not something the student just did. */
function write(store: Store, silent = false): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(store));
    memory = null;
  } catch { memory = store; }
  try { window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: { silent } })); } catch { /* no events: nothing to notify */ }
}

/** Saves the latest answer to one part. The latest answer decides the status; tries counts all of them. */
export function recordResult(exerciseId: string, partIndex: number, correct: boolean, level?: number): void {
  const store = read();
  put(store, exerciseId, partIndex, correct, level);
  write(store);
}
function put(store: Store, id: string, i: number, correct: boolean, level?: number): void {
  const parts = (store.results[id] ??= {}), old = parts[i], hadWon = !!old && (old.correct || !!old.won);
  // The weight is set by a right answer and never goes down, so points never go down either.
  const weight = !correct ? old?.level : hadWon ? Math.max(old!.level ?? 1, level ?? 0) : level;
  const at = Date.now(), missed = correct ? old?.missed ?? (old && !old.correct ? old.at : undefined) : at;
  parts[i] = { correct, tries: (old?.tries ?? 0) + 1, at, ...(missed !== undefined && { missed }), ...((hadWon || correct) && { won: true as const }), ...(weight !== undefined && { level: weight }) };
}
/** Saves a finished test in one change: the answers to its questions and the score. */
export function saveTest(id: string, score: number, answers: { id: string; correct: boolean }[]): void {
  const store = read();
  answers.forEach((a) => put(store, a.id, 0, a.correct, 0));
  putQuiz(store, id, score);
  write(store);
}
export const getStore = (): Store => read();
const DAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem', year: 'numeric', month: '2-digit', day: '2-digit' });
/** The date in Israel, as YYYY-MM-DD. */
export const dayOf = (at: number) => DAY.format(at);
/** Adds dates to the day log. */
export function logDays(days: Iterable<string>): void {
  const store = read(), all = new Set([...store.days, ...days]);
  if (all.size > store.days.length) { store.days = [...all].sort(); write(store, true); }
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
  if (done) { store.lessons[id] = Date.now(); store.read[id] ??= Date.now(); } else delete store.lessons[id];
  write(store);
}

/** Saves a test score (percent) and keeps the best one. */
export function saveQuiz(id: string, score: number): void {
  const store = read();
  putQuiz(store, id, score);
  write(store);
}
function putQuiz(store: Store, id: string, score: number): void {
  const old = store.quizzes[id];
  const last = Math.round(Math.min(100, Math.max(0, score)));
  store.quizzes[id] = { best: Math.max(old?.best ?? 0, last), last, tries: (old?.tries ?? 0) + 1, at: Date.now() };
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
export function getGuidedAll(): Record<string, GuidedState> {
  try { return guidedOf(JSON.parse(globalThis.localStorage?.getItem(GUIDED_KEY) ?? '{}')); } catch { return {}; }
}

export function exportProgress(): string { return JSON.stringify({ ...read(), guided: getGuidedAll() }, null, 2); }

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
      const a = mine[i], b = parts[i];
      if (!a) { mine[i] = b; continue; }
      const won = a.correct || a.won || b.correct || b.won, known = [a, b].filter((r) => r.correct || r.won || r.level !== undefined).map((r) => r.level ?? 1), level = known.length ? Math.max(...known) : -1;
      const missed = Math.max(...[a, b].map((r) => r.missed ?? (r.correct ? -1 : r.at)));
      mine[i] = { ...(b.at > a.at ? b : a), ...(won && { won: true as const }), ...(missed >= 0 && { missed }), ...(level >= 0 && { level }) };
    }
  }
  for (const [id, at] of Object.entries(incoming.lessons)) store.lessons[id] = Math.max(store.lessons[id] ?? 0, at);
  for (const [id, at] of Object.entries(incoming.read)) store.read[id] = Math.min(store.read[id] ?? at, at);
  store.days = [...new Set([...store.days, ...incoming.days])].sort();
  for (const [id, q] of Object.entries(incoming.quizzes)) {
    const mine = store.quizzes[id];
    store.quizzes[id] = mine ? { ...(q.at > mine.at ? q : mine), best: Math.max(q.best, mine.best), tries: Math.max(q.tries, mine.tries) } : q;
  }
  const lessons = getGuidedAll();
  for (const [id, g] of Object.entries(guided)) {
    const mine = lessons[id] ?? { at: 0 }, done = mine.done ?? g.done;
    lessons[id] = { at: Math.max(mine.at, g.at), ...(done !== undefined && { done }), notes: { ...g.notes, ...mine.notes } };
  }
  try { window.localStorage.setItem(GUIDED_KEY, JSON.stringify(lessons)); } catch { /* blocked */ }
  write(store, true);
  return true;
}

export function resetProgress(): void {
  try { globalThis.localStorage?.removeItem(GUIDED_KEY); } catch { /* blocked */ }
  write(empty(), true);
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
