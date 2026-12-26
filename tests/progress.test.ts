import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as P from '../src/lib/progress';
import { getGuided, saveGuided } from '../src/lib/interactive-progress';

class FakeStorage {
  map = new Map<string, string>(); full = false;
  getItem(k: string) { return this.map.get(k) ?? null; }
  removeItem(k: string) { this.map.delete(k); }
  setItem(k: string, v: string) { if (this.full) throw new Error('quota'); this.map.set(k, v); }
}
let storage: FakeStorage;
beforeEach(() => {
  storage = new FakeStorage();
  const win = Object.assign(new EventTarget(), { localStorage: storage });
  vi.stubGlobal('window', win);
  vi.stubGlobal('localStorage', storage);
  P.resetProgress();
});
afterEach(() => vi.unstubAllGlobals());

describe('progress', () => {
  it('records the latest answer and counts tries', () => {
    P.recordResult('vectors-01', 0, false);
    P.recordResult('vectors-01', 0, true);
    expect(P.getResults()['vectors-01'][0]).toMatchObject({ correct: true, tries: 2 });
  });
  it('derives the exercise status', () => {
    const r = (correct: boolean) => ({ correct, tries: 1, at: 1 });
    expect(P.statusFrom(undefined, 2)).toBe('new');
    expect(P.statusFrom({ 0: r(true) }, 2)).toBe('started');
    expect(P.statusFrom({ 0: r(true), 1: r(false) }, 2)).toBe('wrong');
    expect(P.statusFrom({ 0: r(true), 1: r(true) }, 2)).toBe('solved');
  });
  it('marks lessons done and undone', () => {
    P.setLessonDone('vectors/01-geometric-vectors', true);
    expect(P.isLessonDone('vectors/01-geometric-vectors')).toBe(true);
    P.setLessonDone('vectors/01-geometric-vectors', false);
    expect(P.isLessonDone('vectors/01-geometric-vectors')).toBe(false);
  });
  it('round-trips export and import, and merges by time', () => {
    P.recordResult('a-1', 0, true);
    const file = P.exportProgress();
    P.resetProgress();
    expect(P.getResults()).toEqual({});
    expect(P.importProgress(file)).toBe(true);
    expect(P.getResults()['a-1'][0].correct).toBe(true);
    const older = JSON.stringify({ version: 1, results: { 'a-1': { 0: { correct: false, tries: 1, at: 5 } } }, lessons: {} });
    P.importProgress(older);
    expect(P.getResults()['a-1'][0].correct).toBe(true);
  });
  it('keeps the best and the last quiz score', () => {
    const id = 'space/01-angles-in-solids/01-a';
    expect(P.getQuiz(id)).toBeNull();
    P.saveQuiz(id, 100); P.saveQuiz(id, 66.6);
    expect(P.getQuiz(id)).toMatchObject({ best: 100, last: 67, tries: 2 });
    const file = P.exportProgress(); P.resetProgress(); P.saveQuiz(id, 20); P.importProgress(file);
    expect(P.getQuiz(id)!.best).toBe(100);
    P.importProgress('{"version":1,"quizzes":{"x":{"best":900,"last":1}}}');
    expect(P.getQuiz('x')).toBeNull();
  });
  it('rejects invalid files without touching progress', () => {
    P.recordResult('a-1', 0, true);
    for (const bad of ['', '{', 'null', '[]', '{"version":99}']) expect(P.importProgress(bad)).toBe(false);
    expect(Object.keys(P.getResults())).toEqual(['a-1']);
  });
  it('drops malformed entries', () => {
    P.importProgress('{"version":1,"results":{"__proto__":{"0":{"correct":true}},"ok":{"0":{"correct":true},"x":{"correct":true},"1":{"correct":"yes"}}},"lessons":{"a/b":"now"}}');
    expect(P.getResults()).toEqual({ ok: { 0: { correct: true, tries: 1, at: 0 } } });
    expect(P.getLessonsDone()).toEqual([]);
  });
  it('survives corrupt storage and a full disk', () => {
    storage.map.set(P.PROGRESS_KEY, 'not json');
    expect(P.getResults()).toEqual({});
    storage.full = true;
    P.recordResult('a-1', 0, true);
    expect(P.getResults()['a-1'][0].correct).toBe(true);
  });
  it('does nothing during SSR', () => {
    vi.unstubAllGlobals();
    vi.stubGlobal('window', undefined);
    vi.stubGlobal('localStorage', undefined);
    expect(() => P.recordResult('a-1', 0, true)).not.toThrow();
    expect(P.onProgressChange(() => {})).toBeTypeOf('function');
  });
  it('notifies listeners', () => {
    const f = vi.fn(); const off = P.onProgressChange(f);
    P.recordResult('a-1', 0, true); off(); P.recordResult('a-1', 0, true);
    expect(f).toHaveBeenCalledTimes(1);
  });
  it('covers guided lessons in backup, restore and reset', () => {
    saveGuided('a/b/01-c', { at: 4, done: 7, notes: { 1: 'x' } });
    const file = P.exportProgress();
    P.resetProgress();
    expect(getGuided('a/b/01-c')).toEqual({ at: 0 });
    saveGuided('a/b/01-c', { at: 6 });
    expect(P.importProgress(file)).toBe(true);
    expect(getGuided('a/b/01-c')).toEqual({ at: 6, done: 7, notes: { 1: 'x' } });
    expect(P.importProgress(JSON.stringify({ ...JSON.parse(file), guided: { 'a/b/02-d': { at: -1 }, x: 3 } }))).toBe(true);
    expect(getGuided('a/b/02-d')).toEqual({ at: 0 });
  });
  it('lets one slip pass in a short test', () => {
    expect([1, 2, 3, 4, 5, 8, 10].map(P.allowedMistakes)).toEqual([0, 0, 1, 1, 1, 1, 2]);
    expect([0, 1, 2, 3, 4, 5, 8, 10].map(P.passMark)).toEqual([80, 100, 100, 67, 75, 80, 88, 80]);
  });
});
