import { useState } from 'react';
import { C, Fill, Fn, Handle, Plot, Poly } from '../../lib/plot/Plot';
import { Check, Controls, Pick, Readout, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { clamp, eq, fmt, near, p, riemann, snap } from '../../lib/plot/math';
import { INTEGRANDS, trueArea } from '../../lib/plot/functions';
import wording from '../../data/sim-copy/AreaIntegral.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

/** e and ln 2 .. ln 9 by name, other numbers rounded. */
const name = (v: number) => { const k = Math.round(Math.exp(v)); return near(v, Math.E) ? 'e' : k > 1 && k < 10 && near(v, Math.log(k)) ? `\\ln${k}` : fmt(v); };
export default function AreaIntegral({ initial = 'inv', initialA, initialB, initialN = 6, showRects = true, ...embed }: { initial?: string; initialA?: number; initialB?: number; initialN?: number; showRects?: boolean } & Embed) {
  const [id, setId] = useState(initial); const g = INTEGRANDS.find((q) => q.id === id) ?? INTEGRANDS[0]; const [a, setA] = useState(initialA ?? g.a); const [b, setB] = useState(initialB ?? g.b); const [n, setN] = useState(initialN); const [rect, setRect] = useState(showRects);
  const mag = (v: number) => g.magnets.find((m) => Math.abs(m - v) < 0.035) ?? snap(v, 0.05); const lim = g.x[1] - 0.1;
  const moveA = (v: number) => setA(clamp(mag(v), g.min, b)); const moveB = (v: number) => setB(clamp(mag(v), a, lim)); const I = g.F(b) - g.F(a); const area = trueArea(g, a, b); const sum = riemann(g.f, a, b, n); const cuts = [a, ...g.zeros.filter((z) => z > a && z < b), b]; const mixed = Math.abs(area - Math.abs(I)) > 1e-9; const h = (b - a) / n;
  return (
    <Sim embed={embed} name="AreaIntegral" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={g.x} y={g.y} aspect={0.8} label={wording.diagram.plot}>
          {cuts.slice(1).map((c, i) => <Fill key={i} f={g.f} a={cuts[i]} b={c} fill={g.f((cuts[i] + c) / 2) >= 0 ? C.a : C.d} opacity={rect ? 0.14 : 0.3} />)}
          {rect && b > a && Array.from({ length: n }, (_, i) => { const l = a + i * h; const y = g.f(l + h / 2); return <Poly key={i} close pts={[p(l, 0), p(l, y), p(l + h, y), p(l + h, 0)]} stroke={y >= 0 ? C.a : C.d} width={n > 40 ? 0.6 : 1.25} fill={y >= 0 ? C.a : C.d} fillOpacity={0.24} />; })}
          <Fn f={g.f} from={id === 'inv' ? 0.02 : undefined} stroke={C.fg} />
          <Handle at={p(a, 0)} name="a" label="a" color={C.b} ldy={26} ldx={-22} onMove={(q) => moveA(q.x)} onArrow={(dx, dy) => setA(clamp(snap(a + (dx + dy) * 0.05, 0.05), g.min, b))} />
          <Handle at={p(b, 0)} name="b" label="b" color={C.c} ldy={26} ldx={12} onMove={(q) => moveB(q.x)} onArrow={(dx, dy) => moveB(snap(b + (dx + dy) * 0.05, 0.05))} />
        </Plot>
      }>
      <Pick k="f" label={wording.controls.pick} value={id} onChange={(v) => { const q = INTEGRANDS.find((z) => z.id === v)!; setId(v); setA(q.a); setB(q.b); }} options={INTEGRANDS.map((q) => [q.id, `$${q.tex}$`] as const)} />
      <Readout lines={[
        `$\\displaystyle\\int_{${name(a)}}^{${name(b)}} ${g.sum ? `(${g.tex})` : g.tex}\\,dx=\\Big[${g.Ftex}\\Big]_{${name(a)}}^{${name(b)}} ${eq(I, 4)}$`,
        rect && fillSim(wording.readouts.line, n, fmt(sum, 4), fmt(Math.abs(sum - I), 4)),
        a === b ? wording.readouts.line2 : mixed ? fillSim(wording.readouts.line3, fmt(area, 4), g.zeros.map(name).join(',')) : I < 0 ? fillSim(wording.readouts.line4, fmt(area, 4)) : wording.readouts.line5,
      ]} />
      <Controls><Slider k="n" label={wording.controls.slider} value={n} min={1} max={80} onChange={setN} /><Check k="rects" label={wording.controls.check} on={rect} set={setRect} /></Controls>
      <Tasks key={id} items={{
        inv: [{ ask: wording.tasks.inv1.ask, ok: near(a, 1) && near(b, Math.E), why: wording.tasks.inv1.why }, { ask: wording.tasks.inv2.ask, ok: near(a, 2) && near(b, 4), why: wording.tasks.inv2.why }],
        exp: [{ ask: wording.tasks.exp1.ask, ok: near(b, 0) && a <= -2.9, why: wording.tasks.exp1.why }],
        exp2: [{ ask: wording.tasks.item1.ask, ok: near(a, 0) && b > 0.9 && Math.abs(I) < 0.03, why: wording.tasks.item1.why }],
        odd: [{ ask: wording.tasks.odd1.ask, ok: a !== 0 && a !== b && Math.abs(I) < 1e-9 && area > 0.5, why: wording.tasks.odd1.why }],
      }[id] ?? []} />
    </Sim>
  );
}
