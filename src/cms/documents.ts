import { mdxErrors } from './mdx-guard';
import { resolveSimulation } from '../lib/plot/registry';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkMath from 'remark-math';
import remarkMdx from 'remark-mdx';
import remarkGfm from 'remark-gfm';
import { parse, stringify } from 'yaml';
import { z } from 'zod';
import type { Nodes } from 'mdast';
import { ideaSchema, overviewSchema, outbound, proofSchema, unitSchema } from '../data/document-schema';
import { formulaErrors, repairBody } from './body';

const parser = unified().use(remarkParse).use(remarkMath).use(remarkGfm).use(remarkMdx);
const schemas = { overview: overviewSchema, unit: unitSchema, idea: ideaSchema, proof: proofSchema };
type Kind = keyof typeof schemas;
type Source = { original: string; url: string };
const reference = z.strictObject({ original: outbound, url: outbound });
const kinds = z.enum(['overview', 'unit', 'idea', 'proof']);
type Span = { start: number; end: number; url: string };

/** MDX remains the only copy. Project links out of nested blocks into fields without ever
 * running the imports, rewriting SVG, or serializing the whole syntax tree. */
export function documentTree(body: string) {
  const tree = parser.parse(body);
  const links: Span[] = [];
  const components: string[] = [];
  const errors = mdxErrors(tree);
  const walk = (node: Nodes) => {
    if (node.type === 'link' || node.type === 'image' || node.type === 'definition') {
      const url = node.url;
      if (/^https?:\/\//i.test(url)) {
        const { start, end } = node.position!;
        const raw = body.slice(start.offset!, end.offset!);
        const at = raw.lastIndexOf(url);
        if (at >= 0) links.push({ url, start: start.offset! + at, end: start.offset! + at + url.length });
        if (!outbound.safeParse(url).success) errors.push('כתובת לא תקינה ' + url);
      } else if (/^\w[\w+.-]*:/i.test(url) && !/^mailto:/i.test(url)) errors.push('קישור לא נתמך ' + url);
    }
    if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
      if (node.name) components.push(node.name);
      if (node.name === 'Sim') {
        const props: Record<string, string> = {};
        for (const attr of node.attributes) {
          if (attr.type !== 'mdxJsxAttribute' || typeof attr.value !== 'string')
            errors.push('הגדירו ערכים מורכבים ברשומת הסימולציה ובחרו הגדרות שמורות.');
          else props[attr.name] = attr.value;
        }
        try { resolveSimulation(props); } catch (e) { errors.push(String(e)); }
      }
    }
    if (node.type === 'math' || node.type === 'inlineMath') errors.push(...formulaErrors('$$' + node.value + '$$'));
    if ('children' in node) node.children.forEach(walk);
  };
  walk(tree);
  return { tree, links, components, errors };
}

export function readDocument(raw: string) {
  const match = raw.replaceAll('\r\n', '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw Error('כותרת המסמך חסרה');
  const front = parse(match[1]) as Record<string, unknown>;
  const body = match[2];
  const documentType: Kind = 'formulas' in front ? 'proof' : 'question' in front ? 'idea' : 'level' in front ? 'unit' : 'overview';
  const urls = body.includes('http') ? [...new Set(documentTree(body).links.map(l => l.url))] : [];
  return { ...front, documentType, ...(documentType === 'overview' ? { overviewBody: body } : { body }),
    ...(urls.length && { inlineLinks: urls.map(url => ({ original: url, url })) }) };
}

/** Apply only changed link fields. A simultaneous rich-text edit must never silently win. */
function updateLinks(body: string, refs: Source[], spans: Span[]) {
  for (const { original, url } of refs) {
    if (original !== url && !spans.some(l => l.url === original || l.url === url)) {
      throw Error('הקישור השתנה גם בגוף הטקסט. בדקו את הכתובת לפני השמירה.');
    }
  }
  const changed = new Map(refs.filter(r => r.original !== r.url).map(r => [r.original, r.url]));
  for (const { start, end, url } of spans.slice().reverse()) {
    const to = changed.get(url);
    if (to) body = body.slice(0, start) + to.replaceAll('(', '%28').replaceAll(')', '%29') + body.slice(end);
  }
  return body;
}

export function prepareDocument(data: Record<string, unknown>) {
  const { body, overviewBody, documentType, inlineLinks, ...front } = data;
  const kind = kinds.parse(documentType);
  const parsed = schemas[kind].parse(front);
  const text = repairBody(z.string().min(1).parse(kind === 'overview' ? overviewBody : body));
  const { links, errors } = documentTree(text);
  if (errors.length) throw Error(errors.join('\n'));
  const updated = updateLinks(text, reference.array().parse(inlineLinks ?? []), links);
  if (updated !== text) {
    const checked = documentTree(updated);
    if (checked.errors.length) throw Error(checked.errors.join('\n'));
  }
  return { front: parsed, body: updated };
}

export function writeDocument(data: Record<string, unknown>) {
  const { front, body } = prepareDocument(data);
  return '---\n' + stringify(front, { lineWidth: 0 }) + '---\n' + body;
}

export function documentErrors(data: Record<string, unknown>, slug: string, collection: string) {
  try {
    const { documentType } = data;
    const expected = collection === 'ideas' ? 'idea' : collection === 'proofs' ? 'proof'
      : slug ? (slug.includes('/') ? 'unit' : 'overview') : undefined;
    if (expected && documentType !== expected) return ['סוג המסמך חייב להתאים לתיקייה שלו'];
    prepareDocument(data);
    return [];
  } catch (e) {
    return [e instanceof Error ? e.message : String(e)];
  }
}
