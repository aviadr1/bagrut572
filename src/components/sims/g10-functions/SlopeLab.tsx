import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Readout, Row, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, near, p, sgn, snap } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/SlopeLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

const TARGETS = [{ a: [-2, -3], b: [2, 5], m: 2, k: 1 }, { a: [-4, 4], b: [4, 0], m: -0.5, k: 2 }, { a: [-3, -2], b: [4, -2], m: 0, k: -2 }] as const;
const mx = (m: number) => (m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '-x' : `${fmt(m)}x`);
export const lineTex = (m: number, b: number) => (m === 0 ? fmt(b) : `${mx(m)}${sgn(b)}`);
/** y = mx + b: one handle sets the height at x = 0, the other the climb of one step to the right. */
export default function SlopeLab({ initialM = 1, initialB = 0, ...embed }: { initialM?: number; initialB?: number } & Embed) {
  const [m, setM] = useState(initialM); const [b, setB] = useState(initialB); const [ti, setTi] = useState(0); const f = (x: number) => m * x + b; const T = TARGETS[ti]!; const zero = m === 0 ? null : -b / m;
  const slope = (v: number) => setM(clamp(snap(v, 0.5), -4, 4)); const lift = (v: number) => setB(clamp(snap(v, 0.5), -5, 5));
  return (
    <Sim embed={embed} name="SlopeLab" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-6, 6]} label={fillSim(wording.diagram.plot, lineTex(m, b))}>
          <Fn f={f} stroke={C.a} width={3} />
          <Seg a={p(0, b)} b={p(1, b)} stroke={C.muted} width={2.5} /><Seg a={p(1, b)} b={p(1, b + m)} stroke={C.b} width={3.5} />
          {[T.a, T.b].map(([x, y]) => <Dot key={x} at={p(x, y)} r={8} hollow fill={near(f(x), y) ? C.c : C.d} />)}
          {zero !== null && Math.abs(zero) < 6 && <Dot at={p(zero, 0)} r={5} fill={C.d} />}
          <Handle at={p(0, b)} name={wording.diagram.handle} k="b" label="b" ldx={-22} color={C.c} onMove={(q) => lift(q.y)} onArrow={(dx, dy) => lift(b + (dx + dy) * 0.5)} />
          <Handle at={p(1, b + m)} name={wording.diagram.handle2} k="m" label="m" color={C.b} onMove={(q) => slope(q.y - b)} onArrow={(dx, dy) => slope(m + (dx + dy) * 0.5)} />
          <Label at={p(-6, 6)} text={[T.a, T.b].every(([x, y]) => near(f(x), y)) ? wording.readouts.text : ''} dx={12} dy={24} fill={C.c} />
        </Plot>
      }>
      <Readout lines={[`$f(x)=${lineTex(m, b)}$`, m > 0 ? wording.readouts.line : m < 0 ? wording.readouts.line2 : wording.readouts.line3, fillSim(wording.readouts.line4, fmt(b)), zero === null ? (b === 0 ? wording.readouts.line5 : wording.readouts.line6) : fillSim(wording.readouts.line7, Math.abs(zero - Number(fmt(zero))) < 1e-9 ? '' : wording.readouts.line8, fmt(zero)),
        zero === null ? (b === 0 ? null : fillSim(wording.readouts.line9, b > 0 ? '\\gt' : '\\lt')) : fillSim(wording.readouts.line10, m > 0 ? '\\gt' : '\\lt', fmt(zero))]} />
      <Controls><Slider k="m" label={wording.controls.slider} value={m} min={-4} max={4} step={0.5} onChange={slope} show={fmt(m)} /><Slider k="b" label={wording.controls.slider2} value={b} min={-5} max={5} step={0.5} onChange={lift} show={fmt(b)} />
        <Row k="next"><Btn onClick={() => setTi((ti + 1) % TARGETS.length)}>{wording.controls.button}</Btn></Row></Controls>
      <Tasks key={ti} items={[{ ask: fillSim(wording.tasks.item1.ask, T.a.join(','), T.b.join(',')), ok: m === T.m && b === T.k, why: fillSim(wording.tasks.item1.why, T.b[0] - T.a[0], T.b[1] - T.a[1], fmt(T.m), lineTex(T.m, T.k)) }]} />
    </Sim>
  );
}
