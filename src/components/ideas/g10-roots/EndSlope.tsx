import { useState } from 'react';
import { C, Dot, Fn, Plot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { endReply, near, slope, type EndGuess } from './03-derivative.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-roots/EndSlope.json';

const wording = bindMoment(wordingData, 'g10-roots/EndSlope', ['zero', 'settle', 'free'], 2);

const STEPS = [0, 1, 2, 3, 4, 5];
const X = (n: number) => (n ? `\\frac1{${4 ** n}}` : '1');
/** The touching point goes to the end of the graph, a quarter of the way each time, and the slope doubles. */
export default function EndSlope() {
  const [guess, setGuess] = useState<EndGuess | ''>(''); const [n, setN] = useState(0); const [seen, see] = useSeen<number>([0]);
  const go = (v: number) => { setN(v); see(v); }; const x = near(n), y = Math.sqrt(x), m = slope(n);
  return (
    <Sim name="EndSlope" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.35, 1.6]} y={[-0.25, 1.4]} aspect={0.85} label={`הגרף של שורש x ומשיק ב־x=${x}, שיפוע ${m}`}>
          <Fn f={Math.sqrt} from={0} stroke={C.a} width={3} /><Fn f={(t) => m * (t - x) + y} from={x - 1.7 / m} to={x + 1.7 / m} stroke={C.b} /><Dot at={p(x, y)} r={6} fill={C.b} />
        </Plot></>}>
      <Controls><Slider label="צעדים אל הקצה" value={n} min={0} max={5} onChange={go} /></Controls>
      <Live items={[{ text: `$x=${X(n)}$`, tone: C.a }, { text: `השיפוע: $${m}$`, tone: C.b, strong: true }]} />
      <Reply {...endReply(guess, seen.includes(5))} />
      <Found caption={wording.caption} head={wording.headers} rows={STEPS.map((v) => ({ key: String(v), cells: [`$${X(v)}$`, `$${slope(v)}$`], seen: seen.includes(v), now: v === n }))} />
    </Sim>
  );
}
