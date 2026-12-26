import { describe, expect, it } from 'vitest';
import type { TopicId } from '../src/data/curriculum';
import type { Exercise } from '../src/data/types';
import { filterExercises, forBrowsing, forPractice, forQuick, nextQuick, NO_FILTERS, parseQuery, progressByTopic, type QuickAnswer, smartSet, stepsOf, toQuery } from '../src/lib/practice';

const ex = (id: string, topic: TopicId, lesson: string, level: Exercise['level'], parts = 1): Exercise =>
  ({ id, topic, lesson, level, title: id, parts: Array.from({ length: parts }, () => ({ prompt: 'p', answer: { kind: 'number', value: 1, display: '1' }, solution: ['s'] })) });
const r = (correct: boolean, tries = 1) => ({ correct, tries, at: 1 });
const all = [
  ex('c1', 'complex', 'complex/01-algebraic-form', 1), ex('c2', 'complex', 'complex/01-algebraic-form', 3, 2), ex('c3', 'complex', 'complex/05-roots', 3),
  ex('v1', 'vectors', 'vectors/02-dot-product', 3), ex('v2', 'vectors', 'vectors/02-dot-product', 1),
];
const ids = (l: Exercise[]) => l.map((e) => e.id);

describe('practice', () => {
  it('filters by topic, lesson, level and status', () => {
    const results = { c1: { 0: r(true) }, c2: { 0: r(true) }, v1: { 0: r(false) } };
    expect(ids(filterExercises(all, { ...NO_FILTERS, topic: 'complex', level: 3 }, {}))).toEqual(['c2', 'c3']);
    expect(ids(filterExercises(all, { ...NO_FILTERS, lesson: 'vectors/02-dot-product' }, {}))).toEqual(['v1', 'v2']);
    expect(ids(filterExercises(all, { ...NO_FILTERS, status: 'solved' }, results))).toEqual(['c1']);
    expect(ids(filterExercises(all, { ...NO_FILTERS, status: 'wrong' }, results))).toEqual(['c2', 'v1']);
    expect(ids(filterExercises(all, { ...NO_FILTERS, status: 'new' }, results))).toEqual(['c3', 'v2']);
    expect(progressByTopic(all, results).find((t) => t.id === 'complex')).toMatchObject({ total: 3, solved: 1, open: 1 });
  });
  it('reads and writes deep links', () => {
    expect(parseQuery('?topic=complex&level=3', all)).toEqual({ topic: 'complex', lesson: null, unit: null, level: 3, status: null, set: null });
    expect(parseQuery('?lesson=vectors/02-dot-product', all).topic).toBe('vectors');
    expect(parseQuery('?topic=nope&level=9&status=x&lesson=a&set=zzz', all)).toEqual({ ...NO_FILTERS, set: null });
    for (const q of ['?topic=complex&level=3', '?set=c1,v2', '?topic=vectors&lesson=vectors/02-dot-product&status=new']) expect(toQuery(parseQuery(q, all))).toBe(q);
  });
  it('filters by unit, links to it, and leaves quiz items out', () => {
    const unit = 'space/01-angles-in-solids/01-a';
    const list = [{ ...ex('s1', 'space', 'space/01-angles-in-solids', 1), unit }, { ...ex('s2', 'space', 'space/01-angles-in-solids', 1), unit, use: 'quiz' as const }, ...all];
    expect(ids(forPractice(list))).not.toContain('s2');
    const q = parseQuery(`?unit=${unit}`, list);
    expect(q).toMatchObject({ topic: 'space', lesson: 'space/01-angles-in-solids', unit });
    expect(ids(filterExercises(forPractice(list), q, {}))).toEqual(['s1']);
    expect(toQuery(q)).toBe(`?topic=space&unit=${unit}`);
  });
  it('takes only short single questions with a checked answer into quick practice', () => {
    const base = ex('a', 'space', 'l', 1), part = base.parts[0]!;
    const pool: Exercise[] = [base, ex('two', 'space', 'l', 1, 2), { ...base, id: 'quiz', use: 'quiz' }, { ...base, id: 'long', stem: 'x'.repeat(200) },
      { ...base, id: 'open', parts: [{ ...part, answer: { kind: 'open', display: 'x' } }] }, { ...base, id: 'drawn', figure: { kind: 'solid', alt: 'x', points: {} } }];
    expect(ids(forQuick(pool))).toEqual(['a']);
    expect(parseQuery('?quick=1&topic=space', all)).toMatchObject({ quick: true, topic: 'space', set: null });
    expect(toQuery({ ...NO_FILTERS, topic: 'space', set: null, quick: true })).toBe('?quick=1&topic=space');
    expect(parseQuery('?topic=space', all).quick).toBeUndefined();
  });
  it('goes through all quick questions before repeating, and brings back a wrong one after three', () => {
    const pool = Array.from({ length: 7 }, (_, i) => ex(`k${i}`, 'space', `l${i}`, 1));
    for (let run = 0; run < 50; run++) {
      const h: QuickAnswer[] = [];
      for (let i = 0; i < 21; i++) h.push({ id: nextQuick(pool, {}, h)!.id, correct: true });
      for (const at of [0, 7, 14]) expect(new Set(h.slice(at, at + 7).map((x) => x.id)).size).toBe(7);
      expect(h.every((x, i) => i === 0 || x.id !== h[i - 1]!.id)).toBe(true);
      const w: QuickAnswer[] = [{ id: 'k3', correct: false }];
      while (w.length < 4) w.push({ id: nextQuick(pool, {}, w)!.id, correct: true });
      expect(w.slice(1).some((x) => x.id === 'k3')).toBe(false);
      expect(nextQuick(pool, {}, w)!.id).toBe('k3');
    }
    expect(nextQuick([], {}, [])).toBeNull();
    expect(nextQuick([pool[0]!], {}, [{ id: 'k0', correct: true }])!.id).toBe('k0');
  });
  it('keeps split steps out of browsing and prefers them when the full exercise went wrong', () => {
    const full = ex('f', 'space', 'space/01-angles-in-solids', 1), step = { ...ex('d1', 'space', 'space/01-angles-in-solids', 1), from: 'f' };
    expect(ids(forBrowsing([full, step]))).toEqual(['f']);
    expect(ids(stepsOf([full, step], 'f'))).toEqual(['d1']);
    const others = Array.from({ length: 20 }, (_, i) => ex(`o${i}`, 'space', `l${i}`, 1));
    const hits = (results: Parameters<typeof smartSet>[1]) => Array.from({ length: 300 }, () => smartSet([full, step, ...others], results, 5)).filter((s) => s.includes(step)).length;
    expect(hits({ f: { 0: r(false) } })).toBeGreaterThan(3 * hits({ f: { 0: r(true) } }));
  });
  it('builds a set of the requested size without repeats, easy to hard', () => {
    const set = smartSet(all, {}, 4);
    expect(new Set(set).size).toBe(4);
    expect(set.map((e) => e.level)).toEqual([...set.map((e) => e.level)].sort());
    expect(smartSet(all, {}, 10)).toHaveLength(5);
    expect(smartSet([], {}, 5)).toEqual([]);
  });
  it('prefers mistakes over solved exercises, and no topic over another', () => {
    let seed = 1; const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const many = Array.from({ length: 40 }, (_, i) => ex(`${i % 2 ? 'c' : 'v'}${i}`, i % 2 ? 'complex' : 'vectors', `l${i}`, 1));
    let complex = 0, wrong = 0, solved = 0;
    const results = { v0: { 0: r(false) }, v2: { 0: r(true) } };
    for (let i = 0; i < 400; i++) {
      const set = smartSet(many, results, 6, random);
      complex += set.filter((e) => e.topic === 'complex').length;
      if (set.some((e) => e.id === 'v0')) wrong++;
      if (set.some((e) => e.id === 'v2')) solved++;
    }
    expect(complex / 2400).toBeGreaterThan(0.4);
    expect(complex / 2400).toBeLessThan(0.55);
    expect(wrong).toBeGreaterThan(solved * 4);
  });
});
