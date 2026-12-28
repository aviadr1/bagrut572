import { useState } from 'react';
import { Arrow, C, Dot, Fn, Handle, Label, Plot, Seg } from '../../lib/plot/Plot';
import { Btn, Controls, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { useGlide } from '../../lib/plot/hooks';
import { clamp, eq, fmt, near, p, snap } from '../../lib/plot/math';
import { turnover } from '../../lib/plot/functions';
import wording from '../../data/sim-copy/GrowthDecay.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

const TMAX = 20;
export default function GrowthDecay({ initialM = 80, initialRate = -20, initialT = 1, show = 'all', ...embed }: { show?: 'model' | 'halflife' | 'all'; initialM?: number; initialRate?: number; initialT?: number } & Embed) {
  const [m0, setM0] = useState(initialM); const [rate, setRate] = useState(initialRate); const [t, setT] = useState(initialT); const model = show === 'model'; const q = 1 + rate / 100; const M = (x: number) => m0 * q ** x; const T = turnover(q); const now = M(t); const up = q > 1;
  const top = useGlide(up ? Math.min(m0 * 8, M(TMAX)) * 1.12 : m0 * 1.18); const steps: number[] = []; if (T && !model) for (let x = t; x + T <= TMAX && steps.length < 6 && M(x) < top; x += T) steps.push(x);
  return (
    <Sim embed={{ ...(model ? { lines: [1, 2, 3] } : show === 'halflife' ? { lines: [2, 3, 4, 5] } : {}), ...embed }} name="GrowthDecay" title={wording.opening.title} ask={model ? wording.opening.ask : up ? wording.opening.ask2 : wording.opening.ask3}
      stage={
        <Plot x={[-1, TMAX + 1]} y={[-top * 0.09, top]} aspect={0.78} label={wording.diagram.plot} xName="t" yName="M">
          <Fn f={M} from={0} to={TMAX} stroke={C.a} width={3} />
          {T && steps.map((x, i) => { const a = p(x, M(x)); const c = p(x + T, M(x + T)); const k = up ? p(x + T, M(x)) : p(x, M(x + T)); const col = i % 2 ? C.d : C.b; return <g key={i}>{up ? <><Seg a={a} b={k} stroke={col} width={2} /><Arrow a={k} b={c} stroke={col} width={2.5} /></> : <><Arrow a={a} b={k} stroke={col} width={2.5} /><Seg a={k} b={c} stroke={col} width={2} /></>}<Dot at={c} r={4.5} fill={col} />
            {i < 3 && T > 1.6 && <Label at={p(x + T / 2, up ? M(x) : M(x + T))} text="T" anchor="middle" dx={0} dy={up ? 18 : -7} fill={col} size={15} />}</g>; })}
          <Seg a={p(t, 0)} b={p(t, now)} stroke={C.muted} dash="4 4" width={1.25} />
          <Handle at={p(0, m0)} name="M0" label="M_0" ldy={up ? -24 : -12} square r={7} color={C.a} step={5} onMove={(v) => setM0(clamp(snap(v.y, 5), 10, 100))} />
          <Handle at={p(t, now)} name="t" color={C.b} onMove={(v) => setT(clamp(snap(v.x, 0.1), 0, TMAX))} onArrow={(dx, dy) => setT(clamp(snap(t + (dx + dy) * 0.1, 0.1), 0, TMAX))} />
        </Plot>
      }>
      <Readout lines={[
        rate === 0 ? wording.readouts.line : fillSim(wording.readouts.line2, up ? wording.readouts.line3 : wording.readouts.line4, Math.abs(rate), up ? '+' : '-', fmt(Math.abs(rate) / 100), fmt(q)), `$M(t)=${fmt(m0)}\\cdot ${fmt(q)}^{\\,t}$${rate && show === 'all' ? fillSim(wording.readouts.continuous, fmt(m0), fmt(q), eq(Math.log(q), 4)) : ''}`,
        fillSim(wording.readouts.line5, fmt(t), eq(now), fmt((now / m0) * 100, 1)), T !== null && fillSim(wording.readouts.line6, fmt(q), up ? '2' : '\\tfrac12', up ? '2' : '0.5', fmt(q), eq(T)), T !== null && fillSim(wording.readouts.line7, up ? wording.readouts.line8 : wording.readouts.line9),
      ]} />
      <Controls>
        <Slider k="rate" label={wording.controls.slider} value={rate} min={-50} max={50} onChange={setRate} show={`${rate > 0 ? '+' : ''}${rate}\\%`} /><Slider k="M0" label={wording.controls.slider2} value={m0} min={10} max={100} step={5} onChange={setM0} /><Slider k="t" label={wording.controls.slider3} value={t} min={0} max={TMAX} step={0.1} onChange={setT} show={fmt(t)} />
        <Row k="presets"><Btn onClick={() => setRate(-20)}>{wording.controls.button}</Btn><Btn onClick={() => setRate(12)}>{wording.controls.button2}</Btn></Row>
      </Controls>
      <Tasks key={show} items={model ? [
        { ask: wording.tasks.item1.ask, ok: rate === -25, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: m0 === 60, why: wording.tasks.item2.why },
        { ask: wording.tasks.item3.ask, ok: m0 === 80 && rate === -50 && near(t, 2), why: wording.tasks.item3.why },
      ] : [
        { ask: wording.tasks.item4.ask, ok: rate === -20 && Math.abs(now / m0 - 0.25) < 0.005, why: wording.tasks.item4.why },
        { ask: wording.tasks.item5.ask, ok: rate === 7, why: wording.tasks.item5.why },
        { ask: wording.tasks.item6.ask, ok: rate === -50 && near(t, 1), why: wording.tasks.item6.why },
      ]} />
    </Sim>
  );
}
