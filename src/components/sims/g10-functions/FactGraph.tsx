import { useState } from 'react';
import { C, Handle, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Pick, Readout, Row, Sim, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, p } from '../../../lib/plot/math';
import { FACTS, XS, type FactSet } from './facts';
import wording from '../../../data/sim-copy/FactGraph.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

/** Draw a graph by hand: five corners move up and down until every fact on the list holds. */
export default function FactGraph({ initial = 'one', initialY, ...embed }: { initial?: FactSet; initialY?: number[] } & Embed) {
  const [set, setSet] = useState<FactSet>(initial); const [ys, setYs] = useState<number[]>(initialY ?? [0, 0, 0, 0, 0]); const F = FACTS[set]; const res = F.list.map((q) => q.ok(ys));
  const move = (i: number, y: number) => setYs((s) => s.map((v, n) => (n === i ? clamp(Math.round(y), -4, 4) : v)));
  return (
    <Sim embed={embed} name="FactGraph" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-5, 5]} label={fillSim(wording.diagram.plot, XS.map((x, i) => `(${x},${ys[i]})`).join(' '))}>
          <Poly pts={XS.map((x, i) => p(x, ys[i]!))} stroke={C.a} width={3} />
          {XS.map((x, i) => <Handle key={x} at={p(x, ys[i]!)} name={fillSim(wording.diagram.handle, x)} k={`p${i}`} color={C.a} valueText={fillSim(wording.readouts.valueText, ys[i])} onMove={(q) => move(i, q.y)} onArrow={(_, dy) => move(i, ys[i]! + dy)} />)}
        </Plot>
      }>
      <Pick k="set" label={wording.controls.pick} value={set} onChange={(v) => { setSet(v); setYs([0, 0, 0, 0, 0]); }} options={[['one', wording.controls.pick2], ['two', wording.controls.pick3], ['three', wording.controls.pick4]]} />
      <Readout lines={F.list.map((q, i) => `${res[i] ? '✓' : '○'} ${q.text}`)} />
      <Controls><Row k="reset"><Btn onClick={() => setYs([0, 0, 0, 0, 0])}>{wording.controls.button}</Btn></Row></Controls>
      <Tasks key={set} items={[{ ask: wording.tasks.item1.ask, ok: res.every(Boolean), why: F.why }]} />
    </Sim>
  );
}
