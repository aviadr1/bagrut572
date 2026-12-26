import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { ALL_LESSONS } from '../src/data/curriculum';
import complex from '../src/data/exercises/complex';
import complexSequences from '../src/data/exercises/complex-sequences';
import sequences from '../src/data/exercises/sequences';
import { checkAnswer } from '../src/lib/answers';

const all = [...sequences, ...complex, ...complexSequences];

/** Throws on bad LaTeX, on Hebrew or ** left in the wrong place, and on an odd number of $. */
function checkText(text: string) {
  for (const p of text.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g)) {
    if (p.startsWith('$')) katex.renderToString(p.replace(/^\$+|\$+$/g, ''), { throwOnError: true, strict: false });
    else {
      expect(p, text).not.toMatch(/[$\\]/);
      expect((p.match(/\*\*/g) ?? []).length % 2, text).toBe(0);
    }
  }
}

describe('exercise content', () => {
  it('ids are unique and lessons exist', () => {
    expect(new Set(all.map((e) => e.id)).size).toBe(all.length);
    for (const e of all) { expect(ALL_LESSONS).toContain(e.lesson); expect(e.lesson.startsWith(e.topic + '/'), e.id).toBe(true); }
  });
  it.each(all.map((e) => [e.id, e] as const))('%s: valid text, and the shown answer is accepted', (_, e) => {
    if (e.stem) checkText(e.stem);
    for (const p of e.parts) {
      [p.prompt, ...(p.hints ?? []), ...p.solution].forEach(checkText);
      expect(p.solution.length).toBeGreaterThan(0);
      expect(p.hints?.length, `${e.id} needs hints`).toBeGreaterThan(0);
      const a = p.answer;
      if (a.kind === 'choice') { a.options.forEach(checkText); expect(a.options[a.correct]).toBeDefined(); expect(new Set(a.options).size).toBe(a.options.length); }
      else if (a.kind === 'open') checkText(a.display.includes('$') ? a.display : `$${a.display}$`);
      else { checkText(`$${a.display}$`); expect(checkAnswer(a.display, a), `${e.id}: ${a.display}`).toMatchObject({ status: 'correct' }); }
    }
  });
});
