import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { formulaErrors, repairBody } from '../src/cms/body';
import { BLOCKS } from '../src/cms/components';
import { cmsConfig } from '../src/cms/config';
import { ALL_LESSONS, ALL_TOPICS } from '../src/data/curriculum';

const ROOT = 'src/content/lessons';
const files = (readdirSync(ROOT, { recursive: true }) as string[]).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.mdx'));
const body = (f: string) => readFileSync(`${ROOT}/${f}`, 'utf8').replaceAll('\r\n', '\n').replace(/^---\n[\s\S]*?\n---\n/, '');

describe('content editor', () => {
  it('has a collection for every topic and commits to this repository', () => {
    const config = cmsConfig({});
    const folders = config.collections!.flatMap((c) => ('folder' in c && c.folder ? [c.folder] : []));
    expect(folders).toEqual(ALL_TOPICS.map((t) => `${ROOT}/${t.id}`));
    const videos = config.collections!.flatMap((c) => ('file' in c && /videos\.json$/.test(c.file as string) ? [c.file as string] : []));
    expect(videos.filter((f) => !existsSync(f))).toEqual([]);
    expect(videos).toHaveLength(1 + ALL_TOPICS.filter((t) => existsSync(`src/data/topics/${t.id}/videos.json`)).length);
    expect(config.backend).toMatchObject({ name: 'github', repo: 'aviadr1/bagrut572', auth_methods: ['token'] });
  });
  it('offers only blocks that exist', () => expect(Object.keys(BLOCKS).filter((b) => !existsSync(`src/components/lesson/${b}.astro`))).toEqual([]));
  it('Sim.astro knows every simulation', () => {
    const source = readFileSync('src/components/Sim.astro', 'utf8');
    const inFolder = (dir: string) => readdirSync(dir).filter((f) => /^[A-Z]\w*\.tsx$/.test(f)).map((f) => f.replace('.tsx', ''));
    const sims = inFolder('src/components/sims');
    for (const t of ALL_TOPICS.filter((x) => existsSync(`src/components/sims/${x.id}`))) {
      const own = readFileSync(`src/components/sims/${t.id}/Sims.astro`, 'utf8');
      expect(inFolder(`src/components/sims/${t.id}`).filter((s) => !own.includes(`{name === '${s}' && <${s} client:visible />}`))).toEqual([]);
    }
    expect(sims.filter((s) => !source.includes(`{name === '${s}' && <${s} client:visible />}`) || !source.includes(`  '${s}',`))).toEqual([]);
  });
  it('is hidden from search engines', () => expect(readFileSync('src/pages/admin/index.astro', 'utf8')).toContain('content="noindex, nofollow"'));
});

describe('lesson files', () => {
  it('are a lesson of curriculum.ts or a unit inside one, so that no page disappears silently', () =>
    expect(files.map((f) => f.replace('.mdx', '')).filter((id) => !ALL_LESSONS.includes(id) && !(ALL_LESSONS.includes(id.replace(/\/[^/]+$/, '')) && /\/\d\d-[a-z0-9-]+$/.test(id)))).toEqual([]));
  it.each(files)('%s is left alone by the save hook and has no broken formula', (f) => {
    expect(repairBody(body(f))).toBe(body(f));
    expect(formulaErrors(body(f))).toEqual([]);
  });
});

describe('repairBody', () => {
  it.each([
    ['after a formula', '$$\nx^2\n$$ טקסט', '$$\nx^2\n$$\n\nטקסט'],
    ['before a formula', 'טקסט $$\nx^2\n$$', 'טקסט\n\n$$\nx^2\n$$'],
    ['after a closing tag', '<Callout>\n- א\n</Callout> טקסט', '<Callout>\n- א\n</Callout>\n\nטקסט'],
    ['after a simulation', '<Sim name="GaussPlane" /> טקסט', '<Sim name="GaussPlane" />\n\nטקסט'],
    ['before a tag', 'טקסט <Example title="א">', 'טקסט\n\n<Example title="א">'],
  ])('moves text %s to its own paragraph', (_, before, after) => { expect(repairBody(before)).toBe(after); expect(repairBody(after)).toBe(after); });
  it.each([
    '<Mistake title="לתרגם ״עולה״ ל־q > 1">',
    '<Mistake title="לתרגם ״עולה״ ל־$q > 1$">',
    "<Example title='כאשר q > 1 וגם a < 0'>",
    '<Sim name="GaussPlane" ask="מתי $|z| > 1$ ?" />',
    '<Example title={"q > 1"} style={{ a: 1 }}>',
    'אם $q > 1$ אז $a <Example> b$',
    'כותבים `<Example title="א">` ואז טקסט',
    '<Mistake> טקסט בשורה אחת </Mistake>',
  ])('leaves %s alone', (s) => expect(repairBody(s)).toBe(s));
  it('still splits text after a tag whose title has ">" in it', () =>
    expect(repairBody('<Example title="q > 1"> טקסט עם $q > 1$')).toBe('<Example title="q > 1">\n\nטקסט עם $q > 1$'));
  it('leaves inline formulas, one-line display formulas and code alone', () => {
    for (const s of ['א $x$ ב', '$$x$$ ב', '```\n$$ x\n```', '$$\na\n$$\n\n$$\nb\n$$']) expect(repairBody(s)).toBe(s);
  });
  it('reports a broken formula', () => { expect(formulaErrors('א $\\frac{1}{2$ ב')).toHaveLength(1); expect(formulaErrors('א $\\frac12$ ב')).toEqual([]); });
  it('does not read code as formulas', () => expect(formulaErrors("export const A = [\n  '$\\\\frac{1$',\n];\n\nא $x$ $\\frac{1$")).toHaveLength(1));
});
