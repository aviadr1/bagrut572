import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { ALL_LESSONS } from '../src/data/curriculum';
import { EXERCISES } from '../src/data/exercises';
import { VIDEOS } from '../src/data/videos';

const file = (id: string) => `src/content/lessons/${id}.mdx`;
type Ex = (typeof EXERCISES)[number];
const failing = (ok: (e: Ex) => boolean) => EXERCISES.filter((e) => !ok(e)).map((e) => e.id);
/** Same rule as ExerciseCard: a display with its own $ or with Hebrew is text, anything else is LaTeX. */
const shown = (d: string) => (/[$\u0590-\u05FF]/.test(d) ? d : `$${d}$`);
const texts = (e: Ex) => [
  e.stem ?? '',
  ...e.parts.flatMap((p) => [p.prompt, ...(p.hints ?? []), ...p.solution, ...(p.answer.kind === 'choice' ? p.answer.options : [shown(p.answer.display)])]),
];

describe('content links', () => {
  it('exercise ids are unique', () => expect(new Set(EXERCISES.map((e) => e.id)).size).toBe(EXERCISES.length));
  it('exercises point to a known lesson', () => expect(failing((e) => ALL_LESSONS.includes(e.lesson))).toEqual([]));
  it('exercise units exist and belong to the lesson', () =>
    expect(failing((e) => !e.unit || (e.unit.startsWith(`${e.lesson}/`) && existsSync(file(e.unit))))).toEqual([]));
  it('quiz items are single part and auto-checkable', () =>
    expect(failing((e) => e.use !== 'quiz' || (e.parts.length === 1 && e.parts[0]!.answer.kind !== 'open'))).toEqual([]));
  it('video lessons and units exist', () =>
    expect(
      VIDEOS.filter((v) => !((v.lessons ?? []).every((l) => ALL_LESSONS.includes(l)) && (v.units ?? []).every((u) => existsSync(file(u))))).map((v) => v.youtubeId),
    ).toEqual([]));
  it('all formulas in exercises parse', () => {
    const errors: string[] = [];
    for (const e of EXERCISES)
      for (const t of texts(e))
        for (const m of t.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) {
          try { katex.renderToString(m[1] ?? m[2]!, { strict: false }); } catch { errors.push(`${e.id}: ${m[0]}`); }
        }
    expect(errors).toEqual([]);
  });
});
