import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { meets, polyOf } from './polys';

const WORD = ['אין פתרונות', 'פתרון אחד', 'שני פתרונות', 'שלושה פתרונות', 'ארבעה פתרונות'];
/** A horizontal line y=k moves over a polynomial; its meeting points are the solutions of f(x)=k. */
export default function LevelLine({ initial = 'cubic', initialK = -3, ...embed }: { initial?: string; initialK?: number } & Embed) {
  const [id, setId] = useState(initial); const [k, setK] = useState(initialK); const q = polyOf(id); const xs = meets(q, k); const n = xs.length;
  const quartic = id === 'quartic'; const lo = quartic ? -1.5 : -4, hi = quartic ? 2.5 : 4, st = quartic ? 0.25 : 0.5; const set = (v: number) => setK(clamp(snap(v, st), lo, hi));
  const special = q.zeros.some((z) => Math.abs(q.f(z.x) - k) < 1e-9);
  return (
    <Sim embed={embed} name="LevelLine" title="כמה פתרונות יש למשוואה" ask="הרימו והורידו את הישר $y=k$. בכמה נקודות הוא פוגש את הגרף?"
      stage={<Plot x={q.x} y={q.y} aspect={0.9} label={`הגרף וישר אופקי בגובה ${fmt(k)}: ${WORD[n]}`}>
        <Fn f={q.f} stroke={C.a} />
        {q.zeros.map((z) => <Dot key={z.x} at={p(z.x, q.f(z.x))} r={4} fill={C.a} hollow />)}
        <Seg a={p(q.x[0], k)} b={p(q.x[1], k)} stroke={C.b} width={2.5} />
        {xs.map((v) => <g key={v}><Seg a={p(v, k)} b={p(v, 0)} stroke={C.muted} width={1.25} dash="4 4" /><Dot at={p(v, k)} r={6} fill={C.c} /></g>)}
        <Label at={p(q.x[0], k)} text="y=k" dx={8} dy={-10} fill={C.b} />
        <Handle at={p(q.x[1] - (q.x[1] - q.x[0]) * 0.06, k)} name="k" color={C.b} valueText={`k שווה ${fmt(k)}, ${WORD[n]}`} onMove={(t) => set(t.y)} onArrow={(dx, dy) => set(k + (dx + dy) * st)} />
      </Plot>}>
      <Pick k="f" label="הפונקציה:" value={id} onChange={(v) => { setId(v); setK(v === 'quartic' ? -1.5 : -3); }} options={[['cubic', '$x^3-3x$'], ['quartic', '$x^4-2x^2$']]} />
      <Controls><Slider k="k" label="הגובה $k$" value={k} min={lo} max={hi} step={st} show={fmt(k)} onChange={set} /></Controls>
      <Readout lines={[`המשוואה $${q.tex}=${fmt(k)}$: **${WORD[n]}**`, special && 'הישר עובר בדיוק בגובה של נקודת קיצון, ושם הוא רק נוגע.']} />
      <Tasks key={id} items={quartic ? [
        { ask: 'מצאו $k$ עם שלושה פתרונות בדיוק.', ok: n === 3, why: 'רק $k=0$, הגובה של המקסימום. שם הישר נוגע במקסימום וחוצה את הגרף בעוד שתי נקודות.' },
        { ask: 'מצאו $k$ שלילי עם שני פתרונות בלבד.', ok: k < 0 && n === 2, why: 'ב־$k=-1$ הישר נוגע בשתי נקודות המינימום, ואינו פוגש את הגרף במקום אחר.' },
      ] : [
        { ask: 'מצאו $k$ עם שני פתרונות בדיוק.', ok: n === 2, why: 'זה קורה רק ב־$k=2$ וב־$k=-2$, הגבהים של נקודות הקיצון.' },
        { ask: 'ועכשיו $k$ עם שלושה פתרונות.', ok: n === 3, why: 'כל $k$ שנמצא **בין** גובה המינימום לגובה המקסימום, $-2\\lt k\\lt2$.' },
      ]} />
    </Sim>
  );
}
