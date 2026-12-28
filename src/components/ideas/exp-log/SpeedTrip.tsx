import { useState } from 'react';
import { C, Dot, Fill, Fn, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { usePlay } from '../../../lib/plot/hooks';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { away, speed, STOPS, tripReply, type TripGuess } from './05-derivative-graphs.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/SpeedTrip.json';

const wording = bindMoment(wordingData, 'exp-log/SpeedTrip', ['t3', 't6', 't10'], 3);

const ROAD = 37;
/** The graph is the speed; the road above it shows where the car is. */
export default function SpeedTrip() {
  const [guess, setGuess] = useState<TripGuess | ''>(''); const [t, setT] = useState(0); const [seen, see] = useSeen<number>([0]);
  const go = (v: number) => { const s = snap(v, 0.1); setT(s); see(s); }; const { play } = usePlay(go); const v = speed(t); const d = away(t); const still = Math.abs(v) < 0.05;
  return (
    <Sim name="SpeedTrip" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-1, 11]} y={[-17, 46]} aspect={0.8} xName="t" yName="" label={`בזמן ${fmt(t)} המהירות ${fmt(v, 1)} מטר לשנייה והמרחק מהבית ${fmt(d, 0)} מטר`}>
          <Seg a={p(0.6, ROAD - 2)} b={p(10.6, ROAD - 2)} stroke={C.muted} width={3} />
          <Dot at={p(0.6, ROAD - 2)} r={5} fill={C.fg} /><Label at={p(0.6, ROAD - 2)} text="בית" anchor="middle" dx={0} dy={22} size={15} />
          <Dot at={p(0.6 + d / 10, ROAD - 2)} r={9} fill={C.b} /><Label at={p(0.6 + d / 10, ROAD - 2)} text={fmt(d, 0)} anchor="middle" dx={0} dy={-15} fill={C.b} size={17} />
          <Fill f={speed} a={0} b={Math.min(t, 6)} fill={C.c} opacity={0.35} /><Fill f={speed} a={6} b={t} fill={C.d} opacity={0.35} />
          <Fn f={speed} from={0} to={10} stroke={C.a} />
          <Seg a={p(t, 0)} b={p(t, v)} stroke={C.fg} width={2} /><Dot at={p(t, v)} r={6} fill={C.a} />
        </Plot></>}>
      <Controls>
        <Slider label="הזמן $t$" value={t} min={0} max={10} step={0.1} show={fmt(t)} onChange={go} />
        <Row><Btn primary onClick={() => play(0, 10, 7000)}>סעו</Btn></Row>
      </Controls>
      <Live items={[{ text: `מהירות $${fmt(v, 1)}$`, tone: C.a }, { text: `מרחק מהבית $${fmt(d, 0)}$ מטר`, tone: C.b, strong: true }, { text: t === 0 ? 'יוצאים לדרך' : still ? 'רגע של עצירה' : v > 0 ? 'מתרחקים' : 'חוזרים' }]} />
      <Reply {...tripReply(guess, seen.includes(10))} />
      <Found caption={wording.caption} head={wording.headers} rows={STOPS.map((s) => ({ key: String(s), cells: [`$${s}$`, `$${fmt(speed(s), 1)}$`, `$${fmt(away(s), 0)}$`], seen: seen.includes(s), now: s === t }))} />
    </Sim>
  );
}
