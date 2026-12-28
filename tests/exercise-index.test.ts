import { isDeepStrictEqual } from 'node:util';
import { describe, expect, it } from 'vitest';
import { type TopicId } from '../src/data/curriculum';
import { EXERCISES } from '../src/data/exercises';
import { loadTopic } from '../src/data/exercises/load';
import { TRIAGE_ITEMS } from '../src/data/triage';
import { loadTriage } from '../src/data/triage-load';
import { decodeIndex, encodeIndex } from '../src/lib/exercise-index';
import { forQuick } from '../src/lib/practice';

describe('what the browser loads instead of all exercises', () => {
  it('the index says the same as the exercises, in the same order', () => {
    const quick = new Set(forQuick(EXERCISES).map((e) => e.id));
    expect(decodeIndex(encodeIndex(EXERCISES))).toEqual(EXERCISES.map((e) => ({
      id: e.id, topic: e.topic, lesson: e.lesson, title: e.title, level: e.level, parts: { length: e.parts.length },
      ...(e.unit && { unit: e.unit }), ...(e.from && { from: e.from }), ...(e.use === 'quiz' && { use: 'quiz' }), ...(quick.has(e.id) && { quick: true }),
    })));
  });
  it('every topic loads exactly its own exercises', async () => {
    let total = 0;
    for (const t of new Set(EXERCISES.map((e) => e.topic))) {
      const loaded = await loadTopic(t), mine = EXERCISES.filter((e) => e.topic === t);
      expect(loaded.map((e) => e.id), t).toEqual(mine.map((e) => e.id));
      expect(isDeepStrictEqual(loaded, mine), t + ' has identical published and lazy content').toBe(true);
      total += loaded.length;
    }
    expect(total).toBe(EXERCISES.length);
  });
  it('"which technique" questions of any topics are the same, in the same order', async () => {
    const all = [...new Set(TRIAGE_ITEMS.map((i) => i.topic))];
    for (const want of [all, all.slice(0, 2), all.slice(-2)] as TopicId[][]) expect(await loadTriage(want)).toEqual(TRIAGE_ITEMS.filter((i) => want.includes(i.topic)));
  });
});
