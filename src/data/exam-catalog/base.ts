import { z } from 'zod';
import { ALL_LESSONS, ALL_TOPICS, type TopicId } from '../curriculum.ts';

export const text = z.string().regex(/\S/);
export const url = z.url({ protocol: /^https?$/ });
export const identifier = z.string().regex(/^[a-z0-9-]+$/);
export const positive = z.int().positive();
export const topic = z.custom<TopicId>((v) => ALL_TOPICS.some(t => t.id === v), 'Unknown topic');
export const lesson = text.refine(id => ALL_LESSONS.includes(id), 'Unknown lesson');
export const unit = text.refine(id => /^.+\/\d\d-[a-z0-9-]+$/.test(id) && ALL_LESSONS.includes(id.slice(0, id.lastIndexOf('/'))), 'Unknown unit parent');
export const unique = <T>(values: T[]) => new Set(values).size === values.length;
export function keyed<T extends { id: string }>(items: T[], file: string): T[] {
  if (!unique(items.map(it => it.id))) throw new Error(file + ': duplicate id');
  return items;
}
