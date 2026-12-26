import katex from 'katex';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function renderMath(text: string): string {
  return text.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).map((p) => {
    if (p.startsWith('$$')) return katex.renderToString(p.slice(2, -2), { displayMode: true, throwOnError: false, strict: false });
    if (p.startsWith('$')) return katex.renderToString(p.slice(1, -1), { throwOnError: false, strict: false });
    return esc(p).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>');
  }).join('');
}
export default function MathText({ text, className }: { text: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: renderMath(text) }} />;
}
