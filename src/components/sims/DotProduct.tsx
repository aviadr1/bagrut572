import { useState } from 'react';
import { Arc, Arrow, C, Dot, Handle, Label, Plot, Seg } from '../../lib/plot/Plot';
import { Check, Controls, Readout, Sim, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { abs, add, angDiff, argDeg, clamp, dot, eq, fmt, near, p, perp, scale, snap, type P } from '../../lib/plot/math';
import wording from '../../data/sim-copy/DotProduct.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

const O = p(0, 0); const par = (n: number) => (n < 0 ? `(${fmt(n)})` : fmt(n));
export default function DotProduct({ initialU = p(4, 2), initialV = p(1, 3), show = 'all', showLevel = show === 'all', ...embed }: { show?: 'angle' | 'all'; initialU?: P; initialV?: P; showLevel?: boolean } & Embed) {
  const [u, setU] = useState(initialU); const [v, setV] = useState(initialV); const [level, setLevel] = useState(showLevel);
  const geo = show === 'angle'; const d = dot(u, v); const U = abs(u); const V = abs(v); const ok = U > 0 && V > 0; const foot = U > 0 ? scale(u, d / (U * U)) : O; const th = ok ? (Math.acos(clamp(d / (U * V), -1, 1)) * 180) / Math.PI : null;
  const col = d >= 0 ? C.c : C.d; const cart = (q: P) => p(clamp(snap(q.x, 0.5), -5, 5), clamp(snap(q.y, 0.5), -5, 5)); const a = argDeg(u) ?? 0;
  const n = U > 0 ? scale(perp(u), 1 / U) : O; const right = ok && near(d, 0);
  return (
    <Sim embed={{ ...(geo ? { controls: [], lines: [5, 6, 7] } : {}), ...embed }} name="DotProduct" title={geo ? wording.opening.title : wording.opening.title2} ask={geo ? wording.opening.ask : wording.opening.ask2}
      stage={
        <Plot x={[-5.6, 5.6]} label={geo ? wording.diagram.plot : wording.diagram.plot2}>
          {level && U > 0 && <Seg a={add(foot, scale(n, 20))} b={add(foot, scale(n, -20))} stroke={C.b} width={2} dash="7 6" opacity={0.7} />}
          {U > 0 && <Seg a={scale(u, -20 / U)} b={scale(u, 20 / U)} stroke={C.muted} width={1} dash="2 5" />}
          {!geo && <><Seg a={v} b={foot} stroke={C.b} width={1.75} />
          <Seg a={O} b={foot} stroke={col} width={9} opacity={0.45} /></>}
          {!right && th !== null && <Arc at={O} rpx={30} a={a} b={a + angDiff(argDeg(v)!, a)} stroke={C.fg} width={2} />}
          {right && <RightMark u={scale(u, 1 / U)} v={scale(v, 1 / V)} />}
          <Arrow a={O} b={u} stroke={C.a} width={3} /><Arrow a={O} b={v} stroke={C.b} width={3} />
          {!geo && !near(d, 0) && <Dot at={foot} r={4} fill={col} />}
          <Handle at={u} name="u" label={"\\u{u}"} color={C.a} onMove={(q) => setU(cart(q))} /><Handle at={v} name="v" label={"\\u{v}"} color={C.b} onMove={(q) => setV(cart(q))} />
          {!geo && Math.abs(d) > 2 && U > 0 && <Label at={scale(foot, 0.5)} text={fmt(d / U)} anchor="middle" dx={u.y * u.x > 0 ? 16 : -16} dy={20} fill={col} size={14} />}
        </Plot>
      }>
      <Readout lines={[
        `$\\underline u=(${fmt(u.x)},${fmt(u.y)})$, $\\;\\underline v=(${fmt(v.x)},${fmt(v.y)})$`,
        `$\\underline u\\cdot\\underline v=${par(u.x)}\\cdot${par(v.x)}+${par(u.y)}\\cdot${par(v.y)}=${fmt(d)}$`,
        ok ? fillSim(wording.readouts.line, fmt(U), eq(d / U)) : wording.readouts.line2,
        th !== null && `$\\cos\\theta=\\dfrac{${fmt(d)}}{|\\underline u||\\underline v|} ${eq(d / (U * V), 3)}$, $\\;\\theta ${eq(th, 1)}^\\circ$`,
        ok && (right ? wording.readouts.line3 : d > 0 ? fillSim(wording.readouts.line4, geo ? '' : wording.readouts.line5) : fillSim(wording.readouts.line6, geo ? '' : wording.readouts.line7)),
        geo && ok && th !== null && `$|\\underline u| ${eq(U)}$, $\\;|\\underline v| ${eq(V)}$, $\\;\\alpha ${eq(th, 1)}^\\circ$`,
        geo && ok && `$\\underline u\\cdot\\underline v=|\\underline u||\\underline v|\\cos\\alpha=${fmt(d)}$`,
      ]} />
      <Controls><Check k="level" label={wording.controls.check} on={level} set={setLevel} /></Controls>
      <Tasks key={show} items={geo ? [
        { ask: wording.tasks.item1.ask, ok: right, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: ok && d < 0, why: wording.tasks.item2.why },
        { ask: wording.tasks.item3.ask, ok: ok && th !== null && th < 1e-4, why: wording.tasks.item3.why },
      ] : [
        { ask: wording.tasks.item4.ask, ok: near(u.x, 4) && near(u.y, 2) && near(v.x, 2) && near(v.y, 1), why: wording.tasks.item4.why },
        { ask: wording.tasks.item5.ask, ok: right && [u.x, u.y, v.x, v.y].every((t) => !near(t, 0)), why: wording.tasks.item5.why },
        { ask: wording.tasks.item6.ask, ok: near(d, -10), why: wording.tasks.item6.why },
      ]} />
    </Sim>
  );
}
function RightMark({ u, v }: { u: P; v: P }) { const k = 0.4; return <><Seg a={scale(u, k)} b={add(scale(u, k), scale(v, k))} stroke={C.fg} width={2} /><Seg a={scale(v, k)} b={add(scale(u, k), scale(v, k))} stroke={C.fg} width={2} /></>; }
