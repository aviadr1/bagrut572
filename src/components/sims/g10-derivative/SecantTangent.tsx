import { useState } from 'react';
import { C, Dot, Fn, Handle, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/SecantTangent.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

const f = (x: number) => x * x;
/** A second point on the parabola comes closer to the first one, and the slope between them settles. */
export default function SecantTangent({ initialX = 1, initialH = 2, ...embed }: { initialX?: number; initialH?: number } & Embed) {
  const [a, setA] = useState(initialX); const [h, setH] = useState(initialH); const [best, setBest] = useState(Math.abs(initialH));
  const move = (v: number, from = a) => { const n = clamp(snap(v, 0.05), -2.4 - from, 3.4 - from); const s = snap(n, 0.05); setH(s); if (s) setBest((q) => Math.min(q, Math.abs(s))); };
  const b = a + h; const on = Math.abs(h) < 1e-9; const m = on ? 2 * a : (f(b) - f(a)) / h; const near = Math.abs(h) <= 0.1 && !on;
  const line = (s: number, col: string, dash?: string) => <Seg a={p(a - 9, f(a) - 9 * s)} b={p(a + 9, f(a) + 9 * s)} stroke={col} width={2} dash={dash} />;
  return (
    <Sim embed={embed} name="SecantTangent" title={wording.opening.title} ask={wording.opening.ask}
      stage={<Plot x={[-2.6, 3.8]} y={[-2.2, 10.8]} aspect={1.05} label={fillSim(wording.diagram.plot, fmt(a), fmt(b))}>
        <Fn f={f} stroke={C.a} />
        {near && line(2 * a, C.c, '6 5')}
        {!on && line(m, C.b)}
        {!on && Math.abs(h) > 0.45 && <><Seg a={p(a, f(a))} b={p(b, f(a))} stroke={C.muted} width={1.5} dash="4 4" /><Seg a={p(b, f(a))} b={p(b, f(b))} stroke={C.muted} width={1.5} dash="4 4" /></>}
        <Dot at={p(a, f(a))} r={6.5} fill={C.c} />
        <Handle at={p(b, f(b))} name="B" label="B" color={C.b} valueText={fillSim(wording.readouts.valueText, fmt(h))} onMove={(q) => move(q.x - a)} onArrow={(dx, dy) => move(h + (dx + dy) * 0.05)} />
      </Plot>}>
      <Controls>
        <Slider k="h" label={wording.controls.slider} value={h} min={-2} max={2} step={0.05} show={fmt(h)} onChange={(v) => move(v)} />
        <Slider k="a" label={wording.controls.slider2} value={a} min={-1.5} max={2.5} step={0.5} show={fmt(a)} onChange={(v) => { setA(v); move(h || 1, v); setBest(9); }} />
      </Controls>
      <Readout lines={[
        `$A(${fmt(a)},${fmt(f(a))})$, $\\;B(${fmt(b)},${fmt(f(b))})$`,
        on ? wording.readouts.line : fillSim(wording.readouts.line2, fmt(f(b) - f(a)), fmt(h), fmt(m)),
        near && wording.readouts.line3,
      ]} />
      <Tasks items={[
        { ask: wording.tasks.item1.ask, ok: best <= 0.0501, why: fillSim(wording.tasks.item1.why, fmt(2 * a)) },
        { ask: wording.tasks.item2.ask, ok: Math.abs(h + 0.05) < 1e-9, why: wording.tasks.item2.why },
      ]} />
    </Sim>
  );
}
