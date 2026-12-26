import { describe, expect, it } from 'vitest';
import { renderMath } from '../src/components/MathText';
import { GUIDED_IDS, loadGuided } from '../src/lib/interactive';

/** Every string anywhere in a data module. */
const strings = (v: unknown, out: string[] = []): string[] => {
  if (typeof v === 'string') out.push(v);
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out));
  return out;
};
const formula = /\$\$[\s\S]+?\$\$|\$[^$]+?\$/g;
/** Bold that would reach the page as asterisks. */
const literal = (list: string[]) => list.filter((t) => t.replace(formula, '').includes('**') && renderMath(t.replace(formula, '$x$')).includes('**'));

describe('renderMath', () => {
  it('bold without formulas, twice in a line', () => expect(renderMath('**א** ב **ג**')).toBe('<strong>א</strong> ב <strong>ג</strong>'));
  it('bold around a formula', () => { const h = renderMath('**פי $3$** יותר'); expect(h).not.toContain('**'); expect(h).toMatch(/^<strong>פי .*<\/strong> יותר$/); });
  it('an attached prefix stays inside the bold', () => expect(renderMath('**ב־$x$ בלבד**')).toMatch(/^<strong><span class="math-glue[^"]*">ב־.*<\/span> בלבד<\/strong>$/));
  it('bold ends before the attached prefix', () => expect(renderMath('**כל**־$x$')).toMatch(/^<strong>כל<\/strong><span class="math-glue[^"]*">־/));
  it('lonely asterisks stay', () => expect(renderMath('2 ** 3')).toBe('2 ** 3'));
});

describe('no literal asterisks on the page', () => {
  const modules = import.meta.glob(['../src/data/**/*.ts', '!../src/data/interactive/**']);
  it.each(Object.keys(modules))('%s', async (file) => expect(literal(strings(await modules[file]()))).toEqual([]));
  it.each(GUIDED_IDS)('guided %s', async (id) => expect(literal(strings(await loadGuided(id)))).toEqual([]));
});
