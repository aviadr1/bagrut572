import { useState } from 'react';
import { Arc, C, Dot, Handle, Label, Plot, Poly, Ring, Seg } from '../../lib/plot/Plot';
import { Btn, cisText, Controls, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { useGlide, usePlay } from '../../lib/plot/hooks';
import { cEq, cis, clamp, fmt, isImag, isReal, mod, near, p, powPolar, snapPolar, toP, type Polar } from '../../lib/plot/math';

const O = p(0, 0); const S2 = Math.SQRT2;
type Named = Polar & { tex?: string; rTex?: string };
const PRESETS: [string, Named][] = [['$1+i$', { r: S2, deg: 45, tex: '1+i', rTex: '\\sqrt2' }], ['$\\frac{\\sqrt3}{2}+\\frac12i$', { r: 1, deg: 30, tex: '\\frac{\\sqrt3}{2}+\\frac12 i', rTex: '1' }], ['$-1+\\sqrt3\\,i$', { r: 2, deg: 120, tex: '-1+\\sqrt3\\,i', rTex: '2' }]];

export default function DeMoivre({ initialZ = { r: 1.1, deg: 40 }, initialN = 3, ...embed }: { initialZ?: Named; initialN?: number } & Embed) {
  const [z, setZ] = useState<Named>(initialZ); const [n, setN] = useState(initialN); const [held, setHeld] = useState<number | null>(null);
  const [t, setT] = useState(1); const { play, stop, playing } = usePlay(setT);
  const pow = Array.from({ length: n }, (_, i) => powPolar(z, i + 1)); const zn = pow[n - 1]; const at = toP(zn);
  const R = useGlide(held ?? clamp(Math.max(...pow.map((v) => v.r), 1) * 1.25, 1.6, 5000)); const shown = t * n; const total = n * z.deg; const turns = Math.floor(total / 360);
  const change = (v: Named) => { stop(); setT(1); setZ(v); };
  return (
    <Sim embed={embed} name="DeMoivre" title="משפט דה־מואבר" ask="בכל העלאה בחזקה הזווית מצטברת והמודול מוכפל. לאן יגיע $z^n$?"
      stage={
        <Plot x={[-R, R]} label="חזקות של z במישור גאוס" xName="Re" yName="Im">
          <Ring at={O} r={1} dash="4 4" />
          {pow.map((_, i) => { const part = clamp(shown - i, 0, 1); return part > 0 && z.r > 0 ? <Arc key={i} at={O} rpx={Math.min(20 + i * 5, 80)} a={i * z.deg} b={(i + part) * z.deg} stroke={i % 2 ? C.b : C.d} width={4} fill={i % 2 ? C.b : C.d} fillOpacity={0.1} /> : null; })}
          <Poly pts={[p(1, 0), ...pow.slice(0, Math.ceil(shown)).map(toP)]} stroke={C.muted} width={1.5} dash="3 4" />
          {pow.map((v, i) => (shown >= i + 1 - 1e-9 ? <g key={i}><Seg a={O} b={toP(v)} stroke={i === n - 1 ? C.c : C.a} width={i === n - 1 ? 3 : 1.5} opacity={i === n - 1 ? 1 : 0.55} />{i > 0 && <Dot at={toP(v)} r={i === n - 1 ? 7 : 4.5} fill={i === n - 1 ? C.c : C.a} />}
            {i > 0 && (i === n - 1 || (n <= 8 && v.r > R * 0.15)) && <Label at={toP(v)} text={`z^{${i + 1}}`} fill={i === n - 1 ? C.c : C.fg} dx={toP(v).x < 0 ? -11 : 11} anchor={toP(v).x < 0 ? 'end' : 'start'} dy={toP(v).y < 0 ? 19 : -8} size={i === n - 1 ? 18 : 14} />}</g> : null))}
          <Handle at={toP(z)} name="z" label="z" color={C.a} valueText={cisText(z)} onStart={() => setHeld(R)} onEnd={() => setHeld(null)} onMove={(v) => change(snapPolar(v, { rMax: 2, rMin: 0.05 }))}
            onArrow={(dx, dy) => change({ r: clamp(Math.round((z.r + dy * 0.05) * 100) / 100, 0.05, 2), deg: mod(z.deg + dx, 360) })} />
        </Plot>
      }>
      <Readout lines={[
        `$z=${z.tex ? `${z.tex} = ${z.rTex === '1' ? '' : z.rTex}\\,\\text{cis}\\,${z.deg}^\\circ` : cis(z)}$`,
        `$z^{${n}} = ${z.rTex ?? fmt(z.r)}^{${n}}\\,\\text{cis}(${n}\\cdot ${fmt(z.deg)}^\\circ) ${Math.abs(zn.r - Number(zn.r.toFixed(2))) < 1e-6 ? '=' : '\\approx'} ${zn.r < 0.005 ? zn.r.toFixed(4) : fmt(zn.r)}\\,\\text{cis}\\,${fmt(total)}^\\circ$`,
        turns > 0 ? `$${fmt(total)}^\\circ = ${turns}\\cdot360^\\circ + ${fmt(zn.deg)}^\\circ$: ${turns === 1 ? 'סיבוב שלם אחד' : `$${turns}$ סיבובים שלמים`} שאפשר להשמיט.` : 'עוד לא השלמנו סיבוב שלם.',
        `$z^{${n}} ${cEq(at, zn.r < 0.05 ? 4 : 2)}$`,
      ]} />
      <Controls>
        <Row k="play"><Btn primary onClick={() => (playing ? stop() : play(0, 1, 450 * n + 500))}>{playing ? 'עצרו' : 'בנו את $z^n$ צעד צעד'}</Btn></Row>
        <Slider k="n" label="$n$" value={n} min={1} max={12} onChange={(v) => { stop(); setT(1); setN(v); }} />
        <Slider k="r" label="$|z|$" value={z.r} min={0.05} max={2} step={0.05} onChange={(r) => change({ r, deg: z.deg })} show={fmt(z.r)} />
        <Slider k="arg" label="$\arg z$" value={z.deg} min={0} max={359} onChange={(deg) => change({ r: z.r, deg })} show={`${fmt(z.deg)}^\\circ`} />
        <Row k="presets" label="התחילו מ־">{PRESETS.map(([l, v]) => <Btn key={l} on={z.tex === v.tex} onClick={() => change(v)}>{l}</Btn>)}</Row>
      </Controls>
      <Tasks items={[
        { ask: 'בחרו $z=1+i$. מהו ה־$n$ הטבעי הקטן ביותר שעבורו $z^n$ ממשי שלילי?', ok: near(z.r, S2, 1e-3) && z.deg === 45 && n === 4, why: 'צריך $45^\\circ n=180^\\circ$, כלומר $n=4$. ואכן $(1+i)^4=(\\sqrt2)^4\\,\\text{cis}\\,180^\\circ=-4$.' },
        { ask: 'מצאו $z\\neq1$ שעבורו $z^5=1$.', ok: near(z.r, 1) && z.deg !== 0 && n === 5 && mod(5 * z.deg, 360) === 0, why: '$|z|=1$, ו־$5\\arg z$ הוא כפולה של $360^\\circ$: הזוויות הן $72^\\circ,144^\\circ,216^\\circ,288^\\circ$. ארבעה פתרונות פרט ל־$1$.' },
        { ask: 'מצאו $z$ שאינו על הצירים, כך ש־$z^3$ מדומה טהור.', ok: n === 3 && isImag(zn) && !isReal(z) && !isImag(z), why: '$3\\arg z = 90^\\circ+180^\\circ k$, ולכן $\\arg z=30^\\circ+60^\\circ k$. המודול לא משנה, רק הזווית.' },
      ]} />
    </Sim>
  );
}
