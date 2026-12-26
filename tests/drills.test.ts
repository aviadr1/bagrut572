import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { EXERCISES } from '../src/data/exercises';
import { checkAnswer } from '../src/lib/answers';

const byId = new Map(EXERCISES.map((e) => [e.id, e]));
const drills = EXERCISES.filter((e) => /-d\d+$/.test(e.id));

function checkText(text: string) {
  for (const p of text.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g)) {
    if (p.startsWith('$')) katex.renderToString(p.replace(/^\$+|\$+$/g, ''), { throwOnError: true, strict: false });
    else { expect(p, text).not.toMatch(/[$\\]/); expect((p.match(/\*\*/g) ?? []).length % 2, text).toBe(0); }
  }
}

describe('short exercises', () => {
  it('"from" points to a full exercise of the same topic', () => {
    const bad = EXERCISES.filter((e) => e.from && (byId.get(e.from)?.topic !== e.topic || byId.get(e.from)?.from)).map((e) => e.id);
    expect(bad).toEqual([]);
  });
  it('each split has 3 to 6 steps', () => {
    const n = new Map<string, number>();
    for (const e of drills) if (e.from) n.set(e.from, (n.get(e.from) ?? 0) + 1);
    expect([...n].filter(([, k]) => k < 3 || k > 6)).toEqual([]);
  });
  it.each(drills.map((e) => [e.id, e] as const))('%s: short, readable, answer accepted', (_, e) => {
    expect(e.parts.length).toBeLessThanOrEqual(2);
    expect(e.use).not.toBe('quiz');
    for (const p of e.parts) {
      expect(p.hints?.length).toBeGreaterThan(0);
      expect(p.solution.length).toBeGreaterThan(0);
      [p.prompt, ...(p.hints ?? []), ...p.solution].forEach(checkText);
      const a = p.answer;
      if (a.kind === 'choice') { a.options.forEach(checkText); expect(a.options[a.correct]).toBeDefined(); expect(new Set(a.options).size).toBe(a.options.length); }
      else if (a.kind !== 'open') { checkText(`$${a.display}$`); expect(checkAnswer(a.display, a), a.display).toMatchObject({ status: 'correct' }); }
    }
  });
});
