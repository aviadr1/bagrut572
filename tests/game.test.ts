import { afterEach, beforeEach, expect, it, vi } from 'vitest';

class FakeStorage {
  map = new Map<string, string>();
  getItem(k: string) { return this.map.get(k) ?? null; }
  setItem(k: string, v: string) { this.map.set(k, v); }
  removeItem(k: string) { this.map.delete(k); }
}
const KEY = 'bagrut572:progress';
let storage: FakeStorage, rewards: unknown[];
const load = async () => {
  vi.resetModules();
  const win = Object.assign(new EventTarget(), { localStorage: storage });
  vi.stubGlobal('window', win); vi.stubGlobal('localStorage', storage);
  rewards = []; win.addEventListener('bagrut572:reward', (e) => rewards.push((e as CustomEvent).detail));
  const G = await import('../src/lib/game');
  return { G, P: await import('../src/lib/progress'), I: await import('../src/lib/interactive-progress') };
};
beforeEach(() => { storage = new FakeStorage(); vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2027-01-10T10:00:00Z')); });
afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

it('gives points once per part, by level, and never takes them back', async () => {
  const { G, P } = await load();
  P.recordResult('a-1', 0, false, 3);
  expect(rewards).toEqual([]);
  P.recordResult('a-1', 0, true, 3);
  P.recordResult('a-1', 0, true, 3); P.recordResult('a-1', 0, false, 3); P.recordResult('a-1', 0, true, 3);
  P.recordResult('a-2', 0, true, 1);
  expect(rewards).toEqual([{ xp: 30, reason: 'fixed' }, { xp: 10, reason: 'solved' }]);
  P.setLessonDone('a/b/01-c', true); P.setLessonDone('a/b/01-c', false); P.setLessonDone('a/b/01-c', true);
  expect(rewards.slice(2)).toEqual([{ xp: 15, reason: 'read' }]);
  expect(G.getGame()).toMatchObject({ xp: 55, level: 1, levelStart: 0, levelEnd: 100 });
});
it('counts a test once, by improvement of its best score', async () => {
  const { G, P } = await load();
  P.saveTest('u', 60, [{ id: 'q1', correct: true }, { id: 'q2', correct: false }]);
  P.saveTest('u', 40, [{ id: 'q1', correct: false }, { id: 'q2', correct: false }]);
  P.saveTest('u', 100, [{ id: 'q1', correct: true }, { id: 'q2', correct: true }]);
  expect(rewards).toEqual([{ xp: 60, reason: 'quiz' }, { xp: 40, reason: 'quiz', levelUp: 2 }]);
  expect(G.getGame()).toMatchObject({ xp: 100, level: 2, levelStart: 100, levelEnd: 300 });
});
it('rewards a guided lesson once, and is silent on load, import and reset', async () => {
  const first = await load();
  first.I.saveGuided('a/b/01-c', { at: 2 });
  first.I.saveGuided('a/b/01-c', { at: 5, done: Date.now() }); first.I.saveGuided('a/b/01-c', { at: 0 });
  expect(rewards).toEqual([{ xp: 30, reason: 'guided' }]);
  first.P.recordResult('a-1', 0, true, 2);
  const file = first.P.exportProgress();
  const { G, P } = await load();
  expect(G.getGame().xp).toBe(50);
  P.resetProgress(); expect(G.getGame()).toMatchObject({ xp: 0, streak: 0, today: false });
  P.importProgress(file); expect(G.getGame()).toMatchObject({ xp: 50, streak: 1, today: true });
  P.importProgress(file); expect(G.getGame().xp).toBe(50);
  expect(rewards).toEqual([]);
});
it('keeps the points of students from before the game', async () => {
  storage.setItem(KEY, JSON.stringify({ version: 1, results: { 'a-1': { 0: { correct: true, tries: 1, at: Date.now() - 864e5 }, 1: { correct: false, tries: 1, at: 1 } } }, lessons: { 'a/b': Date.now() - 2 * 864e5 }, quizzes: { u: { best: 80, last: 60, tries: 2, at: 1 } } }));
  const { G, P } = await load();
  expect(G.getGame()).toMatchObject({ xp: 105, streak: 2, today: false });
  P.recordResult('a-1', 0, false, 3); expect(G.getGame()).toMatchObject({ xp: 105, streak: 3, today: true });
});
it('counts days by the clock in Israel, and a missed day ends the streak', async () => {
  const { G, P } = await load();
  vi.setSystemTime(new Date('2027-01-10T21:30:00Z')); P.recordResult('a-1', 0, false);            // 23:30, the 10th
  vi.setSystemTime(new Date('2027-01-10T22:30:00Z')); expect(G.getGame()).toMatchObject({ streak: 1, today: false }); // 00:30, the 11th
  P.recordResult('a-1', 0, false); expect(G.getGame()).toMatchObject({ streak: 2, today: true });
  vi.setSystemTime(new Date('2027-01-12T10:00:00Z')); expect(G.getGame().streak).toBe(2);
  vi.setSystemTime(new Date('2027-01-13T10:00:00Z')); expect(G.getGame().streak).toBe(0);
});
it('tells listeners after a change until they unsubscribe', async () => {
  const { G, P } = await load();
  const seen: number[] = [], off = G.onGameChange(() => seen.push(G.getGame().xp));
  P.recordResult('a-1', 0, true, 2); expect(seen.at(-1)).toBe(20);
  const n = seen.length; off(); P.recordResult('a-2', 0, true); expect(seen.length).toBe(n);
});
