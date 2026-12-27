/** A short list of all exercises, made while building: enough to filter, count and choose. The exercises themselves are loaded by topic (data/exercises/load.ts). */
import type { TopicId } from '../data/curriculum';
import type { Brief, Exercise } from '../data/types';
import { forQuick } from './practice';

/** Plain text and not JSON, because it travels in an attribute, where every quote mark takes six letters. */
export function encodeIndex(all: Exercise[]): string {
  const quick = new Set(forQuick(all).map((e) => e.id));
  let place = '';
  return all.flatMap((e) => {
    const here = ['', e.topic, e.lesson, e.unit ?? ''].join('\t'), head = here === place ? [] : [here];
    place = here;
    return [...head, [e.id, e.level, e.parts.length, (e.use === 'quiz' ? 'z' : '') + (quick.has(e.id) ? 'q' : ''), e.title, e.from ?? ''].join('\t')];
  }).join('\n');
}
let last: { text: string; list: Brief[] } | null = null;
export function decodeIndex(text: string): Brief[] {
  if (last?.text === text) return last.list;
  let topic = '', lesson = '', unit = '';
  const list = text.split('\n').flatMap((line): Brief[] => {
    const [id, ...f] = line.split('\t') as [string, ...string[]];
    if (!id) { [topic, lesson, unit] = f as [string, string, string]; return []; }
    const [level, parts, flags, title, from] = f as [string, string, string, string, string];
    return [{ id, topic: topic as TopicId, lesson, ...(unit && { unit }), ...(from && { from }), ...(flags.includes('z') && { use: 'quiz' as const }), ...(flags.includes('q') && { quick: true as const }), title, level: Number(level) as Brief['level'], parts: { length: Number(parts) } }];
  });
  last = { text, list };
  return list;
}
