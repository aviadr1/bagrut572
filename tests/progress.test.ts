import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as P from '../src/lib/progress';

class FakeStorage {
  map = new Map<string, string>(); full = false;
  getItem(k: string) { return this.map.get(k) ?? null; }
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
});
