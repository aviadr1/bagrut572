import { useState } from 'react';
import { Arrow, C, Dot, Label, Poly, Seg } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Pick, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { arc3, corner3, Scene, useView, type Proj } from '../../lib/plot/Scene';
import { eq, fmt, linePlane, near, sgn, toViewer, v3, type V3 } from '../../lib/plot/math';

const PLANES = { a: { n: [2, 1, 2] as V3, d: -4 }, b: { n: [1, 0, 1] as V3, d: -2 }, c: { n: [0, 0, 1] as V3, d: -1 } };
type PId = keyof typeof PLANES; const B = 4;
const planeTex = (n: V3, d: number) => { let s = ''; ['x', 'y', 'z'].forEach((l, i) => { const k = n[i]; if (k) s += `${s && k > 0 ? '+' : ''}${k === 1 ? '' : k === -1 ? '-' : fmt(k)}${l}`; }); return `${s}${sgn(d)}=0`; };
const par = (n: number) => (n < 0 ? `(${fmt(n)})` : fmt(n)); const vec = (v: V3) => `(${v.map((x) => fmt(x)).join(',')})`;
const dotTex = (a: V3, b: V3) => a.map((x, i) => `${par(x)}\\cdot${par(b[i])}`).join('+');
/** Part of the line A + t u inside the cube |x|,|y|,|z| <= B. */
function clip(A: V3, u: V3): [number, number] | null {
  let lo = -50; let hi = 50;
  for (let i = 0; i < 3; i++) { if (Math.abs(u[i]) < 1e-9) { if (Math.abs(A[i]) > B) return null; continue; } const s = (-B - A[i]) / u[i]; const t = (B - A[i]) / u[i]; lo = Math.max(lo, Math.min(s, t)); hi = Math.min(hi, Math.max(s, t)); }
  return lo < hi ? [lo, hi] : null;
}
export default function PlaneLine3D({ initialPlane = 'a', initialU = [1, 2, -3], initialHeight = 2, showNormal = true, showAngle = true, ...embed }: { initialPlane?: PId; initialU?: V3; initialHeight?: number; showNormal?: boolean; showAngle?: boolean } & Embed) {
  const [pid, setPid] = useState<PId>(initialPlane); const [u, setU] = useState<V3>(initialU); const [h, setH] = useState(initialHeight); const [normal, setNormal] = useState(showNormal); const [ang, setAng] = useState(showAngle); const [view, setView] = useView(-35, 24);
  const { n, d } = PLANES[pid]; const A: V3 = [1, 0, h]; const res = linePlane(A, u, n, d); const eye = toViewer(view.yaw, view.pitch);
  const N = v3.mul(n, 1 / v3.len(n)); const c0 = v3.mul(n, -d / v3.dot(n, n)); const e1r = Math.abs(N[2]) > 0.9 ? ([1, 0, 0] as V3) : v3.cross([0, 0, 1], N); const e1 = v3.mul(e1r, 1 / v3.len(e1r)); const e2 = v3.cross(N, e1); const S = 3.6;
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => v3.add(c0, v3.add(v3.mul(e1, i * S), v3.mul(e2, j * S))));
  const side = v3.dot(n, eye) >= 0 ? 1 : -1; const pt = (t: number) => v3.add(A, v3.mul(u, t)); const range = v3.len(u) > 0 ? clip(A, u) : null; const f = (t: number) => (v3.dot(n, pt(t)) + d) * side;
  const at = res.kind === 'meet' ? res.point : null; const nu = v3.dot(n, u); const nA = v3.dot(n, A) + d;
  const seen = at && at.every((x) => Math.abs(x) <= B + 0.01);
  const uN = v3.sub(u, v3.mul(N, v3.dot(u, N))); const up = res.kind === 'meet' && nu < 0 ? v3.mul(u, -1) : u; const uProj = res.kind === 'meet' && nu < 0 ? v3.mul(uN, -1) : uN;
  const drawLine = (pr: Proj, behind: boolean) => {
    if (!range) return null; const [a, b] = range; const tm = res.kind === 'meet' ? Math.min(b, Math.max(a, res.t)) : null; const parts: [number, number][] = tm === null ? [[a, b]] : [[a, tm], [tm, b]];
    return parts.filter(([x, y]) => y - x > 1e-6 && (f((x + y) / 2) < -1e-9) === behind).map(([x, y], i) => <Seg key={i} a={pr(pt(x))} b={pr(pt(y))} stroke={C.b} width={behind ? 2 : 3.5} dash={behind ? '6 5' : undefined} />);
  };
  const setK = (i: number, k: number) => { const w = [...u] as V3; w[i] = k; setU(w); };
  const cross = res.kind === 'meet' && near(res.angle, 90, 1e-4);
  return (
    <Sim embed={embed} name="PlaneLine3D" title="ישר ומישור במרחב" ask="ישר חותך את המישור, מקביל לו או מוכל בו. איך מגלים את זה מהמספרים בלבד?"
      stage={
        <Scene half={5.2} view={view} setView={setView} centre={[0, 0, 0.4]} label="ישר ומישור במערכת צירים במרחב" aspect={0.92}>{(pr) => <>
          {(['x', 'y', 'z'] as const).map((l, i) => { const e = [0, 0, 0] as V3; e[i] = 4.4; return <g key={l}><Arrow a={pr([0, 0, 0])} b={pr(e)} stroke={C.axis} width={1.5} head={7} /><Label at={pr(e)} text={l} dx={6} dy={-4} fill={C.muted} /></g>; })}
          {drawLine(pr, true)}
          <Poly pts={corners.map(pr)} close stroke={C.a} width={1.5} fill={C.a} fillOpacity={0.22} />
          {normal && <><Arrow a={pr(c0)} b={pr(v3.add(c0, v3.mul(N, 1.8)))} stroke={C.a} width={3} /><Label at={pr(v3.add(c0, v3.mul(N, 1.8)))} text={'\\u{n}'} fill={C.a} dx={8} dy={-6} size={18} /></>}
          {ang && seen && v3.len(uN) > 1e-6 && <><Seg a={pr(at)} b={pr(v3.add(at, v3.mul(uProj, 2.6 / v3.len(uN))))} stroke={C.c} width={2.5} dash="7 4" /><Poly pts={arc3(at, up, uProj, 1.1).map(pr)} stroke={C.d} width={3} /><Label at={pr(arc3(at, up, uProj, 1.45)[8] ?? at)} text="α" dx={-4} dy={5} fill={C.d} size={18} /></>}
          {ang && seen && cross && <Poly pts={corner3(at, up, e1, 0.5).map(pr)} stroke={C.d} width={2.5} />}
          {drawLine(pr, false)}
          {res.kind === 'parallel' && <Seg a={pr(A)} b={pr(v3.sub(A, v3.mul(N, nA / v3.len(n))))} stroke={C.d} width={2.5} dash="4 4" />}
          <Dot at={pr(A)} r={6} fill={C.b} /><Label at={pr(A)} text="A" fill={C.b} />{seen && <><Dot at={pr(at)} r={6.5} fill={C.d} /><Label at={pr(at)} text="P" fill={C.d} dx={10} dy={20} /></>}
        </>}</Scene>
      }>
      <Readout lines={[
        `$\\pi:\\;${planeTex(n, d)}$, $\\;\\underline n=${vec(n)}$`, `$\\ell:\\;\\underline x=${vec(A)}+t\\,${vec(u)}$`,
        res.kind === 'invalid' ? 'וקטור הכיוון לא יכול להיות $\\underline 0$.' : `$\\underline n\\cdot\\underline u=${dotTex(n, u)}=${fmt(nu)}$`,
        res.kind === 'meet' && `לא $0$, ולכן הישר **חותך** את המישור. הצבה: $${fmt(nA)}${sgn(nu)}t=0$, $\\;t ${eq(res.t)}$, $\\;P\\approx${vec(res.point)}$${seen ? '' : ' (מחוץ לציור)'}`,
        res.kind === 'meet' && `$\\sin\\alpha=\\dfrac{|\\underline n\\cdot\\underline u|}{|\\underline n||\\underline u|}$, $\\;\\alpha ${eq(res.angle, 1)}^\\circ$${cross ? ': הישר **מאונך** למישור, כי $\\underline u$ הוא כפולה של $\\underline n$.' : ''}`,
        res.kind === 'parallel' && `$\\underline u\\perp\\underline n$, אבל הצבת $A$ נותנת $${fmt(nA)}\\neq0$: הישר **מקביל**. המרחק: $\\dfrac{|${fmt(nA)}|}{|\\underline n|} ${eq(res.dist)}$.`,
        res.kind === 'inside' && '$\\underline u\\perp\\underline n$ וגם $A$ מקיימת את משוואת המישור: הישר **מוכל** במישור.',
      ]} />
      <Controls>
        <Pick k="plane" label="מישור:" value={pid} onChange={setPid} options={(Object.keys(PLANES) as PId[]).map((k) => [k, `$${planeTex(PLANES[k].n, PLANES[k].d)}$`] as const)} />
        {[0, 1, 2].map((i) => <Slider k={`u${i + 1}`} key={i} label={`רכיב $${'xyz'[i]}$ של $\\underline u$`} value={u[i]} min={-3} max={3} onChange={(k) => setK(i, k)} />)}
        <Slider k="A" label="גובה הנקודה $A(1,0,z)$" value={h} min={-3} max={4} step={0.5} onChange={setH} show={fmt(h)} />
        <Check k="normal" label="הנורמל $\underline n$" on={normal} set={setNormal} /><Check k="angle" label="הזווית והיטל הישר על המישור" on={ang} set={setAng} />
        <Row k="view" label="מבט:"><Btn onClick={() => setView({ yaw: -35, pitch: 24 })}>רגיל</Btn><Btn onClick={() => setView({ yaw: (Math.atan2(-n[1], n[0]) * 180) / Math.PI, pitch: 0 })}>לאורך המישור</Btn></Row>
      </Controls>
      <Tasks items={[
        { ask: 'במישור $2x+y+2z-4=0$: מצאו כיוון $\\underline u$ שעבורו הישר **מקביל** למישור ואינו מוכל בו.', ok: pid === 'a' && res.kind === 'parallel', why: 'צריך $\\underline n\\cdot\\underline u=2u_1+u_2+2u_3=0$, למשל $(1,-2,0)$ או $(1,0,-1)$. בנוסף, $A$ לא על המישור.' },
        { ask: 'עכשיו הזיזו את $A$ עד שהישר יהיה **מוכל** במישור.', ok: res.kind === 'inside', why: 'הכיוון כבר מאונך לנורמל, ונשאר לדאוג שנקודה אחת תהיה על המישור. אם $A$ מקיימת את המשוואה, כל הישר מקיים.' },
        { ask: 'סובבו את הישר עד שיהיה **מאונך** למישור $2x+y+2z-4=0$.', ok: pid === 'a' && cross, why: '$\\underline u$ חייב להיות מקביל לנורמל: $(2,1,2)$ או $(-2,-1,-2)$. זו הטעות הנפוצה: כיוון מאונך לנורמל נותן ישר **מקביל** למישור.' },
      ]} />
    </Sim>
  );
}
