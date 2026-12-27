import { createElement, type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SIMS } from '../src/lib/plot/registry';
import { splitBold } from '../src/lib/plot/ui';
const mods = import.meta.glob(['../src/components/sims/*.tsx', '../src/components/sims/*/[A-Z]*.tsx'], { eager: true }) as Record<string, { default: ComponentType<Record<string, unknown>> }>;
const find = (n: string) => mods[Object.keys(mods).find((k) => k.endsWith(`/${n}.tsx`))!]!.default;
const html = (n: string, props = {}) => renderToString(createElement(find(n), props)).replaceAll("\\nobreak ", ""); // breaks are layout, not content
const clean = (h: string) => { for (const bad of ['NaN', 'undefined', 'Infinity', 'katex-error']) expect(h).not.toContain(bad); expect(h.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '')).not.toMatch(/\*\*|\$/); };
describe('every simulation', () => {
  it('is in the gallery registry', () => expect(SIMS.map((s) => s.name).sort()).toEqual(Object.keys(mods).map((k) => k.split('/').pop()!.replace('.tsx', '')).sort()));
  it('has a name of its own: the gallery and its links find a simulation by name', () => expect(SIMS.map((s) => s.name).filter((n, i, all) => all.indexOf(n) !== i)).toEqual([]));
  for (const { name } of SIMS) {
    it(`${name} renders on the server without props`, () => { const h = html(name); clean(h); expect(h).toContain('type="'); });
    it(`${name} can be narrowed to a picture and one challenge`, () => {
      const h = html(name, { controls: [], move: [], lines: [], challenge: 'אתגר $x^2$', answer: 'כן', ask: 'שאלה' }); clean(h);
      expect(h).not.toContain('type="range"'); expect(h).not.toContain('type="checkbox"'); expect(h).not.toContain('data-handle'); expect(h).not.toContain('sim-readout'); expect(h).toContain('אתגר'); expect(h).toContain('שאלה'); expect(h).toContain('הראו תשובה');
    });
  }
  it('keeps only the named controls, points and lines', () => {
    const h = html('GeometricSpiral', { initialQ: { r: 1, deg: 72 }, controls: ['n'], move: [], lines: [4], tasks: [2] });
    expect(h.match(/type="range"/g)).toHaveLength(1); expect(h).not.toContain('data-handle'); expect(h.match(/sim-line/g)).toHaveLength(1); expect(h).toContain('מצולע'); expect(html('GaussPlane', { move: ['z'] })).toContain('data-handle="z"');
  });
  for (const [n, vals] of Object.entries({ LociExplorer: ['circle', 'bisector', 'apollonius', 'ellipse', 'hyperbola', 'parabola', 're', 'im', 'zzbar', 'resq', 'imagratio', 'ray'], ConicExplorer: ['circle', 'parabola', 'ellipse', 'hyperbola'], LocusBuilder: ['mid', 'direct', 'fold', 'press'], SolidAngles: ['pyramid', 'box', 'prism'], TransformLab: ['exp', 'ln', 'xe'], DerivativeLink: ['xe', 'gauss', 'lnx', 'x2e', 'xln'], AreaIntegral: ['inv', 'exp', 'exp2', 'odd'] }))
    it(`${n}: every value of initial renders`, () => { for (const initial of vals) clean(html(n, { initial, showShape: true, showSolution: true, initialMode: 'quiz' })); });
  // Early units must not show symbols that are taught later. The LaTeX source is in the KaTeX annotation.
  const early: [string, string, string[]][] = [
    ['GeometricBars', 'ratio', ['S_', 'a_n', 'n-1', 'אינסופי', 'סכומים']], ['GeometricBars', 'sum', ['אינסופי', '1-q', 'האי־זוגיים']], ['InfiniteSquares', 'limit', ['\\dfrac', '1-q}']], ['GaussPlane', 'algebraic', ['|z|', 'cis', 'theta', 'θ', 'sqrt', 'ארגומנט', 'מודול']],
    ['GeometricSpiral', 'spiral', ['ממשיים', 'sim ', 'מצולע', 'triangle']], ['VectorAdd3D', 'add', ['tfrac', 'אמצע', '1:3']], ['DotProduct', 'angle', ['היטל', 'x_1', '(4,2)', 'dfrac']], ['ExpLogGraph', 'exp', ['לוגריתם באותו', '\\log']], ['GrowthDecay', 'model', ['\\ln', 'e^{kt}', '{T}', 'חצי']], ['GrowthDecay', 'halflife', ['e^{kt}']],
  ];
  for (const [n, show, later] of early) it(`${n} show=${show} has nothing that is taught later`, () => { const h = html(n, { show }).replace(/data-sim="[^"]*"/g, '').replace(/&#x27;/g, "'").replace(/<svg[\s\S]*?<\/svg>/g, (v) => v.replace(/<[^>]+>/g, ' ')); clean(html(n, { show })); for (const w of later) expect(h, w).not.toContain(w); });
  it('AreaIntegral writes a sum in brackets and names ln 3', () => { const h = html('AreaIntegral', { initial: 'exp2', initialA: 0, initialB: Math.log(3) }); expect(h).toContain('(e^x-2)\\,dx'); expect(h).toContain('{\\ln3}'); });
  it('bold text around math', () => expect(splitBold('**אותו $T$**, וכן')).toBe('**אותו** $T$, וכן'));
});
