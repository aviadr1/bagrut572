import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../lib/plot/Plot';
import { Readout, Sim } from '../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../lib/plot/math';

/** e^x and ln x mirrored in y=x, with the slope triangles: run and rise change places. */
export default function MirrorSlope() {
  const [t, setT] = useState(0.7); const v = Math.exp(t), s = 1 / Math.max(1, v), run = 1.2 * s, rise = run * v;
  return (
    <Sim name="MirrorSlope" title="שיפוע במראה" ask="גררו את הנקודה על $e^x$. מה קורה למשולש השיפוע כשהוא עובר דרך המראה?"
      stage={<Plot x={[-2.6, 5]} y={[-2.6, 5]} label="הגרפים של e בחזקת x ושל ln x, ותמונת הראי של משיק">
        <Seg a={p(-2.6, -2.6)} b={p(5, 5)} stroke={C.muted} width={1.5} dash="6 5" />
        <Fn f={Math.exp} stroke={C.a} /><Fn f={(x) => (x > 0 ? Math.log(x) : NaN)} from={0.03} stroke={C.b} />
        <Seg a={p(t, v)} b={p(v, t)} stroke={C.muted} width={1.2} dash="3 4" />
        <Seg a={p(t, v)} b={p(t + run, v)} stroke={C.c} width={3} /><Seg a={p(t + run, v)} b={p(t + run, v + rise)} stroke={C.d} width={3} /><Seg a={p(t, v)} b={p(t + run, v + rise)} stroke={C.a} width={1.5} />
        <Seg a={p(v, t)} b={p(v, t + run)} stroke={C.c} width={3} /><Seg a={p(v, t + run)} b={p(v + rise, t + run)} stroke={C.d} width={3} /><Seg a={p(v, t)} b={p(v + rise, t + run)} stroke={C.b} width={1.5} />
        <Label at={p(-2.2, 0.35)} text="e^x" dx={0} dy={0} fill={C.a} /><Label at={p(4.4, 1.15)} text="ln x" anchor="middle" dx={0} dy={0} fill={C.b} />
        <Dot at={p(v, t)} fill={C.b} r={6} />
        <Handle at={p(t, v)} name="נקודה על הגרף" color={C.a} onMove={(q) => setT(clamp(snap(q.x, 0.05), -1.5, 1.35))} onArrow={(dx, dy) => setT(clamp(snap(t + (dx + dy) * 0.05, 0.05), -1.5, 1.35))} />
      </Plot>}>
      <Readout lines={[
        `על $e^x$: בנקודה $(${fmt(t)},\\,${fmt(v)})$ השיפוע הוא הגובה, $${fmt(v)}$.`,
        `על $\\ln x$: בנקודה $(${fmt(v)},\\,${fmt(t)})$ השיפוע הוא $\\dfrac1{${fmt(v)}}\\approx${fmt(1 / v)}$.`,
      ]} />
    </Sim>
  );
}
