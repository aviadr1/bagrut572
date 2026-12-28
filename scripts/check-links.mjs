// Walks the built site (dist/) from the four section hubs, following only links in the content of a page (not the header or footer).
// Fails on a page nobody can reach, a broken internal link or #anchor, and a hub that does not list its own pages.
// Pages of a topic that is not ready (see src/data/courses.ts) are hidden: they must say noindex, and no other page may link to them.
// Usage: bun run build && bun run check:links
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { destinations } from './audit/destinations.mjs';
import { join } from 'node:path';
import { ALL_TOPICS } from '../src/data/curriculum.ts';
import { SECTIONS, sectionOf } from '../src/lib/site.ts';

const DIST = 'dist', ORIGIN = 'https://x';
const NOT_LISTED = [/^\/$/, /^\/404/, /^\/admin\//];
const pages = new Map();
const scan = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((e) => {
  const path = join(dir, e.name);
  if (e.isDirectory()) return scan(path);
  if (!e.name.endsWith('.html')) return;
  const url = `/${path.slice(DIST.length + 1).replaceAll('\\', '/').replace(/index\.html$/, '')}`;
  const html = readFileSync(path, 'utf8');
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>')).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<nav class="crumbs"[\s\S]*?<\/nav>/, '');
  const links = (s) => [...s.matchAll(/<a\s[^>]*?href="([^"]*)"/g)].map((m) => m[1].replaceAll('&#38;', '&').replaceAll('&amp;', '&'));
  pages.set(url, { noindex: /<meta name="robots" content="noindex"/.test(html), ids: new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1])), content: links(main), all: links(html.replace(/<script[\s\S]*?<\/script>/g, '')), header: html.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)?.[0] ?? '' });
});
scan(DIST);
// PUBLIC_DRAFTS=1, the same as for the build, counts every topic as ready.
const notReady = process.env.PUBLIC_DRAFTS === '1' ? [] : ALL_TOPICS.filter((t) => !t.ready).map((t) => t.id);
const hidden = new Set([...pages].filter(([url, p]) => p.noindex && !url.startsWith('/admin/')).map(([url]) => url));

const problems = [];
const sources = destinations();
const external = new Set();
for (const [path, page] of pages) for (const href of page.all) {
  if (!/^https?:\/\//i.test(href)) continue;
  const address = new URL(href).href;
  if (!sources.has(address)) problems.push('External link missing a CMS source on ' + path + ': ' + address);
  external.add(address);
}
console.log(external.size + ' distinct external destinations checked against CMS records (offline)');
const inside = (href, from) => { const u = new URL(href, ORIGIN + from); return u.origin === ORIGIN ? u : null; };
for (const [from, page] of pages) for (const href of new Set(page.all)) {
  const u = inside(href, from);
  if (!u || u.protocol !== 'https:') continue;
  const to = pages.get(u.pathname);
  if (!to) { if (!existsSync(join(DIST, u.pathname))) problems.push(`broken link: ${from} -> ${href}`); continue; }
  const id = decodeURIComponent(u.hash.slice(1));
  if (id && !to.ids.has(id)) problems.push(`broken anchor: ${from} -> ${href}`);
}

for (const id of notReady) for (const url of pages.keys()) if (new RegExp(`^/(topics|lessons|ideas)/${id}/`).test(url) && !hidden.has(url)) problems.push(`not ready, but not hidden: ${url}`);
for (const [from, page] of pages) if (!hidden.has(from)) for (const href of new Set(page.all)) {
  const u = inside(href, from);
  if (u && hidden.has(u.pathname)) problems.push(`link to a hidden page: ${from} -> ${href}`);
}

const reached = new Map(SECTIONS.map((s) => [s.href, 0]));
const queue = [...reached.keys()];
for (let at; (at = queue.shift());) for (const href of pages.get(at)?.content ?? []) {
  const u = inside(href, at);
  if (u && pages.has(u.pathname) && !reached.has(u.pathname)) { reached.set(u.pathname, reached.get(at) + 1); queue.push(u.pathname); }
}
for (const url of pages.keys()) if (!reached.has(url) && !hidden.has(url) && !NOT_LISTED.some((r) => r.test(url))) problems.push(`orphan page: ${url}`);

for (const s of SECTIONS) {
  const listed = new Set(pages.get(s.href)?.content);
  for (const p of s.pages) {
    // An entry that is a part of the hub page itself is not listed there, but it must exist.
    const part = p.href.startsWith(`${s.href}#`) ? p.href.split('#')[1] : null;
    if (part ? !pages.get(s.href)?.ids.has(part) : !listed.has(p.href)) problems.push(`hub ${s.href} does not ${part ? 'contain' : 'list'} ${p.href}`);
  }
}
for (const [url, page] of pages) {
  if (NOT_LISTED.some((r) => r.test(url))) continue;
  const section = sectionOf(url);
  if (!section) problems.push(`no section: ${url}`);
  else if (!new RegExp(`href="${section.href}"[^>]*aria-current`).test(page.header)) problems.push(`header does not mark ${section.href} on ${url}`);
}

if (problems.length) { console.error(`${problems.slice(0, 60).join('\n')}\n${problems.length} problems`); process.exit(1); }
console.log(`${pages.size} pages, ${hidden.size} of them hidden (topics that are not ready), the others all reachable from the four sections (at most ${Math.max(...reached.values())} links deep), no broken internal link.`);
