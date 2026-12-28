import { useState } from 'react';
import { C, Dot, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { p } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/BoxDraw.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

type Ball = 'red' | 'blue';
const he = { red: wording.readouts.red, blue: wording.readouts.blue };
/** The box before and after the first ball is taken out, with or without return. */
export default function BoxDraw({ initialRed = 3, initialBlue = 2, initialBack = 'out', initialFirst = 'red', ...embed }: { initialRed?: number; initialBlue?: number; initialBack?: 'in' | 'out'; initialFirst?: Ball } & Embed) {
  const [red, setRed] = useState(initialRed); const [blue, setBlue] = useState(initialBlue); const [back, setBack] = useState<'in' | 'out'>(initialBack); const [first, setFirst] = useState<Ball>(initialFirst);
  const n = red + blue, has = first === 'red' ? red : blue, gone = back === 'out' ? 1 : 0, r2 = red - (first === 'red' ? gone : 0), b2 = blue - (first === 'blue' ? gone : 0), n2 = n - gone;
  const balls = (cx: number, r: number, b: number, hole: boolean) => { const all = [...Array(r).fill('red'), ...Array(b).fill('blue'), ...(hole ? ['hole'] : [])] as string[]; return all.map((c, i) => <Dot key={`${cx}${i}`} at={p(cx + 1.35 - (i % 4) * 0.9, 1 + Math.floor(i / 4) * 0.95)} r={12} fill={c === 'red' ? 'var(--bad)' : c === 'blue' ? 'var(--info)' : C.muted} hollow={c === 'hole'} />); };
  return (
    <Sim embed={embed} name="BoxDraw" title={wording.opening.title} ask={wording.opening.ask}
      stage={<Plot x={[0, 10]} y={[-1, 5.6]} aspect={0.62} axes={false} grid={false} label={fillSim(wording.diagram.plot, red, blue, he[first], r2, b2)}>
        {[7.4, 2.6].map((x) => <Poly key={x} close pts={[p(x - 2.1, 0.3), p(x + 2.1, 0.3), p(x + 2.1, 4.6), p(x - 2.1, 4.6)]} stroke={C.muted} />)}
        {balls(7.4, red, blue, false)}{balls(2.6, r2, b2, gone === 1)}
        <Label at={p(7.4, 5.05)} text={wording.readouts.text} anchor="middle" dx={0} dy={2} /><Label at={p(2.6, 5.05)} text={wording.readouts.text2} anchor="middle" dx={0} dy={2} />
        <Label at={p(7.4, -0.4)} text={String(n)} anchor="middle" dx={0} dy={4} size={18} /><Label at={p(2.6, -0.4)} text={String(n2)} anchor="middle" dx={0} dy={4} size={18} />
      </Plot>}>
      <Readout lines={[
        fillSim(wording.readouts.line, he[first], has, n), fillSim(wording.readouts.line2, he[first], r2, n2), fillSim(wording.readouts.line3, he[first], b2, n2),
        fillSim(wording.readouts.line4, first === 'red' ? wording.readouts.line5 : wording.readouts.line6, has, n, first === 'red' ? r2 : b2, n2, has * (first === 'red' ? r2 : b2), n * n2),
      ]} />
      <Controls>
        <Pick k="back" options={[['out', wording.controls.pick], ['in', wording.controls.pick2]] as const} value={back} onChange={setBack} />
        <Pick k="first" label={wording.controls.pick3} options={[['red', wording.controls.pick4], ['blue', wording.controls.pick5]] as const} value={first} onChange={setFirst} />
        <Slider k="red" label={wording.controls.slider} value={red} min={1} max={8} onChange={setRed} /><Slider k="blue" label={wording.controls.slider2} value={blue} min={1} max={8} onChange={setBlue} />
      </Controls>
      <Tasks items={[
        { ask: wording.tasks.item1.ask, ok: back === 'out' && first === 'blue', why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: back === 'out' && first === 'red' && red - 1 === blue, why: wording.tasks.item2.why },
      ]} />
    </Sim>
  );
}
