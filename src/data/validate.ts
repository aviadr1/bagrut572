import type { Resource, Video } from './types';
import { ALL_LESSONS, ALL_TOPICS } from './curriculum.ts';

/** Checks for the JSON data that people edit in /admin/. A mistake stops the build, so it never reaches the site. */
type Row = Record<string, unknown>;
type Rule = { required?: boolean; ok: (v: unknown) => boolean; want: string };

const text: Rule = { ok: (v) => typeof v === 'string' && v.trim() !== '', want: 'non-empty text' };
const oneOf = (list: readonly string[]): Rule => ({ ok: (v) => typeof v === 'string' && list.includes(v), want: `one of: ${list.join(', ')}` });
const must = (r: Rule): Rule => ({ ...r, required: true });
const TOPIC_IDS = ALL_TOPICS.map((t) => t.id as string);

export const LANGS = ['he', 'en'] as const;
export const KINDS = ['exam', 'solution', 'matkonet', 'worksheet', 'summary', 'course', 'formula-sheet'] as const;

const VIDEO: Record<keyof Video, Rule> = {
  youtubeId: must({ ok: (v) => typeof v === 'string' && /^[\w-]{11}$/.test(v), want: 'the 11 characters of a YouTube id' }),
  title: must(text), channel: must(text), lang: must(oneOf(LANGS)), topic: must(oneOf(TOPIC_IDS)),
  lessons: { ok: (v) => Array.isArray(v) && v.every((l) => ALL_LESSONS.includes(l)), want: 'a list of lesson ids from curriculum.ts' },
  units: { ok: (v) => Array.isArray(v) && v.every((u) => typeof u === 'string' && ALL_LESSONS.includes(u.replace(/\/[a-z0-9-]+$/, ''))), want: 'a list of unit ids: <lesson id>/<nn-slug>' },
  minutes: { ok: (v) => typeof v === 'number' && v > 0, want: 'a positive number' },
  start: { ok: (v) => Number.isInteger(v) && (v as number) > 0, want: 'a whole number of seconds' },
  why: must(text),
};
const RESOURCE: Record<keyof Resource, Rule> = {
  title: must(text), source: must(text), kind: must(oneOf(KINDS)), topic: must(oneOf([...TOPIC_IDS, 'exam'])),
  url: must({ ok: (v) => typeof v === 'string' && /^https?:\/\//.test(v) && URL.canParse(v), want: 'a full http(s) address' }),
  year: { ok: (v) => typeof v === 'string' && /^\d{4}$/.test(v), want: 'a year such as "2026", as text' },
  note: text,
  solved: { ok: (v) => typeof v === 'boolean', want: 'true or false' },
};

function check<T>(file: string, data: unknown, rules: Record<string, Rule>, key: string): T[] {
  if (!Array.isArray(data)) throw new Error(`${file}: expected a list`);
  const errors: string[] = [];
  const seen = new Set<unknown>();
  (data as Row[]).forEach((row, i) => {
    const at = `${file} #${i + 1} (${String(row?.title ?? row?.[key] ?? '?')})`;
    if (typeof row !== 'object' || row === null) { errors.push(`${at}: not an object`); return; }
    for (const [name, rule] of Object.entries(rules)) {
      const v = row[name];
      if (v === undefined) { if (rule.required) errors.push(`${at}: ${name} is missing`); }
      else if (!rule.ok(v)) errors.push(`${at}: ${name} is ${JSON.stringify(v)}, expected ${rule.want}`);
    }
    for (const name of Object.keys(row)) if (!(name in rules)) errors.push(`${at}: unknown field ${name}`);
    if (seen.has(row[key])) errors.push(`${at}: the same ${key} appears twice`);
    seen.add(row[key]);
  });
  if (errors.length) throw new Error(`Invalid data\n${errors.join('\n')}`);
  return data as T[];
}
export const checkVideos = (data: unknown, file = 'videos.json') => check<Video>(file, data, VIDEO, 'youtubeId');
export const checkResources = (data: unknown) => check<Resource>('resources.json', data, RESOURCE, 'url');
