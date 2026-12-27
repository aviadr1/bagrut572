/** Filtering, topic progress, deep links and the smart set of the practice page. No DOM, no storage. */
import { TOPICS, type TopicId } from '../data/curriculum';
import type { Brief, Exercise } from '../data/types';
import { statusFrom, type ExerciseStatus, type Results } from './progress';

export type Level = Exercise['level'];
/** "wrong" in the filter also covers exercises that were started and not finished. */
export type StatusFilter = 'new' | 'wrong' | 'solved';
export interface Filters { topic: TopicId | null; lesson: string | null; unit: string | null; level: Level | null; status: StatusFilter | null }
/** quick: one short question per screen. */
export interface Query extends Filters { set: string[] | null; quick?: boolean }

export const NO_FILTERS: Filters = { topic: null, lesson: null, unit: null, level: null, status: null };
export const statusOf = (e: Brief, results: Results): ExerciseStatus => statusFrom(results[e.id], e.parts.length);
const matchesStatus = (s: ExerciseStatus, want: StatusFilter) => s === want || (want === 'wrong' && s === 'started');

export function filterExercises<T extends Brief>(all: T[], f: Filters, results: Results): T[] {
  return all.filter((e) =>
    (!f.topic || e.topic === f.topic) && (!f.lesson || e.lesson === f.lesson) && (!f.unit || e.unit === f.unit) && (!f.level || e.level === f.level) &&
    (!f.status || matchesStatus(statusOf(e, results), f.status)));
}

export interface TopicProgress { id: TopicId; title: string; total: number; solved: number; open: number }
export function progressByTopic(all: Brief[], results: Results, topics = TOPICS): TopicProgress[] {
  return topics.map((t) => {
    const mine = all.filter((e) => e.topic === t.id).map((e) => statusOf(e, results));
    return { id: t.id, title: t.title, total: mine.length, solved: mine.filter((s) => s === 'solved').length, open: mine.filter((s) => s === 'wrong' || s === 'started').length };
  });
}

/** Quiz items appear only in tests, never in practice lists. */
export const forPractice = <T extends Brief>(all: T[]) => all.filter((e) => e.use !== 'quiz');

/** Browsing shows full exercises. The steps they were split into open from the exercise itself. */
export const forBrowsing = <T extends Brief>(all: T[]) => all.filter((e) => e.use !== 'quiz' && !e.from);
/** Exercises of one unit (or of a lesson without units), from easy to bagrut level. `n` of `of`: place of the unit in its lesson. */
export interface PracticeGroup { id: string; lesson: string; lessonNo: number; n: number; of: number; list: Brief[] }
export function groupsOf(all: Brief[], topic: TopicId): PracticeGroup[] {
  return TOPICS.find((t) => t.id === topic)!.lessons.flatMap((lesson, k) => {
    const mine = all.filter((e) => e.lesson === lesson), ids = [...new Set(mine.map((e) => e.unit ?? lesson))].sort();
    return ids.map((id, i) => ({ id, lesson, lessonNo: k + 1, n: i + 1, of: ids.length, list: mine.filter((e) => (e.unit ?? lesson) === id).sort((a, b) => a.level - b.level) }));
  });
}
export const stepsOf = <T extends Brief>(all: T[], id: string) => all.filter((e) => e.from === id && e.use !== 'quiz');

const letters = (s: string) => s.replace(/\\[a-z]+|[{}$\\]/gi, '').length;
/** Questions that fit one phone screen: a single part that is checked automatically, a short text and no drawing. */
export const forQuick = (all: Exercise[]) => all.filter((e) => {
  const [p, more] = e.parts;
  return e.use !== 'quiz' && p && !more && p.answer.kind !== 'open' && !e.figure && !p.figure && !p.optionFigures && letters((e.stem ?? '') + p.prompt) <= 170;
});
/** correct: null for a skipped question. */
export interface QuickAnswer { id: string; correct: boolean | null }
/** The next quick question. One that went wrong returns after three others; the rest come by weak spots, without repeats until all were asked. */
export function nextQuick<T extends Brief>(pool: T[], results: Results, history: QuickAnswer[], random: () => number = Math.random): T | null {
  const due = history.length >= 4 ? history[history.length - 4]! : null;
  const back = due && due.correct === false && !history.slice(-3).some((h) => h.id === due.id) ? pool.find((e) => e.id === due.id) : undefined;
  if (back) return back;
  const asked = new Set<string>(), last = history.at(-1)?.id;
  for (const h of history) { asked.add(h.id); if (asked.size >= pool.length) asked.clear(); }
  const fresh = pool.filter((e) => !asked.has(e.id) && e.id !== last);
  const from = fresh.length ? fresh : pool.length > 1 ? pool.filter((e) => e.id !== last) : pool;
  return smartSet(from, results, 1, random, pool)[0] ?? null;
}

