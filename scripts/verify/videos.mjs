// Verifies the merged list of src/data/videos.ts (videos.json + videos-extra.json) against YouTube oEmbed (exists, embeddable, title and channel match) and curriculum.ts.
// Run with node, not bun: Bun 1.3.14 turns Hebrew inside String.raw into literal \uXXXX text when it runs a .ts file itself.
// (`bun run build` is not affected: Astro/Vite compiles the files.)
import { existsSync, globSync } from 'node:fs';
import { VIDEOS } from '../../src/data/videos.ts';
import { TOPICS, ALL_LESSONS } from '../../src/data/curriculum.ts';

if (process.versions.bun) { console.error('Run with: node scripts/verify/videos.mjs'); process.exit(2); }

const LESSONS = 'src/content/lessons/';
const units = globSync(`${LESSONS}*/*/*.mdx`).map((f) => f.replaceAll('\\', '/').slice(LESSONS.length, -4)).sort();

const errors = [];
const seen = new Set();
for (const v of VIDEOS) {
  const fail = (msg) => errors.push(`${v.youtubeId}: ${msg}`);
  if (seen.has(v.youtubeId)) fail('duplicate id');
  seen.add(v.youtubeId);
  if (!TOPICS.some((t) => t.id === v.topic)) fail(`unknown topic ${v.topic}`);
  if (!v.lessons?.length) fail('no lesson');
  for (const l of v.lessons ?? []) if (!ALL_LESSONS.includes(l)) fail(`unknown lesson ${l}`);
  for (const u of v.units ?? []) {
    if (!existsSync(`${LESSONS}${u}.mdx`)) fail(`unknown unit ${u}`);
    if (!v.lessons?.includes(u.split('/').slice(0, 2).join('/'))) fail(`lesson of unit ${u} is missing in lessons`);
  }
  if (v.lang === 'en' && !v.why.includes('באנגלית')) fail('English video not labeled in why');
  const res = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${v.youtubeId}&format=json`);
  if (!res.ok) { fail(`oEmbed ${res.status}`); continue; }
  const o = await res.json();
  if (o.title !== v.title) fail(`title differs: ${o.title}`);
  if (o.author_name !== v.channel) fail(`channel differs: ${o.author_name}`);
}
for (const t of TOPICS) {
  const vs = VIDEOS.filter((v) => v.topic === t.id);
  console.log(`${t.id}: he ${vs.filter((v) => v.lang === 'he').length}, en ${vs.filter((v) => v.lang === 'en').length}`);
}
const empty = ALL_LESSONS.filter((l) => !VIDEOS.some((v) => v.lessons?.includes(l)));
console.log(`total ${VIDEOS.length}; lessons without video: ${empty.join(', ') || 'none'}`);
const perUnit = units.map((u) => [u, VIDEOS.filter((v) => v.units?.includes(u)).length]);
console.log(`units ${units.length}; without video: ${perUnit.filter(([, n]) => !n).map(([u]) => u).join(', ') || 'none'}`);
const crowded = perUnit.filter(([, n]) => n > 3);
if (crowded.length) console.log(`more than 3 videos: ${crowded.map(([u, n]) => `${u} (${n})`).join(', ')}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('all verified');
