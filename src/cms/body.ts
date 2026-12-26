import katex from 'katex';
import { BLOCKS } from './components';

// Attributes: a ">" inside quotes or braces does not end the tag. An attribute this cannot read means no match, so the line stays as it is.
const ATTRS = String.raw`(?:"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\}|[^<>"'{}])*`;
const TAG = `</?(?:${[...Object.keys(BLOCKS), 'Sim'].join('|')})(?=[\\s>/])${ATTRS}>`;
const TAGS = new RegExp(TAG, 'g');
const AFTER_TAG = new RegExp(`^(\\s*${TAG})[ \\t]+(\\S.*)$`);
const BEFORE_TAG = new RegExp(`^(\\s*(?!<)\\S.*?)[ \\t]+(${TAG})$`);

/** Splits "tag text" or "text tag". Formulas and inline code are blanked first; a line with two tags is a block on one line, which is valid. */
function splitAtTag(line: string): [string, string] | null {
  const masked = line.replace(/\$[^$]*\$|`[^`]*`/g, (m) => 'x'.repeat(m.length));
  if (masked.match(TAGS)?.length !== 1) return null;
  const m = masked.match(AFTER_TAG) ?? masked.match(BEFORE_TAG);
  return m && [line.slice(0, m[1]!.length), line.slice(line.length - m[2]!.length)];
}

/**
 * Text typed right before or after a display formula or a block tag ends up on the same line ("$$ text", "</Callout> text"),
 * and MDX then refuses the whole file. Put it in a paragraph of its own. Anything else stays exactly as it was.
 */
export function repairBody(body: string): string {
  const out: string[] = [];
  let math = false, fence = false;
  for (const line of body.split('\n')) {
    if (!math && /^\s*(```|~~~)/.test(line)) fence = !fence;
    const marks = line.split('$$').length - 1;
    if (fence || marks > 1) { out.push(line); continue; }
    if (marks === 1) {
      const [before, after] = line.split('$$') as [string, string];
      if (math && after.trim()) out.push(`${before}$$`, '', after.trim());
      else if (!math && before.trim() && !after.trim() && !/^\s*([-*>|]|\d+\.)/.test(before)) out.push(before.trimEnd(), '', '$$');
      else out.push(line);
      math = !math;
      continue;
    }
    const split = math ? null : splitAtTag(line);
    if (split) out.push(split[0], '', split[1]); else out.push(line);
  }
  return out.join('\n');
}

/** Formulas that KaTeX rejects. The build would stop on them, so the editor refuses to save them. Code (export statements, fences) is skipped. */
export function formulaErrors(text: string): string[] {
  const errors: string[] = [];
  const prose = text.replace(/^(```|~~~)[\s\S]*?^\1/gm, '').replace(/^export [\s\S]*?(?=\n\n|$(?![\s\S]))/gm, '');
  for (const m of prose.matchAll(/(?<!\\)\$\$([\s\S]+?)\$\$|(?<![\\$])\$([^$\n]+?)\$/g)) {
    try { katex.renderToString(m[1] ?? m[2]!, { strict: false, displayMode: m[1] !== undefined }); }
    catch (e) { errors.push(`נוסחה שגויה: ${m[0].replace(/\s+/g, ' ')} (${(e as Error).message.replace('KaTeX parse error: ', '')})`); }
  }
  return errors;
}
