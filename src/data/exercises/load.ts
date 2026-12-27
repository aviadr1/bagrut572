/** Exercises in the browser: one topic at a time. Pages that are built from exercises import ./index instead; importing it in a script would send all of them to every student. */
import type { TopicId } from '../curriculum';
import type { Exercise } from '../types';
const FILES = import.meta.glob<{ default: Exercise[] }>(['./*.ts', '!./index.ts', '!./load.ts', './drills/*.ts', '!./drills/kit.ts', '../topics/*/exercises.ts']);
/** Every exercise of a topic, in the order of ./index. */
export const loadTopic = async (topic: TopicId): Promise<Exercise[]> =>
  (await Promise.all([`./${topic}.ts`, `./drills/${topic}.ts`, `../topics/${topic}/exercises.ts`].flatMap((p) => (FILES[p] ? [FILES[p]()] : [])))).flatMap((f) => f.default);