/** Reads ?quick=1&topic=&lesson=&unit=&level=&status=&set=. Unknown values are ignored, never an error. */
export function parseQuery(search: string, all: Brief[]): Query {
  const q = new URLSearchParams(search);
  const unit = all.find((e) => e.unit !== undefined && e.unit === q.get('unit'))?.unit ?? null;
  const lesson = unit ? unit.split('/').slice(0, 2).join('/') : q.get('lesson');
  const ofLesson = TOPICS.find((t) => lesson !== null && t.lessons.includes(lesson));
  const topic = ofLesson ?? TOPICS.find((t) => t.id === q.get('topic'));
  const level = Number(q.get('level'));
  const status = q.get('status');
  const known = new Set(all.map((e) => e.id));
  const set = [...new Set((q.get('set') ?? '').split(','))].filter((id) => known.has(id));
  return {
    topic: topic?.id ?? null, lesson: ofLesson ? lesson : null, unit,
    level: level === 1 || level === 2 || level === 3 || level === 4 ? level : null,
    status: status === 'new' || status === 'wrong' || status === 'solved' ? status : null,
    set: set.length ? set : null,
    ...(q.get('quick') === '1' && { quick: true }),
  };
}
export function toQuery({ topic, lesson, unit, level, status, set, quick }: Query): string {
  const q: string[] = quick ? ['quick=1'] : [];
  if (set) q.push(`set=${set.join(',')}`);
  if (topic) q.push(`topic=${topic}`);
  if (unit) q.push(`unit=${unit}`); else if (lesson) q.push(`lesson=${lesson}`);
  if (level) q.push(`level=${level}`);
  if (status) q.push(`status=${status}`);
  return q.length ? `?${q.join('&')}` : '';
}

const STATUS_WEIGHT: Record<ExerciseStatus, number> = { wrong: 5, started: 4, new: 2, solved: 0.25 };

/**
 * A set by weak spots: exercises that went wrong first, then new ones from lessons with mistakes.
 * All topics weigh the same. The level follows the student: easy until something in the lesson is solved, harder after that.
 * `signals` are the exercises whose results count for the weak spots; it can include quiz items that are not in the pool.
 * At most two exercises (three if the pool is small) come from one lesson. The set is ordered from easy to hard.
 */
export function smartSet<T extends Brief>(all: T[], results: Results, size: number, random: () => number = Math.random, signals: Brief[] = all): T[] {
  const lessons = new Map<string, { right: number; wrong: number; best: number }>();
  for (const e of new Set<Brief>([...all, ...signals])) {
    const l = lessons.get(e.lesson) ?? { right: 0, wrong: 0, best: 0 };
    for (const r of Object.values(results[e.id] ?? {})) {
      if (r.correct) l.right++; else l.wrong++;
      if (r.correct && r.tries > 1) l.wrong += 0.5;
    }
    if (statusOf(e, results) === 'solved') l.best = Math.max(l.best, e.level);
    lessons.set(e.lesson, l);
  }
  const byId = new Map(all.map((e) => [e.id, e]));
  const weight = (e: Brief) => {
    // A step matters when its full exercise went wrong, and hardly at all once that one is solved.
    const origin = e.from ? byId.get(e.from) : undefined, full = origin && statusOf(origin, results);
    const asStep = !full || full === 'new' ? 1 : full === 'solved' ? 0.1 : 2;
    const l = lessons.get(e.lesson)!, answers = l.right + l.wrong;
    const weak = answers ? 1 + 2 * (l.wrong / answers) : 1.2;
    const step = e.level - (l.best || 1);
    const fit = step <= 0 ? 1 : step === 1 ? 1.2 : step === 2 ? 0.5 : 0.2;
    return STATUS_WEIGHT[statusOf(e, results)] * weak * fit * asStep;
  };
  const pool = all.map((e) => ({ e, key: Math.pow(random(), 1 / weight(e)) })).sort((a, b) => b.key - a.key).map((x) => x.e);
  const picked: T[] = [];
  for (const cap of [2, 3, Infinity]) {
    for (const e of pool) {
      if (picked.length >= size) break;
      if (!picked.includes(e) && picked.filter((p) => p.lesson === e.lesson).length < cap) picked.push(e);
    }
  }
  return picked.sort((a, b) => a.level - b.level);
}
