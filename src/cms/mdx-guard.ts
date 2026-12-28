/** Check the parsed document without evaluating imports or expressions. Only reviewed math
 * and rendering behavior has a grant. Ordinary data and teaching prose remain editable. */
import type { Nodes, Root } from 'mdast';
import type { Expression, Program, SpreadElement } from 'estree-jsx';
import type {} from 'remark-mdx';
import { sha256 } from '@noble/hashes/sha2.js';
import { bytesToHex } from '@noble/hashes/utils.js';
import { imports, permissions } from './mdx-permissions.ts';

const globals = new Set(['Fig', 'TermRow', 'Solid', 'FnPlot', 'Try', 'Callout', 'Example', 'ExamTip', 'Mistake', 'Reveal']);
const elements = new Set(['div', 'ol', 'br', 'svg', 'g', 'rect', 'path', 'text', 'style']);
const reserved = new Set(['__proto__', 'prototype', 'constructor', 'Math', 'Array', 'Object', 'String', 'Number', 'Infinity', 'NaN', 'undefined', 'components', 'frontmatter']);
const dataHelpers = new Set(['line', 'rects', 'bars', 'histogram', 'lines', 'pie', 'dots', 'asDrawing', 'tree', 'dice', 'venn', 'apart']);
const here = (node: Nodes) => 'שורה ' + (node.position?.start.line ?? '?') + ' · ';
const compact = (s: string) => s.replace(/[\s\u0000-\u001f\u007f-\u009f]+/g, '');
const unsafe = (s: string) => /^(javascript|vbscript|data|file|blob):/i.test(compact(s)) || /<\s*\/?\s*script\b/i.test(s);
const unsafeKey = (name: string) => /^(?:__proto__|prototype|constructor|dangerouslysetinnerhtml|innerhtml|outerhtml|srcdoc|set:html)$/i.test(name);

type Binding = { source: string; specifier: string };
export interface MdxReview {
  errors: string[];
  bindings: Binding[];
  exceptions: { scope: string; hash: string; reason: string }[];
}

/** Classify by use, never by a component-only permission. Any changed executable AST still
 * needs its own review. The generator includes the reason and origin beside each grant. */
export function reasonFor(scope: string): string | undefined {
  if (scope === 'flow' || scope === 'export.paper') return 'Resolve matching exams, first steps and links from the exam map';
  if (scope === 'style') return 'Keep the exam pattern list layout paired with its existing markup';
  if (scope.startsWith('export.')) {
    if (/^export\.(step|goal|left|meat)\b/.test(scope)) return 'Compute model rates or values used by the annotated function graph';
    return 'Construct reusable points, paths or parametric scene geometry from shared coordinates';
  }
  if (/^Drawing\.spread/.test(scope)) return 'Project a probability tree, dice grid or set diagram through asDrawing';
  if (/^Figure\.figure/.test(scope)) return 'Convert algebra or statistics data into a labelled chart with a registered helper';
  if (/^(Fig|FnPlot|Plot|Drawing)\.(curves|shade)\b/.test(scope)) return 'Sample a mathematical function or shade the region bounded by curves';
  if (/^(Fig|FnPlot|Plot|Drawing)\./.test(scope)) return 'Compute matching positions for diagram marks, axes and labels';
  if (/^(Terms|TermRow)\./.test(scope)) return 'Derive the ratio, arrows or colors from the sequence pattern';
  if (scope.startsWith('Solid.')) return 'Reuse the same three-dimensional vertices and face topology in several views';
}

// Source locations and quote style are incidental. Keep the operator, constants, binding sources,
// receiver and exact expression context. Never authorize a prefix, component or file wholesale.
function fingerprint(value: unknown, sources: Map<string, string>): string {
  const code = JSON.stringify(value, (k, v) => {
    if (['loc', 'range', 'start', 'end', 'comments', 'tokens'].includes(k)) return undefined;
    if (v?.type === 'Identifier') return { type: v.type, name: v.name, source: sources.get(v.name) };
    if (v?.type === 'Literal') return { type: v.type, value: v.value, regex: v.regex, bigint: v.bigint };
    return v;
  });
  return bytesToHex(sha256(new TextEncoder().encode(code)));
}

