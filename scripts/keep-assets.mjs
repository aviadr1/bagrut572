// Runs after the build on Render. Every deploy replaces the site, and the scripts in /_astro/ get new names. A page that a student
// opened before the deploy still asks for the old names, and its activities would be dead. So scripts and styles that were live
// until now are copied into the new build, for two days. Never fails a build. The second net is src/lib/recover.js.
// Usage: node scripts/keep-assets.mjs [--force]   (--force: also outside Render, to try it)
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const HOUR = 3600e3, KEEP = 48 * HOUR, MAX_BYTES = 120e6;
export const LIST = 'kept-assets.json';
const NAME = /^[\w.~-]+\.(js|css)$/;

/** What to copy: [name, when it left the site], newest first. before: the list of the live site. now: names in the new build. */
export function toKeep(before, now, time) {
  const built = new Set(now), out = new Map();
  for (const [name, left] of Object.entries(before?.kept ?? {})) if (Number.isFinite(left) && time - left < KEEP) out.set(name, left);
  for (const name of Array.isArray(before?.current) ? before.current : []) out.set(name, time);
  return [...out].filter(([name]) => NAME.test(name) && !built.has(name)).sort((a, b) => b[1] - a[1]);
}

export async function keep({ site, dist, time = Date.now(), get = fetch }) {
  const dir = `${dist}/_astro`, current = readdirSync(dir).filter((n) => NAME.test(n));
  let before = null;
  try { const r = await get(`${site}/${LIST}?t=${time}`); if (r.ok) before = await r.json(); } catch { /* first time, or offline */ }
  const queue = toKeep(before, current, time), kept = {};
  let bytes = 0;
  mkdirSync(dir, { recursive: true });
  await Promise.all(Array.from({ length: 12 }, async () => {
    for (let next; bytes < MAX_BYTES && (next = queue.shift());) {
      const [name, left] = next;
      try {
        const r = await get(`${site}/_astro/${name}`, { signal: AbortSignal.timeout(15000) });
        if (!r.ok || /html/.test(r.headers.get('content-type') ?? '')) continue;
        const body = Buffer.from(await r.arrayBuffer());
        writeFileSync(`${dir}/${name}`, body); kept[name] = left; bytes += body.length;
      } catch { /* one old file less */ }
    }
  }));
  writeFileSync(`${dist}/${LIST}`, JSON.stringify({ current, kept }));
  return { current: current.length, kept: Object.keys(kept).length, bytes };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1] && (process.env.RENDER || process.argv.includes('--force'))) {
  try {
    statSync('dist/_astro');
    const r = await keep({ site: 'https://lilmod.onrender.com', dist: 'dist' });
    console.log(`keep-assets: ${r.current} files in this build, ${r.kept} kept from before (${(r.bytes / 1e6).toFixed(1)} MB)`);
  } catch (e) { console.log(`keep-assets: skipped, ${e}`); }
}
