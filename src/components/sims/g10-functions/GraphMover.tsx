import { useMemo, useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot } from '../../../lib/plot/Plot';
import { Btn, Check, Controls, Pick, Readout, Row, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { ID, sameGraph, transform, type Trans } from '../../../lib/plot/functions';
import { explicit, extrema, GOALS, GRAPHS, inF, trans, words, zeros, type Base, type Goal } from './graph-mover';
import wording from '../../../data/sim-copy/GraphMover.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

/** Shift, reflect, stretch and fold a graph by hand. `goal` replaces the built-in target; `showExtrema` marks the extrema of the moved graph. */
export default function GraphMover({ initial = 'cubic', initialT, initialGoal = 1, showGoal = true, goal: own, showExtrema = true, ...embed }: { initial?: Base; initialT?: Partial<Trans>; initialGoal?: number; showGoal?: boolean; goal?: Goal; showExtrema?: boolean } & Embed) {
  const [b, setB] = useState<Base>(initial); const [t, setT] = useState<Trans>({ ...ID, ...initialT }); const [gi, setGi] = useState(clamp(initialGoal - 1, 0, GOALS[initial].length - 1));
  const G = GRAPHS[b]; const goal = own ?? GOALS[b][gi]!; const g = transform(G.f, t); const target = transform(G.f, trans(goal.t)); const ok = useMemo(() => sameGraph(g, target), [b, t, gi]);
  const has = (k: string) => !embed.controls || embed.controls.includes(k); const s = t.flip ? -1 : 1; const up = (o: Partial<Trans>) => setT({ ...t, ...o });
  const move = (h: number, k: number) => up({ h: has('h') ? clamp(snap(h, 0.5), -4, 4) : t.h, k: has('k') ? clamp(snap(k, 0.5), -5, 5) : t.k });
  const y0 = t.a * G.anchor[1] + t.k; const at = p(t.h + s * G.anchor[0], t.abs === 'out' ? Math.abs(y0) : y0); const ext = extrema(b, t); const z = zeros(b, t); const form = explicit(b, t);
  const list = (v: number[]) => v.map((n) => fmt(n)).join(',\\;');
  return (
    // Without a shift there is nothing the point could do, so it is not offered.
    <Sim embed={has('h') || has('k') ? embed : { ...embed, move: [] }} name="GraphMover" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-7, 7]} label={fillSim(wording.diagram.plot, words(t).replace(/\$/g, ''))}>
          <Fn f={G.f} stroke={C.muted} width={2} opacity={0.75} />
          {showGoal && <Fn f={target} stroke={C.b} width={5} dash="2 9" />}
          {t.abs === 'out' && <Fn f={transform(G.f, t, true)} stroke={C.a} width={1.5} dash="4 4" opacity={0.6} />}
          <Fn f={g} stroke={C.a} width={3} />
          {G.dom && G.dom.map((e) => <Dot key={e} at={p(t.h + s * e, g(t.h + s * e))} r={4} fill={C.a} />)}
          {showExtrema && ext.map((m) => <Dot key={m.x} at={p(m.x, m.y)} r={5} fill={m.kind === 'max' ? C.d : C.c} />)}
          <Handle at={at} name={wording.diagram.handle} k="graph" color={C.a} r={9} onMove={(q) => { const y = t.abs === 'out' && y0 < 0 ? -q.y : q.y; move(q.x - s * G.anchor[0], y - t.a * G.anchor[1]); }} onArrow={(dx, dy) => move(t.h + dx * 0.5, t.k + dy * 0.5)} />
          {showGoal && ok && <Label at={p(-7, 7)} text={wording.readouts.text} dx={12} dy={24} fill={C.c} />}
        </Plot>
      }>
      <Pick k="f" label={wording.controls.pick} value={b} onChange={(v) => { setB(v); setT(ID); setGi(0); }} options={[['cubic', '$x^3-3x$'], ['square', '$x^2$'], ['bowl', '$x^2-4$'], ['zigzag', wording.controls.pick2]]} />
      <Readout lines={[
        `$g(x)=${inF(t)}$`, form && fillSim(wording.readouts.line, form), words(t),
        z === null ? wording.readouts.line2 : z.length ? fillSim(wording.readouts.line3, list(z)) : wording.readouts.line4,
        ext.length > 0 && fillSim(wording.readouts.line5, ext.map((m) => `${m.kind === 'max' ? wording.readouts.line6 : wording.readouts.line7} $(${fmt(m.x)},${fmt(m.y)})$`).join(', ')),
      ]} />
      <Controls>
        <Slider k="k" label={wording.controls.slider} value={t.k} min={-5} max={5} step={0.5} onChange={(k) => up({ k })} show={fmt(t.k)} /><Slider k="h" label={wording.controls.slider2} value={t.h} min={-4} max={4} step={0.5} onChange={(h) => up({ h })} show={fmt(t.h)} />
        <Slider k="a" label={wording.controls.slider3} value={t.a} min={-3} max={3} step={0.5} onChange={(a) => up({ a })} show={fmt(t.a)} />
        <Check k="flip" label={wording.controls.check} on={t.flip} set={(flip) => up({ flip })} /><Check k="abs" label={wording.controls.check2} on={t.abs === 'out'} set={(v) => up({ abs: v ? 'out' : 'none' })} />
        <Row k="reset"><Btn onClick={() => setT({ ...ID, ...initialT })}>{wording.controls.button}</Btn>{!own && showGoal ? <Btn onClick={() => { setGi((gi + 1) % GOALS[b].length); setT(ID); }}>{wording.controls.button2}</Btn> : null}</Row>
      </Controls>
      {showGoal ? <Tasks key={`${b}${gi}`} items={[{ ask: own ? wording.tasks.item1.ask : fillSim(wording.tasks.item1.ask2, gi + 1, GOALS[b].length), ok, why: goal.why }]} /> : null}
    </Sim>
  );
}
