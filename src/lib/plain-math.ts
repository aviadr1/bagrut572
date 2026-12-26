/** "$...$" text for places that cannot show KaTeX: <title>, meta description, breadcrumbs. Formulas become readable Unicode, isolated left to right. */
const SYMBOLS: Record<string, string> = {
  cdot: '·', times: '×', pm: '±', ne: '≠', neq: '≠', le: '≤', leq: '≤', ge: '≥', geq: '≥', lt: '<', gt: '>', approx: '≈', to: '→', infty: '∞', angle: '∠', circ: '°', perp: '⊥', parallel: '∥',
  alpha: 'α', beta: 'β', gamma: 'γ', theta: 'θ', varphi: 'φ', phi: 'φ', omega: 'ω', rho: 'ρ', Delta: 'Δ', pi: 'π', lambda: 'λ', int: '∫', cdots: '…', ldots: '…', dots: '…', quad: ' ', qquad: ' ',
  sin: 'sin', cos: 'cos', tan: 'tan', ln: 'ln', log: 'log', arg: 'arg', lim: 'lim', max: 'max', min: 'min',
};
const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺', n: 'ⁿ', '(': '⁽', ')': '⁾', x: 'ˣ', k: 'ᵏ', '°': '°', "'": '′' };
const SUB: Record<string, string> = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉', '-': '₋', '+': '₊', n: 'ₙ', k: 'ₖ', x: 'ₓ' };
const wrap = (s: string) => (/^(?:[\w.\u0304\u0332°′]|[²³¹⁰-ⁿ₀-ₜ])+$/u.test(s) ? s : `(${s})`);
const script = (s: string, map: Record<string, string>, mark: string) => ([...s].every((c) => map[c]) ? [...s].map((c) => map[c]).join('') : s.length === 1 ? `${mark}${s}` : `${mark}(${s})`);

/** One formula, without its dollar signs. Throws on a command it does not know. */
export function plainFormula(tex: string): string {
  let i = 0;
  const arg = (): string => {
    while (tex[i] === ' ') i++;
    if (tex[i] === '{') { i++; const s = run('}'); i++; return s; }
    if (tex[i] === '\\') return command();
    return tex[i++] ?? '';
  };
  const command = (): string => {
    i++;
    const name = /^[a-zA-Z]+/.exec(tex.slice(i))?.[0] ?? tex[i] ?? '';
    i += name.length;
    if (/^[td]?frac$/.test(name)) { const a = arg(); return `${wrap(a)}/${wrap(arg())}`; }
    if (name === 'sqrt') {
      let n = '';
      if (tex[i] === '[') { const end = tex.indexOf(']', i); n = script(tex.slice(i + 1, end), SUP, ''); i = end + 1; }
      return `${n}√${wrap(arg())}`;
    }
    if (/^(overline|bar)$/.test(name)) return arg().replace(/[a-zA-Z]/g, '$&\u0304');
    if (/^(underline|vec)$/.test(name)) return arg().replace(/[a-zA-Z]/g, '$&\u0332');
    if (/^(text|mathrm|operatorname)$/.test(name)) return arg();
    if (/^(left|right|big|Big|displaystyle|!)$/.test(name)) return '';
    if (/^[,;: ]$/.test(name)) return ' ';
    if (SYMBOLS[name] === undefined && /[a-zA-Z]/.test(name)) throw new Error(`plain-math: no plain form for \\${name}`);
    return SYMBOLS[name] ?? name;
  };
  const run = (stop?: string): string => {
    let out = '';
    while (i < tex.length && tex[i] !== stop) {
      if (tex[i] === '\\') out += command();
      else if (tex[i] === '^') { i++; out += script(arg(), SUP, '^'); }
      else if (tex[i] === '_') { i++; out += script(arg(), SUB, '_'); }
      else if (tex[i] === '{') out += arg();
      else out += tex[i++];
    }
    return out;
  };
  return run().replace(/ {2,}/g, ' ').replace(/-/g, '−').trim();
}
/** An editor may use a command that is not listed above: that must not stop a build, so the name of the command stays. */
const lenient = (f: string) => { try { return plainFormula(f); } catch { return f.replace(/[\\{}]/g, ''); } };
export const plainMath = (text: string): string => text.replace(/\$([^$]+)\$/g, (_, f) => `\u2066${lenient(f)}\u2069`).replace(/\*\*(.+?)\*\*/g, '$1');
