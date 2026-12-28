import { useState } from 'react';
import { C, Dot, Fn, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { fillReply, height, radius, VESSELS, type FillGuess, type Vessel } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-functions/FillVase.json';

const wording = bindMoment(wordingData, 'g10-functions/FillVase', ['line', 'slows', 'speeds'], 0);

const MID = -5.2;
/** The opener: a vessel fills at a steady rate, and the graph of the height shows its shape. */
export default function FillVase() {
  const [guess, setGuess] = useState<FillGuess | ''>(''); const [v, setV] = useState<Vessel>('bowl'); const [t, setT] = useState(1); const [full, setFull] = useState(false); const h = height(v, t);
  const go = (n: number) => { setT(n); if (v === 'bowl' && n === 10) setFull(true); }; const reply = fillReply(guess, full); const cut = (y: number) => [p(MID - radius(v, y), y), p(MID + radius(v, y), y)] as const; const [bl, br] = cut(0), [tl, tr] = cut(10), [wl, wr] = cut(h);
  return (
    <Sim name="FillVase" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-10, 11.5]} y={[-1.4, 11.4]} aspect={0.7} grid={false} axes={false} label={`כלי ${VESSELS[v].name}, אחרי ${fmt(t)} דקות המים בגובה ${fmt(h)}`}>
          <Poly pts={[bl, br, wr, wl]} close stroke="none" fill={C.a} fillOpacity={0.35} /><Poly pts={[tl, bl, br, tr]} stroke={C.fg} width={3} />
          <Seg a={p(0, 0)} b={p(11, 0)} stroke={C.fg} width={1.5} /><Seg a={p(0, 0)} b={p(0, 11)} stroke={C.fg} width={1.5} />
          <Fn f={(x) => height(v, x)} from={0} to={t} stroke={C.a} width={3.5} /><Seg a={wr} b={p(t, h)} stroke={C.b} width={1.5} dash="4 4" /><Dot at={p(t, h)} r={7} fill={C.b} />
        </Plot></>}>
      <Pick label="הכלי:" value={v} onChange={(n) => { setV(n); setT(0); }} options={(Object.keys(VESSELS) as Vessel[]).map((k) => [k, VESSELS[k].name] as const)} />
      <Controls><Slider label="הזמן, בדקות" value={t} min={0} max={10} step={0.5} show={fmt(t)} onChange={go} /></Controls>
      <Live items={[{ text: `אחרי $${fmt(t)}$ דקות` }, { text: `גובה המים: $${fmt(h, 1)}$`, tone: C.a, strong: true }]} />
      <Reply {...reply} />
    </Sim>
  );
}
