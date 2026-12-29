import { fail, formulaTree, tex, type Node } from '../math-expression';

type Scope = Readonly<Record<string, number>>;
type Sample = [value: number, slope: number];
type Value = (x: number, state: Scope) => Sample;
type Angles = 'degrees' | 'radians';

/** Compile once per curve. Scope contains numbers only. Undefined values break the SVG path. */
export function compileFormula(source: string, params: readonly string[] = [], variable: string | null = 'x', angles: Angles = 'degrees') {
  if (variable && params.includes(variable)) fail('משתנה הפונקציה חייב להיות שונה משמות המחוונים.');
  const names = new Set(params);
  if (variable) names.add(variable);
  for (const id of names) {
    if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(id) || /^(pi|e|sin|cos|tan|tg|exp|log|ln|sqrt|abs|cis|log_.*)$/.test(id))
      fail('שם משתנה לא תקין או שמור: ' + id);
  }
  const tree = formulaTree(source, names);

  // Forward-mode differentiation carries df/dx beside the value. Sliders are constants.
  function compile(n: Node): Value {
    switch (n.t) {
      case 'num': return () => [n.v, 0];
      case 'symbol': return n.name === variable ? x => [x, 1] : (_, s) => [Object.hasOwn(s, n.name) ? s[n.name] : NaN, 0];
      case 'const': return () => [n.n === 'pi' ? Math.PI : Math.E, 0];
      case 'neg': case 'post': {
        if (n.t === 'post' && n.op === '°') return fail('בחרו מעלות או רדיאנים בהגדרות העקומה.');
        const a = compile(n.a), k = n.t === 'neg' ? -1 : 0.01;
        return (x, s) => {
          const [v, d] = a(x, s);
          return [v * k, d * k];
        };
      }
      case 'bin': {
        const a = compile(n.a), b = compile(n.b);
        return (x, s) => {
          const [l, dl] = a(x, s), [r, dr] = b(x, s);
          if (!Number.isFinite(l) || !Number.isFinite(r)) return [NaN, NaN];
          switch (n.op) {
            case '+': return [l + r, dl + dr];
            case '-': return [l - r, dl - dr];
            case '*': return [l * r, dl * r + l * dr];
            case '/': return r === 0 ? [NaN, NaN] : [l / r, (dl - l / r * dr) / r];
            case '^': {
              const v = l ** r;
              if (dr === 0) return [v, r === 0 ? 0 : r * l ** (r - 1) * dl];
              return [v, l > 0 ? v * (dr * Math.log(l) + r * dl / l) : NaN];
            }
          }
        };
      }
      case 'fn': {
        if (n.n === 'cis') return fail('נדרשת פונקציה ממשית.');
        const arg = compile(n.a), base = n.base && compile(n.base);
        const fn = n.n;
        return (x, s) => {
          const [a, da] = arg(x, s);
          if (!Number.isFinite(a)) return [NaN, NaN];
          switch (fn) {
            case 'abs': return [Math.abs(a), a === 0 ? NaN : Math.sign(a) * da];
            case 'sqrt': return [Math.sqrt(a), da / (2 * Math.sqrt(a))];
            case 'ln': return [Math.log(a), da / a];
            case 'log': {
              const [b, db] = base ? base(x, s) : [10, 0];
              if (!(b > 0) || b === 1 || !Number.isFinite(b)) return [NaN, NaN];
              const v = Math.log(a) / Math.log(b);
              return [v, (da / a - v * db / b) / Math.log(b)];
            }
            default: {
              const k = angles === 'degrees' ? Math.PI / 180 : 1;
              const t = a * k, dt = da * k;
              if (fn === 'sin') return [Math.sin(t), Math.cos(t) * dt];
              if (fn === 'cos') return [Math.cos(t), -Math.sin(t) * dt];
              return Math.abs(Math.cos(t)) < 1e-14 ? [NaN, NaN] : [Math.tan(t), dt / Math.cos(t) ** 2];
            }
          }
        };
      }
    }
  }
  const run = compile(tree);
  const sample = (x: number, state: Scope = {}) => {
    const [value, slope] = run(x, state);
    if (!Number.isFinite(value)) return { value: NaN, slope: NaN };
    return { value, slope: Number.isFinite(slope) ? slope : NaN };
  };
  return { source, latex: tex(tree), sample, evaluate: (x: number, state?: Scope) => sample(x, state).value };
}

/** A constraint or handle coordinate has no independent axis, only named controls. */
export function stateFormula(spec: { expression: string; angles?: Angles }, params: readonly string[]) {
  const compiled = compileFormula(spec.expression, params, null, spec.angles);
  return (state: Scope) => compiled.evaluate(0, state);
}
