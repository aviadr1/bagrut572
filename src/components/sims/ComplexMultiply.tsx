import { useState } from 'react';
import { Arc, Arrow, C, Dot, Handle, Label, Plot, Poly, Ring, Seg, usePlot } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { usePlay } from '../../lib/plot/hooks';
import { abs, angDiff, argDeg, clamp, cTex, fmt, mul, near, p, snap, toP, toPolar, type P } from '../../lib/plot/math';
import wording from '../../data/sim-copy/ComplexMultiply.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

const O = p(0, 0); const ONE = p(1, 0);
/** The integer grid after multiplying the whole plane by m. */
function MovedGrid({ m }: { m: P }) {
  const { x1 } = usePlot(); const k = Math.min(14, Math.ceil((x1 * 1.6) / Math.max(0.25, abs(m)))); const L = [];
  for (let i = -k; i <= k; i++) L.push(<g key={i}><Seg a={mul(p(i, -k), m)} b={mul(p(i, k), m)} stroke={C.b} width={i ? 1 : 2} opacity={i ? 0.35 : 0.7} /><Seg a={mul(p(-k, i), m)} b={mul(p(k, i), m)} stroke={C.b} width={i ? 1 : 2} opacity={i ? 0.35 : 0.7} /></g>);
  return <g aria-hidden="true">{L}</g>;
}
export default function ComplexMultiply({ initialZ = p(2, 1), initialW = p(1, 1), showGrid = true, ...embed }: { initialZ?: P; initialW?: P; showGrid?: boolean } & Embed) {
  const [z, setZ] = useState(initialZ); const [w, setW] = useState(initialW); const [t, setT] = useState(1); const [grid, setGrid] = useState(showGrid);
  const { play, stop, playing } = usePlay(setT);
  const W = toPolar(w); const Z = toPolar(z); const zw = mul(z, w); const turn = angDiff(W.deg, 0); const m = toP({ r: W.r ** t, deg: turn * t }); const mv = W.r === 0 ? (t ? O : ONE) : m; const now = mul(z, mv);
  const cart = (v: P, s: number, M: number) => p(clamp(snap(v.x, s), -M, M), clamp(snap(v.y, s), -M, M)); const zero = Z.r === 0 || W.r === 0;
  const a = argDeg(zw);
  return (
    <Sim embed={embed} name="ComplexMultiply" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-4.6, 4.6]} label={wording.diagram.plot} xName="Re" yName="Im">
          <Ring at={O} r={1} dash="4 4" />
          {grid && <MovedGrid m={mv} />}
          <Poly pts={[O, ONE, z]} close stroke={C.a} width={1} fill={C.a} fillOpacity={0.12} />
          <Poly pts={[O, mv, now]} close stroke={C.c} width={1} fill={C.c} fillOpacity={0.16} />
          <Arrow a={O} b={z} stroke={C.a} /><Arrow a={O} b={now} stroke={C.c} width={3} />
          {!zero && t > 0.02 && <Arc at={O} rpx={46} a={Z.deg} b={Z.deg + turn * t} stroke={C.b} width={3} />}
          <Dot at={ONE} r={3.5} fill={C.muted} /><Label at={ONE} text="1" dx={5} dy={15} fill={C.muted} size={13} />
          <Dot at={now} r={6.5} fill={C.c} /><Label at={now} text={t === 1 ? 'zw' : ''} fill={C.c} dx={12} dy={-10} size={18} />
          <Handle at={w} name="w" label="w" color={C.b} step={0.25} onMove={(v) => { stop(); setT(1); setW(cart(v, 0.25, 2)); }} />
          <Handle at={z} name="z" label="z" color={C.a} step={0.5} onMove={(v) => { stop(); setT(1); setZ(cart(v, 0.5, 4)); }} />
        </Plot>
      }>
      <Readout lines={[
        `$z=${cTex(z)}$, $\\;w=${cTex(w)}$, $\\;zw=${cTex(zw)}$`,
        fillSim(wording.readouts.line, fmt(Z.r), fmt(W.r), fmt(abs(zw))),
        zero || a === null ? wording.readouts.line2 : fillSim(wording.readouts.line3, fmt(Z.deg, 1), fmt(W.deg, 1), fmt(Z.deg + W.deg, 1), Z.deg + W.deg >= 360 ? fillSim(wording.readouts.line4, fmt(a, 1)) : ''),
        wording.readouts.line5,
      ]} />
      <Controls>
        <Row k="play"><Btn primary onClick={() => (playing ? stop() : play(0, 1, 1800))}>{playing ? wording.controls.button : wording.controls.button2}</Btn></Row>
        <Slider k="progress" label={wording.controls.slider} value={Math.round(t * 100)} min={0} max={100} onChange={(v) => { stop(); setT(v / 100); }} show={`${Math.round(t * 100)}\\%`} />
        <Check k="grid" label={wording.controls.check} on={grid} set={setGrid} />
      </Controls>
      <Tasks items={[
        { ask: wording.tasks.item1.ask, ok: near(w.x, 0) && near(w.y, 1), why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: !zero && near(zw.y, 0) && zw.x > 0 && !near(z.y, 0), why: wording.tasks.item2.why },
        { ask: wording.tasks.item3.ask, ok: near(w.x, -0.5) && near(w.y, 0), why: wording.tasks.item3.why },
      ]} />
    </Sim>
  );
}
