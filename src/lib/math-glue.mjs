/**
 * Browsers may break a line between text and a formula even without a space, which strands
 * the prefix ("ב־") at the end of a line, or a period at the start of one.
 * This keeps  prefix + formula + punctuation  together in <span class="math-glue">.
 */
export const BEFORE = /[^\s]*[־(\[„"]$/;
export const AFTER = /^[.,;:!?)\]"]+/;

const isMath = (n) => n?.type === 'element' && [].concat(n.properties?.className ?? []).includes('katex');

export default function rehypeMathGlue() {
  const walk = (node) => {
    if (!node.children || isMath(node)) return;
    const out = [];
    const kids = node.children;
    for (let i = 0; i < kids.length; i++) {
      const kid = kids[i];
      if (!isMath(kid)) { walk(kid); out.push(kid); continue; }
      const group = [kid];
      const prev = out.at(-1), next = kids[i + 1];
      const before = prev?.type === 'text' && prev.value.match(BEFORE)?.[0];
      const after = next?.type === 'text' && next.value.match(AFTER)?.[0];
      if (before) { prev.value = prev.value.slice(0, -before.length); group.unshift({ type: 'text', value: before }); }
      if (after) { next.value = next.value.slice(after.length); group.push({ type: 'text', value: after }); }
      out.push(group.length > 1 ? { type: 'element', tagName: 'span', properties: { className: before && before.endsWith('־') ? ['math-glue', 'has-maqaf'] : ['math-glue'] }, children: group } : kid);
    }
    node.children = out;
  };
  return walk;
}
