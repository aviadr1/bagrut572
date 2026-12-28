import { useState } from 'react';
import { Arc, C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Check, Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { argDeg, clamp, eq, fmt, near, p, rad } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/ArmsArea.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

/** Two arms of fixed length with a changing angle between them: height and area. */
export default function ArmsArea({ initialAngle = 40, a = 8, b = 5, showMirror = false, max = 180, ...embed }: { initialAngle?: number; a?: number; b?: number; showMirror?: boolean; /** 90 keeps the angle acute */ max?: number } & Embed) {
  const [t, setT] = useState(initialAngle); const [mirror, setMirror] = useState(showMirror);
  const at = (d: number) => p(b * Math.cos(rad(d)), d === 180 ? 0 : b * Math.sin(rad(d))); const B = at(t); const O = p(0, 0); const A = p(a, 0); const h = B.y; const S = (a * h) / 2; const out = B.x < 0 && B.x > -0.87 * b; // beyond the vertex the free side is on the left
  const turn = (d: number) => setT(clamp(Math.round(d), 0, max));
  return (
    <Sim embed={embed} name="ArmsArea" title={wording.opening.title} ask={fillSim(wording.opening.ask, a, b)}
      stage={
        <Plot x={[-b - 0.9, a + 0.9]} y={[-1.6, b + 1.2]} aspect={(b + 2.8) / (a + b + 1.8)} axes={false} grid={false} label={fillSim(wording.diagram.plot, a, b, t)}>
          <Seg a={p(-b - 0.9, 0)} b={p(a + 0.9, 0)} stroke={C.muted} width={1} dash="3 5" />
          {mirror && t !== 90 && <Poly pts={[O, A, at(180 - t)]} close stroke={C.e} dash="6 5" />}
          <Poly pts={[O, A, B]} close stroke={C.a} width={2} fill={C.a} fillOpacity={0.16} />
          <Seg a={O} b={A} stroke={C.a} width={3.5} /><Seg a={O} b={B} stroke={C.c} width={3.5} />
          {t > 0 && t < 180 && <Seg a={B} b={p(B.x, 0)} stroke={C.b} width={2.5} dash="6 5" />}
          <Arc at={O} rpx={24} a={0} b={t} stroke={C.d} />
          <Label at={p(a / 2, 0)} text={String(a)} anchor="middle" dx={0} dy={22} fill={C.a} />
          {h > 1 && <Label at={p(B.x, h / 2)} text={fmt(h)} anchor={out ? 'end' : 'start'} dx={out ? -9 : 9} dy={5} fill={C.b} />}
          <Handle at={B} k="זרוע" name={wording.diagram.handle} color={C.c} valueText={fillSim(wording.readouts.valueText, t)} onMove={(q) => turn(q.y <= 0 ? (q.x > 0 ? 0 : 180) : argDeg(q)!)} onArrow={(dx, dy) => turn(t - dx + dy)} />
        </Plot>
      }>
      <Readout lines={[
        fillSim(wording.readouts.line, a, b, t, eq(h)),
        fillSim(wording.readouts.line2, a, b, t, eq(S)),
        mirror && t !== 90 && fillSim(wording.readouts.line3, t, 180 - t, fmt(h)),
      ]} />
      <Controls>
        <Slider k="angle" label={wording.controls.slider} value={t} min={0} max={max} onChange={turn} show={`${t}^\\circ`} />
        {max > 90 && <Check k="mirror" label={wording.controls.check} on={mirror} set={setMirror} />}
      </Controls>
      <Tasks items={[
        { ask: wording.tasks.item1.ask, ok: t === 90, why: fillSim(wording.tasks.item1.why, fmt((a * b) / 2)) },
        { ask: wording.tasks.item2.ask, ok: near(h, b / 2), why: max > 90 ? wording.tasks.item2.why : wording.tasks.item2.why2 },
      ]} />
    </Sim>
  );
}
