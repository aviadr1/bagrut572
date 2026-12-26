import katex from 'katex';
import { BEFORE, AFTER } from '../lib/math-glue.mjs';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function renderMath(text: string): string {
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);
  // Odd entries are formulas. Move an attached prefix ("ב־") and punctuation into the formula's own span.
  const glue = parts.map((p, i) => {
    if (i % 2 === 0 || p.startsWith('$$')) return ['', ''];
    const before = parts[i - 1].match(BEFORE)?.[0] ?? '';
    const after = parts[i + 1].match(AFTER)?.[0] ?? '';
    parts[i - 1] = parts[i - 1].slice(0, parts[i - 1].length - before.length);
    parts[i + 1] = parts[i + 1].slice(after.length);
    return [before, after];
  });
  return parts.map((p, i) => {
    if (p.startsWith('$$')) return katex.renderToString(p.slice(2, -2), { displayMode: true, throwOnError: false, strict: false, minRuleThickness: 0.06 });
    if (p.startsWith('$')) {
      const html = katex.renderToString(p.slice(1, -1), { throwOnError: false, strict: false, minRuleThickness: 0.06 });
      const [before, after] = glue[i];
      const cls = ['math-glue', before.endsWith('־') && 'has-maqaf', after && 'has-after'].filter(Boolean).join(' ');
      return before || after ? `<span class="${cls}">${esc(before)}${html}${esc(after)}</span>` : html;
    }
    return esc(p).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>');
  }).join('');
}
export default function MathText({ text, className }: { text: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: renderMath(text) }} />;
}
