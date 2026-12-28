import { useState } from 'react';
import { Arc, C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { abs, argDeg, clamp, eq, fmt, near, p, rad, snap } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/RightTriangleLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

/** A right triangle whose angle and size change separately. show="ratio": only "opposite over hypotenuse", before it has a name. */
export default function RightTriangleLab({ initialAngle = 40, initialSize = 6, show = 'all', ...embed }: { initialAngle?: number; initialSize?: number; show?: 'ratio' | 'all' } & Embed) {
  const [a, setA] = useState(initialAngle); const [c, setC] = useState(initialSize); const early = show === 'ratio';
  const x = c * Math.cos(rad(a)); const y = c * Math.sin(rad(a)); const B = p(x, y); const O = p(0, 0); const F = p(x, 0); const k = Math.min(0.4, y / 2, x / 2);
  const turn = (d: number) => setA(clamp(Math.round(d), 5, 85)); const grow = (v: number) => setC(clamp(snap(v, 0.5), 2, 10));
  return (
    <Sim embed={{ ...(early ? { lines: [1, 2] } : {}), ...embed }} name="RightTriangleLab" title={wording.opening.title} ask={early ? wording.opening.ask : wording.opening.ask2}
      stage={
        <Plot x={[-1, 11]} y={[-1.4, 10.6]} aspect={1} axes={false} grid={false} label={fillSim(wording.diagram.plot, a, fmt(c))}>
          <Poly pts={[O, F, B]} close stroke="none" fill={C.a} fillOpacity={0.1} />
          <Seg a={O} b={F} stroke={C.c} width={3.5} /><Seg a={F} b={B} stroke={C.b} width={3.5} /><Seg a={O} b={B} stroke={C.a} width={3} />
          <Poly pts={[p(x - k, 0), p(x - k, k), p(x, k)]} stroke={C.muted} width={1.5} />
          <Arc at={O} rpx={26} a={0} b={a} stroke={C.d} />
          <Label at={p(x / 2, 0)} text={fmt(x)} anchor="middle" dx={0} dy={22} fill={C.c} />
          <Label at={p(x, y / 2)} text={fmt(y)} dx={10} dy={5} fill={C.b} />
          <Label at={p(x / 2, y / 2)} text={fmt(c)} anchor="end" dx={-10} dy={-8} fill={C.a} />
          <Handle at={B} name="B" label="B" ldy={-14} color={C.a} valueText={fillSim(wording.readouts.valueText, a, fmt(c))} onMove={(q) => { turn(argDeg(p(Math.max(q.x, 0.01), Math.max(q.y, 0)))!); grow(abs(q)); }} onArrow={(dx, dy) => { if (dy) turn(a + dy); if (dx) grow(c + dx * 0.5); }} />
        </Plot>
      }>
      <Readout lines={[
        fillSim(wording.readouts.line, fmt(y), fmt(x), fmt(c)),
        early ? fillSim(wording.readouts.line2, fmt(y), fmt(c), eq(y / c, 3)) : `$\\sin${a}^\\circ=\\dfrac{${fmt(y)}}{${fmt(c)}} ${eq(y / c, 3)}$`,
        `$\\cos${a}^\\circ=\\dfrac{${fmt(x)}}{${fmt(c)}} ${eq(x / c, 3)}$`,
        `$\\tan${a}^\\circ=\\dfrac{${fmt(y)}}{${fmt(x)}} ${eq(y / x, 3)}$`,
      ]} />
      <Controls>
        <Slider k="angle" label={wording.controls.slider} value={a} min={5} max={85} onChange={turn} show={`${a}^\\circ`} />
        <Slider k="size" label={wording.controls.slider2} value={c} min={2} max={10} step={0.5} onChange={grow} show={fmt(c)} />
      </Controls>
      <Tasks key={show} items={early ? [
        { ask: wording.tasks.item1.ask, ok: near(y / c, 0.5), why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: c === 10 && Math.abs(y - 5) < 0.02, why: wording.tasks.item2.why },
      ] : [
        { ask: wording.tasks.item3.ask, ok: near(y / x, 1), why: wording.tasks.item3.why },
        { ask: wording.tasks.item4.ask, ok: a === 70, why: wording.tasks.item4.why },
        { ask: wording.tasks.item5.ask, ok: c === 8 && near(x, 4), why: wording.tasks.item5.why },
      ]} />
    </Sim>
  );
}
