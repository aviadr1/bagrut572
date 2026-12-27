import { useState } from 'react';
import { C, Dot, Fn, Handle, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, near, p, sgn, snap } from '../../../lib/plot/math';

const term = (c: number, v: string) => (c === 0 ? '' : `${c > 0 ? '+' : '-'}${Math.abs(c) === 1 ? '' : fmt(Math.abs(c))}${v}`);
export const quadTex = (a: number, b: number, c: number) => `${a === 1 ? '' : a === -1 ? '-' : fmt(a)}x^2${term(b, 'x')}${sgn(c)}`;
/** y = ax^2 + bx + c with its axis of symmetry, and a pair of points at equal heights. */
export default function ParabolaLab({ initialA = 1, initialB = -4, initialC = 1, initialX = 0, showPair = true, ...embed }: { initialA?: number; initialB?: number; initialC?: number; initialX?: number; showPair?: boolean } & Embed) {
  const [a, setA] = useState(initialA); const [b, setB] = useState(initialB); const [c, setC] = useState(initialC); const [x, setX] = useState(initialX); const f = (t: number) => a * t * t + b * t + c;
  const v = -b / (2 * a); const top = f(v); const D = b * b - 4 * a * c; const roots = D < -1e-9 ? [] : near(D, 0) ? [v] : [v - Math.sqrt(D) / (2 * Math.abs(a)), v + Math.sqrt(D) / (2 * Math.abs(a))]; const twin = 2 * v - x; const about = (n: number) => (Math.abs(n - Number(fmt(n))) < 1e-9 ? '' : '\\approx');
  const go = (t: number) => setX(clamp(snap(t, 0.5), -6, 8)); const setLead = (n: number) => setA(n === 0 ? (a > 0 ? -0.5 : 0.5) : n);
  return (
    <Sim embed={embed} name="ParabolaLab" title="פרבולה, קודקוד וציר סימטריה" ask="גררו את הנקודה $P$. איפה נמצאת הנקודה השנייה באותו גובה, ומה יש בדיוק באמצע?"
      stage={
        <Plot x={[-6, 8]} label={`הפרבולה y=${quadTex(a, b, c)}, קודקוד (${fmt(v)},${fmt(top)})`}>
          <Seg a={p(v, -8)} b={p(v, 8)} stroke={C.c} width={2} dash="7 5" /><Fn f={f} stroke={C.a} width={3} />
          {showPair && <><Seg a={p(x, f(x))} b={p(twin, f(x))} stroke={C.b} width={2} dash="4 4" /><Dot at={p(twin, f(x))} r={6} fill={C.b} /></>}
          {roots.map((r) => <Dot key={r} at={p(r, 0)} r={5} fill={C.d} />)}<Dot at={p(v, top)} r={6} fill={C.c} />
          {showPair && <Handle at={p(x, f(x))} name="P" label="P" color={C.b} onMove={(q) => go(q.x)} onArrow={(dx) => go(x + dx * 0.5)} />}
        </Plot>
      }>
      <Readout lines={[`$f(x)=${quadTex(a, b, c)}$`, showPair && (near(x, twin) ? `$P$ בקודקוד: שתי הנקודות התאחדו` : `אותו גובה ב־$x=${fmt(x)}$ וב־$x=${fmt(twin)}$, האמצע: $${fmt(v)}$`), `קודקוד: $(${fmt(v)},${fmt(top)})$, ${a > 0 ? 'מינימום' : 'מקסימום'}`,
        roots.length === 0 ? 'אין חיתוך עם ציר $x$' : `חיתוך עם ציר $x$: ${roots.map((r) => `$x${about(r) || '='}${fmt(r)}$`).join(', ')}`]} />
      <Controls>
        {showPair ? <Slider k="x" label="המקום של $P$" value={x} min={-6} max={8} step={0.5} onChange={go} show={fmt(x)} /> : null}
        <Slider k="a" label="המקדם $a$" value={a} min={-2} max={2} step={0.5} onChange={setLead} show={fmt(a)} /><Slider k="b" label="המקדם $b$" value={b} min={-6} max={6} onChange={setB} show={fmt(b)} /><Slider k="c" label="המקדם $c$" value={c} min={-6} max={6} onChange={setC} show={fmt(c)} />
      </Controls>
      <Tasks items={[
        { ask: 'שנו את המקדמים עד שלפרבולה לא יהיה אף חיתוך עם ציר $x$.', ok: roots.length === 0, why: 'הפרבולה כולה בצד אחד של הציר. הסימן שלה קבוע, והוא הסימן של $a$.' },
        { ask: 'הביאו את הקודקוד לנקודה $(1,-4)$.', ok: near(v, 1) && near(top, -4), why: 'למשל $x^2-2x-3$. הקודקוד ב־$x=1$ כאשר $b=-2a$, ואז $c$ קובע את הגובה.' },
        { ask: 'הפכו את הפרבולה כך שהקודקוד יהיה מקסימום מעל ציר $x$.', ok: a < 0 && top > 0, why: 'רק הסימן של $a$ קובע לאן הפרבולה נפתחת. $c$ קובע רק את הגובה ב־$x=0$.' },
      ]} />
    </Sim>
  );
}
