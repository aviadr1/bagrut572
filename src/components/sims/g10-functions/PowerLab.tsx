import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, near, p, snap } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/PowerLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

const tex = (n: number) => (n === 1 ? 'x' : `x^${n}`);
/** x^n and x^m on one drawing, with the heights of both at a chosen x. `kind` keeps only even or only odd powers. */
export default function PowerLab({ kind = 'all', initialN = 2, initialM = 4, initialX = 1.25, ...embed }: { kind?: 'even' | 'odd' | 'all'; initialN?: number; initialM?: number; initialX?: number } & Embed) {
  const step = kind === 'all' ? 1 : 2; const lo = kind === 'even' ? 2 : 1; const hi = kind === 'odd' ? 7 : 8; const [n, setN] = useState(initialN); const [m, setM] = useState(initialM); const [x, setX] = useState(initialX);
  const a = x ** n; const b = x ** m; const go = (v: number) => setX(clamp(snap(v, 0.05), -1.6, 1.6)); const both = (k: number) => k % 2 === 0;
  const low = Math.min(n, m); const high = Math.max(n, m); const less = low !== high && x ** high < x ** low - 1e-9;
  return (
    <Sim embed={embed} name="PowerLab" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-2, 2]} y={[kind === 'even' ? -0.6 : -3, 3]} aspect={kind === 'even' ? 0.9 : 1.1} label={fillSim(wording.diagram.plot, tex(n), tex(m), fmt(x))}>
          <Fn f={(t) => t ** m} stroke={C.b} width={3} /><Fn f={(t) => t ** n} stroke={C.a} width={3} /><Seg a={p(x, 0)} b={p(x, Math.abs(a) > Math.abs(b) ? a : b)} stroke={C.muted} width={1.75} dash="4 4" />
          <Dot at={p(1, 1)} r={4.5} fill={C.d} /><Dot at={p(-1, both(n) ? 1 : -1)} r={4.5} fill={C.d} /><Dot at={p(x, b)} r={6} fill={C.b} /><Dot at={p(x, a)} r={6} fill={C.a} />
          <Handle at={p(x, 0)} name={wording.diagram.handle} k="x" label="x" ldy={26} ldx={-4} color={C.c} onMove={(q) => go(q.x)} onArrow={(dx) => go(x + dx * 0.05)} />
          <Label at={p(-2, 3)} text={tex(n)} dx={12} dy={22} fill={C.a} size={18} /><Label at={p(-2, 3)} text={tex(m)} dx={12} dy={46} fill={C.b} size={18} />
        </Plot>
      }>
      <Readout lines={[fillSim(wording.readouts.line, fmt(x), tex(n), fmt(a, 3), tex(m), fmt(b, 3)), near(a, b) ? wording.readouts.line2 : fillSim(wording.readouts.line3, a > b ? tex(n) : tex(m))]} />
      <Controls><Slider k="x" label={wording.controls.slider} value={x} min={-1.6} max={1.6} step={0.05} onChange={go} show={fmt(x)} /><Slider k="n" label={wording.controls.slider2} value={n} min={lo} max={hi} step={step} onChange={setN} show={String(n)} /><Slider k="m" label={wording.controls.slider3} value={m} min={lo} max={hi} step={step} onChange={setM} show={String(m)} /></Controls>
      <Tasks items={[
        { ask: wording.tasks.item1.ask, ok: less && x > 0, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: n !== m && n % 2 === m % 2 && x === -1, why: wording.tasks.item2.why },
      ]} />
    </Sim>
  );
}
