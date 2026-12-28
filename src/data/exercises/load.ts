/** Exercises in the browser are loaded a single topic at a time. */
import type { TopicId } from '../curriculum';
import type { Exercise } from '../types';
import { decodeExercise, isDrill, type StoredExercise } from './wire.ts';

const files = import.meta.glob<StoredExercise[]>('./banks/*.json', { import: 'default' });

export async function loadTopic(topic: TopicId): Promise<Exercise[]> {
  const bank = files['./banks/' + topic + '.json'];
  if (!bank) return [];
  const records = (await bank()).map(decodeExercise);
  // A regular exercise appended by the CMS still comes before the fixed drills.
  return [...records.filter(e => !isDrill(e)), ...records.filter(isDrill)];
}
