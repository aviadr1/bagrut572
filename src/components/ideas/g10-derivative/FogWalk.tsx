import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { fogReply, steep, trail, type FogGuess } from './04-investigation.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/FogWalk.json';

const wording = bindMoment(wordingData, 'g10-derivative/FogWalk', ['yes', 'no', 'unknown'], 0);

/** A walk in fog: only the part that was walked, and the slope under the feet, can be seen. */
export default function FogWalk() {
  const [guess, setGuess] = useState<FogGuess | ''>(''); const [x, setX] = useState(2); const [far, setFar] = useState(2); const m = steep(x), y = trail(x); const w = Math.min(0.55, 2.4 / Math.max(1, Math.abs(m)));
  return (
    <Sim name="FogWalk" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.5, 6.5]} y={[-2, 23]} aspect={0.75} yName="" label={`שביל שנראה עד ${fmt(far)}. במקום ${fmt(x)} הגובה ${fmt(y)} והשיפוע ${fmt(m)}`}>
          <Fn f={trail} from={0} to={far} stroke={C.a} width={3} />
          <Seg a={p(x - w, y - w * m)} b={p(x + w, y + w * m)} stroke={C.b} width={3} />
          <Dot at={p(x, y)} r={6.5} fill={C.c} />
        </Plot></>}>
      <Controls><Slider label="המקום $x$" value={x} min={0} max={6} step={0.25} show={fmt(x)} onChange={(v) => { const s = snap(v, 0.25); setX(s); setFar((f) => Math.max(f, s)); }} /></Controls>
      <Live items={[{ text: `גובה $${fmt(y)}$` }, { text: `שיפוע $${fmt(m)}$`, tone: C.b, strong: true }, { text: m === 0 ? 'שטוח' : m > 0 ? 'עולים' : 'יורדים' }]} />
      <Reply {...fogReply(guess, far >= 5.5)} />
    </Sim>
  );
}
