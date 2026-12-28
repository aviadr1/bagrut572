import { parse } from 'yaml';
import type { ZodType } from 'zod';
import { topicOf, type TopicId } from '../curriculum';

export function checkUnique(values: (string | number)[], field: string) {
  const seen = new Set<string | number>();
  for (const value of values) {
    if (seen.has(value)) throw new Error(`Duplicate ${field}: ${value}`);
    seen.add(value);
  }
}

/** The filename owns the topic. Each family has its own published order. */
export function readAids<T extends { version: number; order?: number }>(
  files: Record<string, unknown>, schema: ZodType<T>, targets?: (data: T) => string[],
): { topic: TopicId; data: T }[] {
  const records = Object.entries(files).map(([path, raw]) => {
    const topic = topicOf(path.split('/').at(-1)!.replace(/\.(yaml|json)$/, ''));
    if (!topic) throw new Error(`Unknown topic in ${path}`);
    const result = schema.safeParse(path.endsWith('.yaml') ? parse(String(raw)) : raw);
    if (!result.success) throw new Error(`${path}: ${result.error.message}`);
    for (const target of targets?.(result.data) ?? []) {
      const lesson = target.split('/').slice(0, 2).join('/');
      if (!topic.lessons.includes(lesson)) throw new Error(`${path}: unknown lesson for ${target}`);
    }
    return { topic: topic.id, data: result.data };
  });
  checkUnique(records.map(({ topic }) => topic), 'topic file');
  checkUnique(records.flatMap(({ data }) => data.order === undefined ? [] : [data.order]), 'topic order');
  return records.sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0));
}
