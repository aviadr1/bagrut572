import { useState } from 'react';
import { C, Dot, Fn, Plot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { height, MARKS, slope, trailReply, type TrailGuess } from './04-investigation.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-roots/HikeTrail.json';

const wording = bindMoment(wordingData, 'g10-roots/HikeTrail', ['one', 'two', 'three'], 3);

const NAME: Record<number, string> = { 0: 'התחלה', 4: 'עמק', 9: 'סוף' };
const steep = (x: number) => (x === 0 ? 'אין' : `$${fmt(slope(x))}$`);
/** A trail with a start, a valley and an end: three extrema, one zero of the derivative. */
export default function HikeTrail() {
  const [guess, setGuess] = useState<TrailGuess | ''>(''); const [x, setX] = useState(2); const [seen, see] = useSeen<number>([2]);
  const go = (v: number) => { setX(v); see(v); };
  return (
    <Sim name="HikeTrail" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-1, 10]} y={[-0.7, 4.9]} aspect={0.65} label={`שביל שיורד מגובה 4 אל 0 ועולה עד 1. ב־x=${x} הגובה ${fmt(height(x))}`}>
          <Fn f={height} from={0} to={9} stroke={C.a} width={3.5} />
          {MARKS.filter((v) => seen.includes(v)).map((v) => <Dot key={v} at={p(v, height(v))} r={5} fill={C.d} />)}
          <Dot at={p(x, height(x))} r={7} fill={C.b} />
        </Plot></>}>
      <Controls><Slider label="המקום בשביל, $x$" value={x} min={0} max={9} onChange={go} /></Controls>
      <Live items={[{ text: `הגובה: $${fmt(height(x))}$`, tone: C.a, strong: true }, { text: `השיפוע: ${steep(x)}`, tone: C.b }]} />
      <Reply {...trailReply(guess, MARKS.every((v) => seen.includes(v)))} />
      <Found caption={wording.caption} head={wording.headers} rows={MARKS.map((v) => ({ key: String(v), cells: [NAME[v]!, `$${height(v)}$`, steep(v)], seen: seen.includes(v), now: v === x }))} />
    </Sim>
  );
}
