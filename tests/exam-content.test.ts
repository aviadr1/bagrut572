import { describe, expect, it } from 'vitest';
import katex from 'katex';
import type { Exercise } from '../src/data/types';
import expLog from '../src/data/exercises/exp-log';
import growth from '../src/data/exercises/growth';
import { checkAnswer } from '../src/lib/answers';
import { ALL_LESSONS } from '../src/data/curriculum';

/** Every string is valid LaTeX, and the displayed answer is the value that is checked. */
export function checkExercise(ex: Exercise) {
  expect(ALL_LESSONS).toContain(ex.lesson);
  const texts = [ex.stem ?? '', ...ex.parts.flatMap((p) => [p.prompt, ...(p.hints ?? []), ...p.solution, ...(p.answer.kind === 'choice' ? p.answer.options : [])])];
  for (const t of texts) {
    expect(t.split('$').length % 2, `unbalanced $ in: ${t}`).toBe(1);
    for (const m of t.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) katex.renderToString(m[1] ?? m[2], { throwOnError: true, strict: false });
    expect(t.replace(/\$[^$]*\$/g, ''), `LaTeX outside $: ${t}`).not.toMatch(/\\/);
  }
  for (const p of ex.parts) {
    expect(p.solution.length).toBeGreaterThan(0);
    expect(p.hints?.length, ex.id).toBeGreaterThan(0);
    if (p.answer.kind === 'choice') { expect(p.answer.options[p.answer.correct]).toBeDefined(); expect(new Set(p.answer.options).size).toBe(p.answer.options.length); }
    if (p.answer.kind === 'number' || p.answer.kind === 'complex') {
      const typed = p.answer.display.split('\\approx')[0].replace(/\\frac(\w)(\w)/g, '(($1)/($2))').replace(/\\frac(\w)\{/g, '($1)/{').replace(/\\sqrt (\w)/g, 'sqrt($1)');
      const r = checkAnswer(typed, p.answer);
      expect(r.status, `${ex.id}: ${typed} -> ${r.message}`).toBe('correct');
    }
  }
}

describe('exp-log and growth exercises', () => {
  const all = [...expLog, ...growth];
  it('have unique ids', () => expect(new Set(all.map((e) => e.id)).size).toBe(all.length));
  it.each(all.map((e) => [e.id, e] as const))('%s', (_, e) => checkExercise(e));
});
