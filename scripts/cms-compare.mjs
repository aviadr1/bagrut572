// Builds the site twice, with the lessons of this checkout and with the ones saved by scripts/cms_roundtrip.py, and compares the lesson pages.
// Run: node scripts/cms-compare.mjs <OUT folder of cms_roundtrip.py>. Works in shots/cms-check (ignored by git).
import { cpSync, globSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const saved = resolve(process.argv[2]);
const work = resolve('shots/cms-check');
const build = (name, extra) => {
  const dir = join(work, name);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  for (const f of ['src', 'public', 'astro.config.mjs', 'package.json', 'tsconfig.json']) cpSync(f, join(dir, f), { recursive: true });
  rmSync(join(dir, 'src/pages/admin'), { recursive: true });
  if (extra) cpSync(join(extra, 'src/content'), join(dir, 'src/content'), { recursive: true });
  execFileSync(process.execPath, [resolve('node_modules/astro/bin/astro.mjs'), 'build'], { cwd: dir, stdio: ['ignore', 'ignore', 'inherit'] });
  return join(dir, 'dist/lessons');
};
// What the roundtrip changed on purpose, and differences no reader can see: whitespace, asset hashes and island ids.
const clean = (html) => html
  .replace(/<p>\s*QQQQ\s*<\/p>/g, '').replace(/\s*QQQQ/g, '')
  .replace(/כ־\d+ דקות/g, 'minutes').replace(/\/_astro\/[^"' )]+/g, 'asset').replace(/ uid="[^"]*"/g, '')
  .replace(/\s+/g, ' ').replace(/> /g, '>').replace(/ </g, '<');
const before = build('before'), after = build('after', saved);
let bad = 0;
const pages = globSync('**/index.html', { cwd: before });
for (const page of pages) {
  const a = clean(readFileSync(join(before, page), 'utf8')), b = clean(readFileSync(join(after, page), 'utf8'));
  if (a === b) continue;
  bad++;
  let i = 0;
  while (a[i] === b[i]) i++;
  console.log(`DIFFERENT ${page}\n  before: ${a.slice(Math.max(0, i - 80), i + 160)}\n  after:  ${b.slice(Math.max(0, i - 80), i + 160)}`);
}
console.log(`${pages.length} pages compared, ${bad} different`);
process.exit(bad ? 1 : 0);
