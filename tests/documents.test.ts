import { readVideos } from '../src/data/validate';
import { globSync, readFileSync } from 'node:fs';
import { it, expect } from 'vitest';
import { parse } from 'yaml';
import { documentTree, readDocument, writeDocument } from '../src/cms/documents';
import { videosForPage, videoUrl } from '../src/lib/video-order';
import { VIDEOS } from '../src/data/videos';
import { outbound } from '../src/data/document-schema';
import siteLinks from '../src/data/site-links.json';

it('round-trips metadata, links, math, imports, all JSX settings and block order through the author format', () => {
  const failures: string[] = [];
  for (const path of globSync('src/content/**/*.mdx')) {
    const raw = readFileSync(path, 'utf8').replaceAll('\r\n', '\n');
    try {
      const doc = readDocument(raw);
      const saved = writeDocument(doc);
      const [, before, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
      const [, after, result] = saved.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
      const metadata = parse(before);
      if (doc.documentType === 'proof') metadata.sources ??= [];
      if (doc.documentType === 'overview') metadata.goals ??= [];
      expect(parse(after)).toEqual(metadata);
      expect(result).toBe(body);
      if (path.replaceAll('\\','/').startsWith('src/content/lessons/'))
        expect(doc.documentType).toBe(path.replaceAll('\\','/').split('/').length === 6 ? 'unit' : 'overview');
    } catch (e) { failures.push(path + ': ' + String(e).slice(0, 300)); }
  }
  expect(failures).toEqual([]);
}, 60000);

it('edits an inline source through its URL field and leaves other occurrences and code intact', () => {
  const raw = readFileSync('src/content/lessons/g10-lines/01-points.mdx', 'utf8');
  const doc = readDocument(raw);
  const link = doc.inlineLinks![0]!;
  link.url = 'https://example.org/new?a=1&b=2#p';
  const updated = writeDocument(doc);
  expect(readDocument(updated).inlineLinks![0].url).toBe(link.url);
  expect(documentTree('[x](javascript:foo)').errors.length).toBeGreaterThan(0);
  link.url = 'javascript:foo';
  expect(() => writeDocument(doc)).toThrow();
});

it('keeps explicit overview assignments when only another lesson embeds the video', () => {
  expect(videosForPage(VIDEOS, 'complex-sequences/04-exam-strategy', false).map(v => v.youtubeId)).toContain('VScLiINn4Jw');
  expect(videosForPage(VIDEOS, 'complex-sequences/01-spirals', false).map(v => v.youtubeId)).not.toContain('VScLiINn4Jw');
  expect(videoUrl({youtubeId:'1eNu-7_DPBQ',start:573})).toBe('https://www.youtube.com/watch?v=1eNu-7_DPBQ&t=573s');
  expect(new Set(VIDEOS.map(v => v.youtubeId)).size).toBe(VIDEOS.length);
  for (const url of Object.values(siteLinks)) expect(outbound.safeParse(url).success).toBe(true);
});
it('preserves playlists, external URLs, and timestamped YouTube destinations', () => {
  const { youtubeId, start, ...base } = VIDEOS[0];
  const url = 'https://youtu.be/Yed_ECGfULw?list=PLPfVf_fJoMbw&t=1m12s';
  const [v] = readVideos([{ ...base, url }]);
  expect(videoUrl(v)).toBe(url);
  expect(v).toMatchObject({ youtubeId: 'Yed_ECGfULw', start: 72 });
  expect(() => readVideos([{ ...base, url: 'https://youtube.com.example.org/watch?v=Yed_ECGfULw' }])).toThrow();
  expect(() => readVideos([{ ...base, url, start: 10 }])).toThrow();
  expect(() => readVideos([{ ...base, url }, { ...base, url: 'https://www.youtube.com/watch?v=Yed_ECGfULw' }])).toThrow();
});
