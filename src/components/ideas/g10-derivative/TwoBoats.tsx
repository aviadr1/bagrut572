import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { END, pairReply, second, speed, way, type PairGuess } from './05-derivative-graph.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/TwoBoats.json';

const wording = bindMoment(wordingData, 'g10-derivative/TwoBoats', ['same', 'gap', 'grows'], 0);

/** Two boats with the same speed all the time and different starting places: the tangents stay parallel. */
export default function TwoBoats() {
  const [guess, setGuess] = useState<PairGuess | ''>(''); const [t, setT] = useState(0); const [gap, setGap] = useState(3); const [full, setFull] = useState(false); const m = speed(t), w = 0.55 / Math.max(1, Math.abs(m) / 2);
  return (
    <Sim name="TwoBoats" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.4, 5.6]} y={[-1.5, 18]} aspect={0.75} xName="t" yName="" label={`שני גרפים של מרחק. בשעה ${fmt(t)} ההפרש ביניהם ${fmt(gap)}`}>
          <Fn f={way} from={0} to={END} stroke={C.a} width={2.75} /><Fn f={(s) => second(s, gap)} from={0} to={END} stroke={C.d} width={2.75} />
          <Seg a={p(t, way(t))} b={p(t, second(t, gap))} stroke={C.fg} width={1.75} dash="4 4" />
          {[way(t), second(t, gap)].map((y, i) => <Seg key={i} a={p(t - w, y - w * m)} b={p(t + w, y + w * m)} stroke={C.b} width={3} />)}
          <Dot at={p(t, way(t))} r={6} fill={C.a} /><Dot at={p(t, second(t, gap))} r={6} fill={C.d} />
        </Plot></>}>
      <Controls>
        <Slider label="השעון $t$" value={t} min={0} max={END} step={0.25} show={fmt(t)} onChange={(v) => { const s = snap(v, 0.25); setT(s); if (s >= END) setFull(true); }} />
        <Slider label="ההפרש בהתחלה" value={gap} min={1} max={6} step={0.5} show={fmt(gap)} onChange={(v) => setGap(snap(v, 0.5))} />
      </Controls>
      <Live items={[{ text: `המהירות של שתיהן $${fmt(m)}$`, tone: C.b }, { text: `ההפרש עכשיו $${fmt(second(t, gap) - way(t))}$`, strong: true }]} />
      <Reply {...pairReply(guess, full)} />
    </Sim>
  );
}
