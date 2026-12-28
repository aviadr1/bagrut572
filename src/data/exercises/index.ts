/** All banks are checked while building. The browser uses the lazy loader instead. */
import { ALL_TOPICS } from '../curriculum.ts';
import type { Exercise } from '../types.ts';
import { parseBank } from './schema.ts';
import { isDrill } from './wire.ts';

const files = import.meta.glob<unknown>('./banks/*.json', { eager: true, import: 'default' });
const banks = new Map(ALL_TOPICS.map(({ id }) => [id, parseBank(id, files['./banks/' + id + '.json'])]));
if (banks.size !== Object.keys(files).length) throw new Error('Exercise bank without a matching topic');

// Keep the original cross-topic order for seeded practice, tests and saved sets.
// In each topic the fixed short drills follow the regular exercises.
const first = ['sequences', 'complex', 'complex-sequences', 'vectors', 'space', 'analytic', 'exp-log', 'growth'] as const;
const drills = ['sequences', 'complex', 'complex-sequences', 'exp-log', 'growth', 'vectors', 'analytic', 'space'] as const;
const ordered = [...banks.keys()].filter(id => !first.some(t => t === id)).sort();

export const EXERCISES: Exercise[] = [
  ...first.flatMap(id => banks.get(id)!.filter(e => !isDrill(e))),
  ...drills.flatMap(id => banks.get(id)!.filter(isDrill)),
  ...ordered.flatMap(id => banks.get(id)!),
];
