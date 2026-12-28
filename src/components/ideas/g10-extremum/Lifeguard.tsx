import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { ALONG, OUT, RUNS, swim, swimReply, time, type SwimGuess } from './04-with-roots.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-extremum/Lifeguard.json';

const wording = bindMoment(wordingData, 'g10-extremum/Lifeguard', ['straight', 'between', 'full'], 3);

/** Running is faster than swimming. Where should the lifeguard enter the water? */
export default function Lifeguard() {
  const [guess, setGuess] = useState<SwimGuess | ''>(''); const [run, setRun] = useState(0); const [seen, see] = useSeen<number>([0]); const y = ALONG - run;
  return (
    <Sim name="Lifeguard" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-2, 23]} y={[-4, 16]} aspect={0.8} axes={false} grid={false} label={`ריצה ${fmt(run)} מטר ושחייה ${fmt(swim(y))} מטר, זמן ${fmt(time(y))} שניות`}>
          <Poly pts={[p(-2, 0), p(23, 0), p(23, 16), p(-2, 16)]} close stroke="none" fill={C.a} fillOpacity={0.14} />
          <Seg a={p(-2, 0)} b={p(23, 0)} stroke={C.a} width={1.5} /><Seg a={p(ALONG, 0)} b={p(ALONG, OUT)} stroke={C.muted} width={1.5} dash="4 5" />
          {run > 0 && <Seg a={p(0, 0)} b={p(run, 0)} stroke={C.c} width={5} />}<Seg a={p(run, 0)} b={p(ALONG, OUT)} stroke={C.b} width={4} />
          <Dot at={p(0, 0)} r={7} fill={C.c} /><Dot at={p(ALONG, OUT)} r={7} fill={C.d} /><Dot at={p(run, 0)} r={5} fill={C.fg} />
          <Label at={p(0, 0)} text="מציל" dx={-6} dy={24} fill={C.c} /><Label at={p(ALONG, OUT)} text="שחיין" dx={0} dy={-14} anchor="middle" fill={C.d} />
        </Plot></>}>
      <Controls><Slider label="ריצה על החול, במטרים" value={run} min={0} max={20} onChange={(v) => { setRun(v); see(v); }} /></Controls>
      <Live items={[{ text: `זמן $${fmt(time(y))}$ שניות`, strong: true }, { text: `ריצה $${run}$ מ׳`, tone: C.c }, { text: `שחייה $${fmt(swim(y))}$ מ׳`, tone: C.b }]} />
      <Reply {...swimReply(guess, seen.some((v) => v >= 9 && v <= 13) && seen.includes(20))} />
      <Found caption={wording.caption} head={wording.headers} rows={RUNS.map((v) => ({ key: String(v), seen: seen.includes(v), now: v === run, cells: [`$${v}$`, `$${fmt(swim(ALONG - v))}$`, `$${fmt(time(ALONG - v))}$`] }))} />
    </Sim>
  );
}
