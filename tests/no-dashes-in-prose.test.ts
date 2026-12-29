import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { decodeGuide } from '../src/data/interactive/decode';
import { guideSchema } from '../src/data/interactive/schema';
import recogniseRaw from '../src/data/guides/complex-sequences/04-exam-strategy/01-recognise.json';
import fullQuestionsRaw from '../src/data/guides/complex-sequences/04-exam-strategy/05-full-questions.json';

function walk(dir: string, exts: string[]): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, exts));
    else if (exts.some((ext) => entry.name.endsWith(ext))) out.push(full.replaceAll('\\', '/'));
  }
  return out;
}

/** Strip math ($...$, $$...$$), inline code (`...`), fenced code, and URLs before checking prose for dashes. */
function stripNonProse(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/(?<!\\)\$(?!\$)(?:\\.|[^$\\])+\$/g, ' ')
    .replace(/`[^`]+`/g, ' ')
    .replace(/https?:\/\/[^\s"'<>)]+/g, ' ');
}

function findDashViolations(text: string): string[] {
  const prose = stripNonProse(text);
  const hits: string[] = [];
  const forbidden = prose.match(/[־–—]/g);
  if (forbidden) hits.push(`forbidden dash chars: ${[...new Set(forbidden)].join(' ')}`);
  const hebHyphen = prose.match(/[\u05D0-\u05EA]-[\u05D0-\u05EA\d(]|[\d]-[\u05D0-\u05EA]/g);
  if (hebHyphen) hits.push(`Hebrew hyphen: ${hebHyphen.slice(0, 5).join(', ')}`);
  return hits;
}

function collectJsonStrings(val: unknown, out: string[] = []): string[] {
  if (typeof val === 'string') {
    if (!/^(https?:\/\/|\/|#|mailto:)/.test(val) && !/^[a-z0-9_./:-]+$/i.test(val)) {
      out.push(val);
    }
  } else if (Array.isArray(val)) {
    for (const item of val) collectJsonStrings(item, out);
  } else if (val && typeof val === 'object') {
    for (const v of Object.values(val)) collectJsonStrings(v, out);
  }
  return out;
}

describe('zero dashes in prose (docs/explaining.md)', () => {
  const mdxFiles = walk('src/content', ['.mdx', '.md']);
  const jsonFiles = walk('src/data', ['.json']);

  it('forbids maqaf, en-dash, em-dash, and Hebrew hyphens across all content documents', () => {
    const failures: string[] = [];
    for (const file of mdxFiles) {
      const raw = readFileSync(file, 'utf8');
      const violations = findDashViolations(raw);
      if (violations.length) failures.push(`${file}: ${violations.join('; ')}`);
    }
    expect(failures).toEqual([]);
  });

  it('forbids maqaf, en-dash, em-dash, and Hebrew hyphens across all CMS JSON prose', () => {
    const failures: string[] = [];
    for (const file of jsonFiles) {
      const parsed = JSON.parse(readFileSync(file, 'utf8'));
      const strings = collectJsonStrings(parsed);
      for (const s of strings) {
        const violations = findDashViolations(s);
        if (violations.length) {
          failures.push(`${file}: ${violations.join('; ')} in "${s.slice(0, 60)}"`);
          break;
        }
      }
    }
    expect(failures).toEqual([]);
  });
});

describe('complex rotation labs accept all roots and name their symbols', () => {
  it('01-recognise accepts both 90° and 270° and uses problem-statement style', () => {
    const parsed = guideSchema.parse(recogniseRaw);
    const lab = decodeGuide(parsed).lab!;
    expect(parsed.lab!.text).toContain('a_1');
    expect(parsed.lab!.text).toContain('a_3');
    expect(parsed.lab!.text).toContain('\\arg q');
    expect(lab.goal({ t: 90 })).toBe(true);
    expect(lab.goal({ t: 270 })).toBe(true);
    expect(lab.goal({ t: 45 })).toBe(false);
  });

  it('05-full-questions accepts all three roots (60°, 180°, 300°)', () => {
    const parsed = guideSchema.parse(fullQuestionsRaw);
    const lab = decodeGuide(parsed).lab!;
    expect(parsed.lab!.text).toContain('a_1');
    expect(parsed.lab!.text).toContain('a_4');
    expect(parsed.lab!.text).toContain('\\arg q');
    expect(lab.goal({ t: 60 })).toBe(true);
    expect(lab.goal({ t: 180 })).toBe(true);
    expect(lab.goal({ t: 300 })).toBe(true);
    expect(lab.goal({ t: 90 })).toBe(false);
  });
});