export function inspectMdx(tree: Root): MdxReview {
  const result: MdxReview = { errors: [], bindings: [], exceptions: [] };
  const sources = new Map<string, string>();
  const components = new Set(globals);
  const data = new Set<string>();
  const fail = (node: Nodes, text: string) => { result.errors.push(here(node) + text); };
  const register = (node: Nodes, name: string, from: string) => {
    if (sources.has(name) || reserved.has(name)) fail(node, 'שם שמור או כפול ' + name);
    sources.set(name, from);
  };
  const review = (node: Nodes, scope: string, value: unknown) => {
    const reason = reasonFor(scope);
    if (!reason) return fail(node, 'ביטוי לא מורשה ' + scope);
    const receiver = sources.get(scope.split('.')[0]);
    result.exceptions.push({ scope, hash: fingerprint({ receiver, value }, sources), reason });
  };

  function check(node: Nodes, e: Expression | SpreadElement, scope: string): void {
    switch (e.type) {
      case 'Literal':
        if (typeof e.value === 'string' && !unsafe(e.value)) return;
        if (typeof e.value === 'boolean' || e.value === null || (typeof e.value === 'number' && Number.isFinite(e.value))) return;
        return fail(node, 'ערך לא בטוח ' + scope);
      case 'TemplateLiteral':
        if (!e.expressions.length) {
          if (unsafe(e.quasis[0].value.cooked ?? e.quasis[0].value.raw)) fail(node, 'ערך לא בטוח ' + scope);
          return;
        }
        break;
      case 'UnaryExpression':
        if (e.operator === '-' && e.argument.type === 'Literal' && typeof e.argument.value === 'number' && Number.isFinite(e.argument.value)) return;
        break;
      case 'Identifier':
        if (data.has(e.name)) return;
        break;
      case 'ArrayExpression':
        for (const item of e.elements) if (item) check(node, item, scope + '[]');
        return;
      case 'ObjectExpression':
        for (const p of e.properties) {
          if (p.type === 'SpreadElement') {
            if (scope === 'Drawing.spread' && p.argument.type === 'CallExpression' &&
                p.argument.callee.type === 'Identifier' && p.argument.callee.name === 'asDrawing') {
              check(node, p.argument, scope);
            } else review(node, scope + '.spread', p);
            continue;
          }
          const key = p.key.type === 'Identifier' ? p.key.name : p.key.type === 'Literal' ? String(p.key.value) : '';
          if (!key || unsafeKey(key) || (/^on[a-z]/i.test(key) && key !== 'only') ||
              p.computed || p.method || p.kind !== 'init' || p.value.type === 'AssignmentPattern' ||
              p.value.type === 'ObjectPattern' || p.value.type === 'ArrayPattern' || p.value.type === 'RestElement') {
            fail(node, 'שדה אסור ' + key);
          } else check(node, p.value, scope + '.' + key);
        }
        return;
      case 'CallExpression':
        if (e.callee.type === 'Identifier' && dataHelpers.has(e.callee.name) &&
            sources.get(e.callee.name)?.includes('/data/topics/') && !e.optional) {
          // These chart helpers consume literal authored labels and arrays. Review the callee and
          // each nonliteral argument separately, so changing a caption never authorizes a new call.
          const callee = e.callee;
          review(node, scope, callee);
          e.arguments.forEach((arg, i) => check(node, arg, scope + '.' + callee.name + '[' + i + ']'));
          return;
        }
        break;
    }
    review(node, scope, e);
  }

  function expression(node: Nodes, program: Program | undefined | null, scope: string) {
    const statement = program?.body[0];
    if (!program || program.body.length !== 1 || statement?.type !== 'ExpressionStatement') return fail(node, 'ביטוי MDX לא תקין');
    check(node, statement.expression, scope);
  }

  function walk(node: Nodes) {
    if (node.type === 'mdxjsEsm') {
      const program = node.data?.estree;
      if (!program?.body.length) return fail(node, 'הצהרת MDX חסרה');
      for (const statement of program.body) {
        if (statement.type === 'ImportDeclaration') {
          const source = statement.source.value;
          if (typeof source !== 'string' || !statement.specifiers.length || statement.attributes?.length) {
            fail(node, 'ייבוא לא תקין');
            continue;
          }
          for (const spec of statement.specifiers) {
            const name = spec.local.name;
            const main = spec.type === 'ImportDefaultSpecifier';
            if (!main && !(spec.type === 'ImportSpecifier' && spec.imported.type === 'Identifier' && spec.imported.name === name)) {
              fail(node, 'שם ייבוא לא מורשה ' + name);
              continue;
            }
            register(node, name, source.replace(/^(?:\.\.\/)+(?=(?:components|data)\/)/, '~/'));
            if (main) components.add(name);
            result.bindings.push({ source, specifier: (main ? 'default:' : 'named:') + name });
          }
          continue;
        }
        const declaration = statement.type === 'ExportNamedDeclaration' && statement.declaration;
        if (!declaration || declaration.type !== 'VariableDeclaration' || declaration.kind !== 'const') {
          fail(node, 'אפשר להגדיר רק נתונים קבועים');
          continue;
        }
        for (const d of declaration.declarations) {
          if (d.id.type !== 'Identifier' || !d.init) {
            fail(node, 'נדרש שם וערך קבוע');
            continue;
          }
          const name = d.id.name;
          register(node, name, 'local');
          const before = result.exceptions.length;
          check(node, d.init, 'export.' + name);
          if (before === result.exceptions.length) data.add(name);
        }
      }
    }
    if (node.type === 'html') fail(node, 'קוד HTML גולמי אינו מורשה');
    if (node.type === 'link' || node.type === 'image' || node.type === 'definition') {
      const url = compact(node.url);
      if (unsafe(url) || (/^[a-z][a-z0-9+.-]*:/i.test(url) && !/^(?:https?:\/\/|mailto:)/i.test(url))) {
        fail(node, 'קישור לא מורשה');
      }
    }
    if (node.type === 'mdxFlowExpression' || node.type === 'mdxTextExpression') {
      expression(node, node.data?.estree, node.type === 'mdxFlowExpression' ? 'flow' : 'text');
    }
    if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
      const tag = node.name;
      if (tag && !elements.has(tag) && !components.has(tag)) fail(node, 'רכיב לא מורשה ' + tag);
      if (tag === 'style') {
        const child = node.children[0];
        if (node.attributes.length || node.children.length !== 1 || (child?.type !== 'mdxTextExpression' && child?.type !== 'mdxFlowExpression')) fail(node, 'עיצוב לא מורשה');
        else review(node, 'style', child.data?.estree);
        return;
      }
      for (const a of node.attributes) {
        if (a.type === 'mdxJsxExpressionAttribute') {
          if (tag !== 'Drawing') fail(node, 'יש לפרט את שדות הרכיב');
          else expression(node, a.data?.estree, 'Drawing.spread');
          continue;
        }
        const { name, value } = a;
        if (unsafeKey(name) || /^on/i.test(name) || (name.includes(':') && name !== 'client:visible') ||
            /^(?:href|src|srcset|action|formaction|poster|data|is)$/i.test(name)) {
          fail(node, 'מאפיין לא מורשה ' + name);
        } else if (name.toLowerCase() === 'style') {
          if (!tag || !elements.has(tag) || typeof value !== 'string' ||
              /[^\w\s:;#.%(),\-]|(?!\b(?:var|calc)\b)\b[\w-]+\s*\(/i.test(value)) fail(node, 'עיצוב לא מורשה');
        } else if (typeof value === 'string') {
          if (unsafe(value)) fail(node, 'ערך לא בטוח ' + name);
        } else if (value) expression(node, value.data?.estree, tag + '.' + name);
      }
    }
    if ('children' in node) node.children.forEach(walk);
  }
  walk(tree);
  return result;
}

export function mdxErrors(tree: Root): string[] {
  const { errors, bindings, exceptions } = inspectMdx(tree);
  for (const { source, specifier } of bindings) {
    if (!Object.hasOwn(imports, source) || !imports[source].includes(specifier)) errors.push('ייבוא לא מורשה ' + source + ' ' + specifier);
  }
  for (const { scope, hash } of exceptions) {
    if (!Object.hasOwn(permissions, scope) || !permissions[scope].includes(hash)) errors.push('נדרש אישור לשינוי הקוד ' + scope);
  }
  return errors;
}
