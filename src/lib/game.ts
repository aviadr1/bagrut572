/** Points, level and day streak. Everything is worked out from the progress stores; nothing is saved here except dates in the day log. Browser only. */
import { dayOf, getGuidedAll, getStore, logDays, onProgressChange, PROGRESS_EVENT, type Store } from './progress';

export type RewardReason = 'solved' | 'fixed' | 'read' | 'quiz' | 'guided';
export interface Reward { xp: number; reason: RewardReason; levelUp?: number }
export interface Game { xp: number; /** from 1 */ level: number; levelStart: number; levelEnd: number; streak: number; /** was there any activity today */ today: boolean }
export const REWARD_EVENT = 'bagrut572:reward';
export const XP = { part: 10, read: 15, guided: 30 };

/** Total points at which a level starts: 0, 100, 300, 600, 1000, ... */
export const levelStart = (level: number) => 50 * level * (level - 1);
export const levelOf = (xp: number) => { let n = 1; while (xp >= levelStart(n + 1)) n++; return n; };

/** Points never go down: a part counts once it was ever right, a unit once it was ever read, a test by its best score. */
export function pointsOf(store: Store, guided: Record<string, { done?: number }>) {
  let parts = 0;
  for (const p of Object.values(store.results)) for (const r of Object.values(p)) if (r.correct || r.won) parts += XP.part * (r.level ?? 1);
  const read = XP.read * new Set([...Object.keys(store.lessons), ...Object.keys(store.read)]).size;
  const quiz = Object.values(store.quizzes).reduce((s, q) => s + q.best, 0);
  const learned = XP.guided * Object.values(guided).filter((g) => g.done !== undefined).length;
  return { parts, read, quiz, guided: learned, total: parts + read + quiz + learned };
}

const before = (day: string) => new Date(Date.parse(`${day}T12:00:00Z`) - 864e5).toISOString().slice(0, 10);
/** Days in a row up to today, or up to yesterday when today has nothing yet. */
export function streakOf(days: Set<string>, today: string): number {
  let day = days.has(today) ? today : before(today), n = 0;
  while (days.has(day)) { n++; day = before(day); }
  return n;
}
/** The day log, and the dates of older entries saved before the log existed. */
function activeDays(store: Store, guided: Record<string, { done?: number }>): Set<string> {
  const times = [...Object.values(store.results).flatMap((p) => Object.values(p).map((r) => r.at)), ...Object.values(store.lessons), ...Object.values(store.quizzes).map((q) => q.at), ...Object.values(guided).map((g) => g.done ?? 0)];
  return new Set([...store.days, ...times.filter((t) => t > 0 && t < 8e15).map(dayOf)]);
}

export function getGame(): Game {
  start();
  const store = getStore(), guided = getGuidedAll(), xp = pointsOf(store, guided).total, level = levelOf(xp);
  const today = dayOf(Date.now()), days = activeDays(store, guided);
  return { xp, level, levelStart: levelStart(level), levelEnd: levelStart(level + 1), streak: streakOf(days, today), today: days.has(today) };
}

interface Snapshot { points: ReturnType<typeof pointsOf>; wrong: Set<string>; right: Set<string> }
const listeners = new Set<() => void>();
let last: Snapshot | null = null;
function snapshot(): Snapshot {
  const store = getStore(), wrong = new Set<string>(), right = new Set<string>();
  for (const [id, parts] of Object.entries(store.results)) for (const [i, r] of Object.entries(parts)) (r.correct || r.won ? right : wrong).add(`${id}:${i}`);
  return { points: pointsOf(store, getGuidedAll()), wrong, right };
}
/** Older dates go to the log at once, because the next answer to the same question replaces its date. */
const keepDates = () => logDays(activeDays(getStore(), getGuidedAll()));
/** Compares with the state before the change. Import, reset and other tabs only move the baseline. */
function start(): void {
  if (last || typeof window === 'undefined') return;
  last = snapshot();
  keepDates();
  window.addEventListener(PROGRESS_EVENT, (e) => {
    const old = last!, now = (last = snapshot()), gain = now.points.total - old.points.total;
    if ((e as CustomEvent).detail?.silent) return keepDates();
    logDays([dayOf(Date.now())]);
    if (gain <= 0) return;
    const reason: RewardReason = now.points.quiz > old.points.quiz ? 'quiz' : now.points.guided > old.points.guided ? 'guided' : now.points.read > old.points.read ? 'read'
      : [...now.right].some((k) => old.wrong.has(k)) ? 'fixed' : 'solved';
    const level = levelOf(now.points.total);
    const detail: Reward = { xp: gain, reason, ...(level > levelOf(old.points.total) && { levelUp: level }) };
    window.dispatchEvent(new CustomEvent(REWARD_EVENT, { detail }));
  });
  onProgressChange(() => { last = snapshot(); listeners.forEach((f) => f()); });
}
/** Called after every progress change, from this tab or another. Returns the unsubscribe function. */
export function onGameChange(listener: () => void): () => void {
  start();
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
start();
