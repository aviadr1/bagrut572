import { useState } from 'react';
import { C, Dot, Fill, Fn, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { END, farReply, speed, way, type FarGuess } from './05-derivative-graph.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/FarBoat.json';

const wording = bindMoment(wordingData, 'g10-derivative/FarBoat', ['two', 'four', 'five'], 0);

/** The whole speed graph is given; the distance graph is drawn only as the clock runs. */
export default function FarBoat() {
  const [guess, setGuess] = useState<FarGuess | ''>(''); const [t, setT] = useState(0); const [far, setFar] = useState(0); const v = speed(t);
  return (
    <Sim name="FarBoat" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.4, 5.6]} y={[-6, 5.4]} aspect={0.5} xName="t" yName="" label={`גרף המהירות. בשעה ${fmt(t)} המהירות ${fmt(v)}`}>
          <Fill f={speed} a={0} b={Math.min(t, 4)} fill={C.c} opacity={0.25} />{t > 4 && <Fill f={speed} a={4} b={t} fill={C.d} opacity={0.25} />}
          <Fn f={speed} from={0} to={END} stroke={C.b} width={3} /><Seg a={p(t, 0)} b={p(t, v)} stroke={C.fg} width={3} /><Dot at={p(t, v)} r={6} fill={C.b} />
          <Label at={p(5.6, 5.4)} text="מהירות" anchor="end" dx={-8} dy={20} size={15} fill={C.b} />
        </Plot>
        <Plot x={[-0.4, 5.6]} y={[-1.5, 13]} aspect={0.5} xName="t" yName="" label={`גרף המרחק עד שעה ${fmt(far)}. בשעה ${fmt(t)} המרחק ${fmt(way(t))}`}>
          {far > 0 && <Fn f={way} from={0} to={far} stroke={C.a} width={3} />}<Dot at={p(t, way(t))} r={6} fill={C.a} />
          <Label at={p(5.6, 13)} text="מרחק" anchor="end" dx={-8} dy={20} size={15} fill={C.a} />
        </Plot></>}>
      <Controls><Slider label="השעון $t$" value={t} min={0} max={END} step={0.25} show={fmt(t)} onChange={(w) => { const s = snap(w, 0.25); setT(s); setFar((f) => Math.max(f, s)); }} /></Controls>
      <Live items={[{ text: `מהירות $${fmt(v)}$`, tone: C.b }, { text: `מרחק $${fmt(way(t))}$`, tone: C.a, strong: true }, { text: v === 0 ? (t === 0 ? 'עומדים' : 'מסתובבים') : v > 0 ? 'מתרחקים' : 'חוזרים' }]} />
      <Reply {...farReply(guess, far >= END)} />
    </Sim>
  );
}
