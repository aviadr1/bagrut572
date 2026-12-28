import type { TopicId } from './curriculum';
import type { TriageFile } from './aids/schema';

type Question = TriageFile['items'][number];
export type TriageItem = Omit<Question, 'options' | 'correct'> & {
  topic: TopicId;
  options: [string, string, string, string];
  correct: 0 | 1 | 2 | 3;
};

/** Keep the drill's index-based API while authors can move the right answer. */
export function triageItems({ topic, data }: { topic: TopicId; data: TriageFile }): TriageItem[] {
  return data.items.map(({ options, correct, ...item }) => {
    const index = options.findIndex((o) => o.id === correct);
    if (index < 0) throw new Error(`${item.id}: unknown correct option ${correct}`);
    return {
      ...item, topic,
      options: options.map((o) => o.text) as TriageItem['options'],
      correct: index as TriageItem['correct'],
    };
  });
}
