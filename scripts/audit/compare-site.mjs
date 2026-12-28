// Compare two static builds, retaining student text, markup, links, SVGs, island names and props.
// Usage: node scripts/audit/compare-site.mjs path/to/old/dist dist
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'parse5';

const [, , before, after = 'dist'] = process.argv;
if (!before) throw Error('Provide the old build directory');
const routes = root => globSync('**/*.html', { cwd: root }).filter(p => !/^admin[\\/]/.test(p)).sort();
const additionsAllowed = process.argv.includes('--allow-added-overview-videos');
const original = routes(before);
const current = new Set(routes(after));
const stable = (key, obj) => obj && typeof obj === 'object' && !Array.isArray(obj)
  ? Object.fromEntries(Object.entries(obj).filter(([,v]) => !(Array.isArray(v) && v.length === 1 && v[0] === 0)).sort(([a], [b]) => a.localeCompare(b))) : obj;
function page(root, path, existing) {
  const output = [], links = [], videos = [];
  function walk(node) {
    if (node.nodeName === '#text') {
      const s = node.value.replace(/\s+/g, ' ').trim();
      if (s) output.push(s);
      return;
    }
    if (['style', 'script', '#comment'].includes(node.nodeName)) return;
    if (node.tagName) {
      const attrs = {};
      for (let { name, value } of node.attrs) {
        if ((name === 'prefix' && node.tagName === 'astro-island') || name === 'uid' || name.startsWith('data-astro-cid-')) continue;
        if (name === 'props' && node.tagName === 'astro-island') value = JSON.parse(value);
        if (typeof value === 'string' && value.startsWith('/_astro/')) value = value.replace(/\.[\w-]{8}(?=\.\w+$)/, '');
        if (name === 'href' && node.tagName === 'a') links.push(value);
        if (name === 'data-yt') videos.push(value);
        attrs[name] = value;
      }
      output.push(node.tagName + JSON.stringify(attrs, stable));
    }
    node.childNodes?.forEach(walk);
    if (node.tagName) output.push('/' + node.tagName);
  }
  const html = readFileSync(join(root, path), 'utf8');
  // React streams adjacent text nodes with empty comment separators and generates
  // per-island ID prefixes from traversal order. The wrapper changes that counter.
  let comparable = html;
  if (existing && additionsAllowed && /^lessons[\\/][^\\/]+[\\/][^\\/]+[\\/]index\.html$/.test(path)) {
    // Only new cards and their count may change. Keep the original cards, order and all other markup.
    comparable = html.replace(/<details><summary>סרטונים נוספים \((\d+)\)<\/summary>([\s\S]*?)<\/details>/g, (section, count) => {
      let added = 0;
      const kept = section.replace(/<article class="video"[^>]*>[\s\S]*?<\/article>/g, card => {
        const id = card.match(/data-yt="([^"]+)"/)?.[1];
        if (!id || existing.includes(id)) return card;
        added++;
        extra++;
        console.log('Additional video', path, id);
        return '';
      });
      return added === Number(count) ? '' : kept.replace('(' + count + ')', '(' + (Number(count) - added) + ')');
    });
  }
  walk(parse(comparable.replaceAll('<!---->', '').replaceAll('<!-- -->', '').replace(/([:«_])r\d+([Rr_:»])/g, '$1react$2')));
  return { output, links, videos };
}
let changed = 0, missing = 0, lost = 0, extra = 0;
for (const path of original) {
  if (!current.delete(path)) { console.log('Missing', path); missing++; continue; }
  const a = page(before, path), b = page(after, path, a.videos);
  const counts = new Map();
  for (const url of b.links) counts.set(url, 1 + (counts.get(url) ?? 0));
  for (const url of a.links) {
    if (!counts.get(url)) { console.log('Lost link', path, url); lost++; }
    else counts.set(url, counts.get(url) - 1);
  }
  const additions = b.videos.filter(v => !a.videos.includes(v));
  if (!additionsAllowed) extra += additions.length;
  let i = 0;
  while (i < a.output.length && a.output[i] === b.output[i]) i++;
  if (i === a.output.length && i === b.output.length) continue;
  const x = a.output[i] ?? '', y = b.output[i] ?? '';
  let j = 0;
  while (j < x.length && x[j] === y[j]) j++;
  console.log('Changed', path, additions.join(','), x.slice(Math.max(0, j - 32), j + 75), '=>', y.slice(Math.max(0, j - 32), j + 75));
  changed++;
}
console.log({ pages: original.length, missing, added: current.size, changed, lost, addedVideos: extra });
if (!original.length || missing || current.size || changed || lost) process.exitCode = 1;
