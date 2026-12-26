import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { answerInDeck, pickWarmupExercises, sortMistakes, type MistakesStore } from '../src/components/practice/MistakesDeck';
import { EXERCISES } from '../src/data/exercises';
import { saveGuided } from '../src/lib/interactive-progress';
import * as P from '../src/lib/progress';

const single = EXERCISES.find((e) => e.parts.length === 1)!;
const multi = EXERCISES.find((e) => e.parts.length === 2)!;
let deck: MistakesStore;
beforeEach(() => {
  vi.useFakeTimers({ now: new Date(2027, 0, 1, 10) });
  const map = new Map<string, string>();
  const storage = { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string, v: string) => void map.set(k, v), removeItem: (k: string) => void map.delete(k) };
  vi.stubGlobal('window', Object.assign(new EventTarget(), { localStorage: storage }));
  vi.stubGlobal('localStorage', storage);
  P.resetProgress();
  deck = {};
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

/** An answer in the regular practice, a minute after the previous one. */
const practise = (id: string, part: number, ok: boolean) => { vi.advanceTimersByTime(60_000); P.recordResult(id, part, ok); };
/** An answer given inside the mistakes page. */
const inDeck = (ex: typeof multi, part: number, ok: boolean) => {
  practise(ex.id, part, ok);
  const r = answerInDeck(deck[ex.id], P.getResults()[ex.id], ex.parts.length, part, ok, Date.now());
  deck[ex.id] = r.rec;
  return r;
};
const list = () => sortMistakes(EXERCISES, P.getResults(), deck);
const open = () => list().openItems.map((i) => i.exercise.id);

describe('what counts as a mistake', () => {
  it('leaves out an exercise that was right twice and never wrong', () => {
    practise(single.id, 0, true); practise(single.id, 0, true);
    expect(P.getResults()[single.id][0].tries).toBe(2);
    expect(open()).toEqual([]);
  });
  it('keeps an exercise that was wrong and then right', () => {
    practise(single.id, 0, false); practise(single.id, 0, true);
    expect(open()).toEqual([single.id]);
    P.importProgress(P.exportProgress());
    expect(open()).toEqual([single.id]);
  });
  it('remembers a wrong answer that was saved before mistakes were dated', () => {
    P.importProgress(JSON.stringify({ version: 1, results: { [single.id]: { 0: { correct: false, tries: 1, at: 5 } } }, lessons: {} }));
    expect(open()).toEqual([single.id]);
    practise(single.id, 0, true);
    expect(open()).toEqual([single.id]);
  });
});

describe('closing a mistake', () => {
  it('needs two right answers in a row', () => {
    practise(single.id, 0, false);
    expect(inDeck(single, 0, true)).toMatchObject({ roundDone: true, rec: { streak: 1 } });
    expect(open()).toEqual([single.id]);
    inDeck(single, 0, false);
    inDeck(single, 0, true);
    expect(open()).toEqual([single.id]);
    inDeck(single, 0, true);
    expect(list()).toMatchObject({ openItems: [], masteredCount: 1 });
  });
  it('needs every part again in each round', () => {
    practise(multi.id, 0, false); practise(multi.id, 1, true);
    for (let i = 0; i < 3; i++) expect(inDeck(multi, 0, true).roundDone).toBe(false);
    expect(open()).toEqual([multi.id]);
    expect(inDeck(multi, 1, true)).toMatchObject({ roundDone: true, rec: { streak: 1 } });
    expect(inDeck(multi, 1, true).roundDone).toBe(false);
    expect(inDeck(multi, 0, true)).toMatchObject({ roundDone: true, rec: { streak: 2 } });
    expect(list().masteredCount).toBe(1);
  });
  it('opens again after a new wrong answer in the regular practice', () => {
    practise(single.id, 0, false); inDeck(single, 0, true); inDeck(single, 0, true);
    practise(single.id, 0, false); practise(single.id, 0, true);
    expect(list().openItems).toMatchObject([{ streak: 0 }]);
    expect(inDeck(single, 0, true).rec.streak).toBe(1);
  });
});

describe('the warm-up', () => {
  const pick = () => pickWarmupExercises(EXERCISES, P.getStore(), P.getGuidedAll());
  const unitOf = (topic: string) => EXERCISES.find((e) => e.topic === topic && e.unit && e.use !== 'quiz')!.unit!;
  it('is empty without history', () => expect(pick()).toEqual([]));
  it('uses only units the student has worked on', () => {
    P.setLessonDone(unitOf('vectors'), true);
    expect(pick().length).toBeGreaterThan(0);
    expect(new Set(pick().map((e) => e.unit))).toEqual(new Set([unitOf('vectors')]));
  });
  it('takes one from each topic, the latest first', () => {
    for (const t of ['growth', 'analytic', 'space']) { vi.advanceTimersByTime(60_000); P.setLessonDone(unitOf(t), true); }
    expect(pick().map((e) => e.topic)).toEqual(['space', 'analytic', 'growth']);
  });
  it('counts practice, a guided lesson and a unit test as work, and leaves test questions out', () => {
    const ex = EXERCISES.find((e) => e.topic === 'exp-log' && e.unit && e.use !== 'quiz')!;
    P.recordResult(ex.id, 0, true);
    P.saveQuiz(unitOf('space'), 100);
    saveGuided(unitOf('growth'), { at: 3, done: Date.now() });
    expect(new Set(pick().map((e) => e.topic))).toEqual(new Set(['exp-log', 'space', 'growth']));
    expect(pick().some((e) => e.use === 'quiz')).toBe(false);
  });
});
