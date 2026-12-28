/** Verify authors can find the source of each external destination. No network calls.
 * The save contract test separately checks CMS ownership of every data file. */
import { globSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkMath from 'remark-math';
import remarkMdx from 'remark-mdx';
import remarkGfm from 'remark-gfm';
import { MOCKS } from '../../src/data/mocks.ts';
import { REAL_QUESTIONS } from '../../src/data/exam-questions.ts';
import { OTHER_QUESTIONS } from '../../src/data/exam-questions-other.ts';
import { BAGRUT_LINKS } from '../../src/lib/bagrut-links.ts';
import { VIDEOS } from '../../src/data/videos.ts';
import { videoUrl } from '../../src/lib/video-order.ts';

export function destinations() {
  const published = new Set();
  function add(value) {
    if (typeof value === 'string' && /^https?:\/\/\S+$/i.test(value)) published.add(new URL(value).href);
    else if (value && typeof value === 'object') Object.values(value).forEach(add);
  }
  for (const path of globSync('src/data/**/*.{yaml,json}')) {
    const source = readFileSync(path, 'utf8');
    if (/https?:\/\//i.test(source)) add(path.endsWith('.yaml') ? parse(source) : JSON.parse(source));
  }
  const mdx = unified().use(remarkParse).use(remarkMath).use(remarkGfm).use(remarkMdx);
  function scan(node) {
    if (['link', 'definition', 'image'].includes(node.type)) add(node.url);
    node.children?.forEach(scan);
  }
  for (const path of globSync('src/content/**/*.mdx')) {
    const source = readFileSync(path, 'utf8').replaceAll('\r\n', '\n');
    if (!/https?:\/\//i.test(source)) continue;
    const [, header, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    add(parse(header));
    scan(mdx.parse(body));
  }
  // Account for the exact fragment/second derived from the CMS question and video fields.
  for (const { paper, answers } of [...REAL_QUESTIONS, ...OTHER_QUESTIONS]) { add(paper); add(answers); }
  for (const { extraSolution } of BAGRUT_LINKS) add(extraSolution?.url);
  for (const mock of MOCKS) for (const { url, solution } of mock.questions) { add(url); add(solution); }
  VIDEOS.forEach(v => add(videoUrl(v)));
  return published;
}
