import { parse } from 'yaml';
import { readFileSync, globSync } from 'node:fs';
import { expect, it } from 'vitest';
import { cmsConfig } from '../src/cms/config';
import { entryErrors } from '../src/cms/entry-errors';

it('accepts each published JSON and YAML record through its actual CMS save validator', () => {
  const errors: string[] = [];
  const seen = new Set<string>();
  const read = (path: string) => {
    const key = path.replaceAll('\\', '/');
    if (seen.has(key)) throw Error('Duplicate CMS owner for ' + key);
    seen.add(key);
    const source = readFileSync(path, 'utf8');
    return path.endsWith('.yaml') ? parse(source) : JSON.parse(source);
  };
  for (const c of cmsConfig({}).collections!) {
    if (!('name' in c) || !c.name) continue;
    const name = c.name;
    const check = (data: Record<string, unknown>, slug: string, file?: string) => {
      const result = entryErrors(data, name, slug, file);
      if (Object.keys(result).length) errors.push(c.name + '/' + slug + ' ' + JSON.stringify(result).slice(0, 250));
    };
    if ('files' in c) for (const f of c.files) check(read(f.file), f.name, f.name);
    if ('file' in c && c.file) read(c.file).forEach((v: Record<string, unknown>, i: number) => check(v, String(i)));
    if ('folder' in c && c.extension === 'json') {
      for (const path of globSync(c.folder + '/**/*.json')) check(read(path), path);
    }
  }
  expect(errors.slice(0, 15)).toEqual([]);
  const uncovered = globSync('src/data/**/*.{json,yaml}').map(p => p.replaceAll('\\', '/')).filter(p => !seen.has(p));
  expect(uncovered).toEqual([]);
}, 60000);
