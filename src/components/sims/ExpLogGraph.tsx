import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { clamp, eq, fmt, near, p, snap } from '../../lib/plot/math';
import wording from '../../data/sim-copy/ExpLogGraph.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

const E = Math.E; const magnet = (v: number) => { const s = clamp(snap(v, 0.05), 0.2, 4); return Math.abs(v - E) < 0.035 || s === 2.7 ? E : s; };
export default function ExpLogGraph({ initialB = 2, initialX = 1.5, showLog = false, showTangent = true, show = 'all', ...embed }: { show?: 'exp' | 'all'; /** 2.7 means e */ initialB?: number; initialX?: number; showLog?: boolean; showTangent?: boolean } & Embed) {
  const [b, setB] = useState(() => magnet(initialB)); const [x, setX] = useState(initialX); const [log, setLog] = useState(showLog); const [zero, setZero] = useState(showTangent);
  const isE = b === E; const one = near(b, 1); const L = Math.log(b); const y = b ** x; const m = y * L; const bt = isE ? 'e' : fmt(b); const logOn = log && !one; const base = isE ? '\\ln' : `\\log_{${bt}}`;
  return (
    <Sim embed={{ ...(show === 'exp' ? { controls: ['b', 'tangent', 'presets'], lines: [1, 2, 3], tasks: [1, 2] } : {}), ...embed }} name="ExpLogGraph" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-4, 4.6]} label={wording.diagram.plot}>
          {logOn && <><Seg a={p(-6, -6)} b={p(6, 6)} stroke={C.muted} width={1.25} dash="5 5" /><Fn f={(t) => (t > 0 ? Math.log(t) / L : NaN)} from={0.0005} stroke={C.c} /></>}
          {zero && <Seg a={p(-6, 1 - 6 * L)} b={p(6, 1 + 6 * L)} stroke={isE ? C.d : C.b} width={2} dash={isE ? undefined : '7 5'} />}
          <Fn f={(t) => b ** t} stroke={C.a} />
          <Seg a={p(x - 1.4, y - 1.4 * m)} b={p(x + 1.4, y + 1.4 * m)} stroke={C.d} width={2.25} />
          {logOn && <><Seg a={p(x, y)} b={p(y, x)} stroke={C.muted} width={1.25} dash="3 4" /><Dot at={p(y, x)} r={6} fill={C.c} /><Label at={p(y, x)} text="P'" fill={C.c} dy={20} /></>}
          <Dot at={p(0, 1)} r={5} fill={C.b} />
          <Handle at={p(1, b)} name={wording.diagram.handle} k="b" label="b" square r={7} color={C.b} valueText={fillSim(wording.readouts.valueText, fmt(b))} onMove={(q) => setB(magnet(q.y))} onArrow={(dx, dy) => setB(magnet((isE ? 2.7 : b) + (dx + dy) * 0.05))} />
          <Handle at={p(x, y)} name="P" label="P" color={C.a} ldx={-22} onMove={(q) => setX(clamp(snap(q.x, 0.1), -3.5, 3))} onArrow={(dx, dy) => setX(clamp(snap(x + (dx + dy) * 0.1, 0.1), -3.5, 3))} />
        </Plot>
      }>
      <Readout lines={[
        `$f(x)=${bt}^x$${one ? wording.readouts.line : b < 1 ? wording.readouts.line2 : wording.readouts.line3}`,
        fillSim(wording.readouts.line4, bt, isE ? '=1' : ` ${eq(L, 3)}`),
        fillSim(wording.readouts.line5, isE ? 'e^x' : `${bt}^x\\cdot\\ln ${bt}`, fmt(x), eq(m), isE ? fillSim(wording.readouts.line6, fmt(x)) : ''),
        logOn && fillSim(wording.readouts.line7, fmt(x), fmt(y), fmt(y), fmt(x), base, fmt(y), near(y, Number(fmt(y))) ? '=' : '\\approx', fmt(x)), log && one && wording.readouts.line8,
      ]} />
      <Controls>
        <Slider k="b" label={wording.controls.slider} value={b} min={0.2} max={4} step={0.05} onChange={(v) => setB(magnet(v))} show={isE ? 'e\\approx2.718' : fmt(b)} />
        <Check k="tangent" label={wording.controls.check} on={zero} set={setZero} /><Check k="log" label={wording.controls.check2} on={log} set={setLog} />
        <Row k="presets">{[['$\\frac12$', 0.5], ['$2$', 2], ['$e$', E]].map(([t, v]) => <Btn key={t as string} on={b === v} onClick={() => setB(v as number)}>{t as string}</Btn>)}</Row>
      </Controls>
      <Tasks items={[
        { ask: wording.tasks.item1.ask, ok: isE, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: b === 0.5, why: wording.tasks.item2.why },
        { ask: wording.tasks.item3.ask, ok: log && near(b, 2) && near(x, 2), why: wording.tasks.item3.why },
      ]} />
    </Sim>
  );
}
