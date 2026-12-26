import { useState } from 'react';
import { Arc, Arrow, C, Dot, Handle, Label, Plot, Poly, Ring, Seg } from '../../lib/plot/Plot';
import { Btn, cisText, Controls, Pick, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { useGlide } from '../../lib/plot/hooks';
import { abs, add, cis, clamp, dist, eq, fmt, mod, near, nthRoots, p, powPolar, snap, snapPolar, toP, type P, type Polar } from '../../lib/plot/math';

const O = p(0, 0);
type View = 'search' | 'seq' | 'sum';
export default function RootsOfUnity({ initialW = { r: 1, deg: 90 }, initialN = 3, initialView = 'search', ...embed }: { initialW?: Polar; initialN?: number; initialView?: View } & Embed) {
  const [w, setW] = useState(initialW); const [n, setN] = useState(initialN); const [z, setZ] = useState<Polar>({ r: 1.16, deg: 66 }); const [found, setFound] = useState<number[]>([]); const [view, setView] = useState<View>(initialView);
  const roots = nthRoots(w, n); const pts = roots.map(toP); const zn = powPolar(z, n); const hit = roots.findIndex((r) => dist(toP(r), toP(z)) < 1e-6); const all = found.length === n; const show = view !== 'search';
  const move = (v: P) => {
    const k = pts.findIndex((r) => dist(r, v) < 0.1);
    if (k >= 0) { setZ(roots[k]); setFound((f) => (f.includes(k) ? f : [...f, k])); } else setZ(snapPolar(v, { rStep: 0.02, magnet: 0, rMin: 0.05 }));
  };
  const reset = () => setFound([]);
  const chain = pts.reduce<P[]>((s, v) => [...s, add(s[s.length - 1], v)], [O]);
  const R = useGlide(view === 'sum' ? Math.max(2.3, Math.max(...chain.map(abs)) * 1.12) : 2.3);
  const q = `\\text{cis}\\,\\frac{360^\\circ}{${n}}=\\text{cis}\\,${fmt(360 / n)}^\\circ`;
  return (
    <Sim embed={embed} name="RootsOfUnity" title="שורשים מסדר n" ask="כמה פתרונות יש ל־$z^n=w$, ואיפה הם? גררו את $z$ עד ש־$z^n$ יפגע ב־$w$."
      stage={
        <Plot x={[-R, R]} label="שורשים מסדר n של w" xName="Re" yName="Im">
          <Ring at={O} r={roots[0].r} dash="5 5" stroke={C.a} />
          {show && <Poly pts={pts} close={n > 2} stroke={C.a} width={view === 'seq' ? 2.25 : 1} fill={C.a} fillOpacity={0.06} />}
          {view === 'seq' && <>{w.deg > 0 && <Arc at={O} rpx={34} a={0} b={roots[0].deg} stroke={C.c} width={3} />}{pts.map((v, i) => <Seg key={i} a={O} b={v} stroke={C.muted} width={1} />)}
            <Arc at={O} rpx={48} a={roots[0].deg} b={roots[0].deg + 360 / n} stroke={C.b} width={3} fill={C.b} /><Arrow a={pts[0]} b={pts[1]} stroke={C.b} width={3} /></>}
          {view === 'sum' && pts.map((v, i) => <g key={i}><Arrow a={O} b={v} stroke={C.muted} width={1} /><Arrow a={chain[i]} b={chain[i + 1]} stroke={i % 2 ? C.d : C.a} width={3} /></g>)}
          {pts.map((v, i) => (show || found.includes(i) ? <g key={i}><Dot at={v} r={6} fill={C.a} />{n <= 8 && view !== 'sum' && <Label at={v} text={`z_${i}`} dx={v.x < -0.01 ? -11 : 11} anchor={v.x < -0.01 ? 'end' : 'start'} dy={v.y < 0 ? 19 : -8} fill={C.a} />}</g> : null))}
          {view === 'search' && <>
            <Seg a={O} b={toP(z)} stroke={C.b} width={1.5} /><Seg a={O} b={toP(zn)} stroke={C.c} width={1.5} dash="5 4" />
            {hit < 0 && <><Dot at={toP(zn)} r={6} fill={C.c} />{zn.r < R && <Label at={toP(zn)} text="z^n" fill={C.c} dx={10} dy={18} />}</>}
          </>}
          <Handle at={toP(w)} name="w" label="w" color={C.c} square valueText={cisText(w)} onMove={(v) => { setW(snapPolar(v, { rStep: 0.1, rMin: 0.1, degStep: 5 })); reset(); }} onArrow={(dx, dy) => { setW({ r: clamp(snap(w.r + dy * 0.1, 0.1), 0.1, 2), deg: mod(w.deg + 5 * dx, 360) }); reset(); }} />
          {view === 'search' && <Handle at={toP(z)} name="z" label="z" color={C.b} valueText={cisText(z)} ldy={hit >= 0 ? 26 : -12} onMove={move} onArrow={(dx, dy) => move(toP({ r: clamp(z.r + dy * 0.05, 0.05, 2), deg: z.deg + 3 * dx }))} />}
        </Plot>
      }>
      <Pick k="view" label="מבט:" value={view} onChange={setView} options={[['search', 'חיפוש'], ['seq', 'סדרה הנדסית'], ['sum', 'סכום השורשים']]} />
      <Readout lines={[
        `$w=${cis(w)}$, $\\;n=${n}$`,
        view === 'search' && `$z=${cis(z)}$, ולכן $z^{${n}}\\approx ${cis(zn)}$${zn.r > 2.6 ? ' (מחוץ לתמונה)' : ''}`,
        view === 'search' && (hit >= 0 ? `**פגיעה: $z^{${n}}=w$.** מצאתם ${found.length} מתוך ${n}.` : `נמצאו ${found.length} מתוך ${n}.`),
        (show || all) && `$z_k=\\sqrt[${n}]{${fmt(w.r)}}\\;\\text{cis}\\left(\\dfrac{${fmt(w.deg)}^\\circ}{${n}}+k\\cdot\\dfrac{360^\\circ}{${n}}\\right)$, $\\;k=0,\\dots,${n - 1}$`,
        view === 'seq' && `השורשים הם סדרה הנדסית: $z_0=${cis(roots[0])}$, $\\;q=${q}$. אחרי $${n}$ צעדים חוזרים ל־$z_0$.`,
        view === 'sum' && `$z_0+z_1+\\dots+z_{${n - 1}}=\\dfrac{z_0(q^{${n}}-1)}{q-1}=0$, כי $q^{${n}}=1$. החיצים נסגרים למצולע.`,
        show && `כולם על מעגל ברדיוס $|w|^{1/${n}} ${eq(roots[0].r)}$.`,
      ]} />
      <Controls>
        <Slider k="n" label="$n$" value={n} min={2} max={12} onChange={(v) => { setN(v); reset(); }} />
        <Slider k="arg" label="$\arg w$" value={w.deg} min={0} max={355} step={5} onChange={(deg) => { setW({ ...w, deg }); reset(); }} show={`${fmt(w.deg)}^\\circ`} />
        <Row k="presets"><Btn onClick={() => { setW({ r: 1, deg: 0 }); reset(); }}>שורשי יחידה: $w=1$</Btn>{view === 'search' && !all && <Btn onClick={() => setFound(roots.map((_, i) => i))}>גלו את כולם</Btn>}</Row>
      </Controls>
      <Tasks items={[
        { ask: 'במבט החיפוש, מצאו בעצמכם את **כל** השורשים בגרירה של $z$.', ok: view === 'search' && all && hit >= 0, why: 'שורש אחד מספיק: את השאר מקבלים בסיבוב חוזר ב־$\\frac{360^\\circ}{n}$, כי כל סיבוב כזה מוסיף ל־$z^n$ בדיוק $360^\\circ$.' },
        { ask: 'מצאו $n$ ו־$w$ כך ש**אף** שורש לא יהיה ממשי ואף שורש לא יהיה מדומה טהור, אבל $w$ עצמו ממשי.', ok: near(mod(w.deg, 180), 0) && roots.every((r) => Math.abs(toP(r).x) > 1e-6 && Math.abs(toP(r).y) > 1e-6), why: 'למשל $z^4=-1$: הזוויות הן $45^\\circ,135^\\circ,225^\\circ,315^\\circ$. עבור $w$ חיובי תמיד יש שורש ממשי, ולכן $w$ חייב להיות שלילי.' },
        { ask: 'שאלה הפוכה: מצאו $n$ ו־$w$ כך ש־$z_0=\\text{cis}\\,20^\\circ$ ו־$z_1=\\text{cis}\\,110^\\circ$ הם שני שורשים סמוכים.', ok: n === 4 && w.deg === 80 && near(w.r, 1), why: 'ההפרש בין שורשים סמוכים הוא $90^\\circ=\\frac{360^\\circ}{n}$, ולכן $n=4$. ואז $w=z_0^4=\\text{cis}\\,80^\\circ$.' },
      ]} />
    </Sim>
  );
}
