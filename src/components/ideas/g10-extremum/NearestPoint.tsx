import { useState } from 'react';
import { C, Dot, Fn, Label, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { A, d, d2, nearReply, SPOTS, type NearGuess } from './04-with-roots.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-extremum/NearestPoint.json';

const wording = bindMoment(wordingData, 'g10-extremum/NearestPoint', ['start', 'left', 'above'], 3);

/** The point of y = √x that is closest to A: the distance and its square are smallest at the same x. */
export default function NearestPoint() {
  const [guess, setGuess] = useState<NearGuess | ''>(''); const [x, setX] = useState(4); const [seen, see] = useSeen<number>([4]);
  return (
    <Sim name="NearestPoint" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.7, 5.9]} aspect={0.9} label={`הגרף של שורש x והנקודה A, מרחק ${fmt(d(x))}`}>
          <Ring at={p(A, 0)} r={d(x)} stroke={C.b} width={2} fill={C.b} fillOpacity={0.1} /><Fn f={Math.sqrt} from={0} stroke={C.a} />
          <Seg a={p(A, 0)} b={p(x, Math.sqrt(x))} stroke={C.b} width={3} />
          <Dot at={p(A, 0)} r={6} fill={C.c} /><Dot at={p(x, Math.sqrt(x))} r={7} fill={C.b} /><Label at={p(A, 0)} text="A" dx={4} dy={28} fill={C.c} size={18} />
        </Plot></>}>
      <Controls><Slider label="$x$ של הנקודה" value={x} min={0} max={4} step={0.5} show={fmt(x)} onChange={(v) => { setX(v); see(v); }} /></Controls>
      <Live items={[{ text: `מרחק $${fmt(d(x))}$`, tone: C.b, strong: true }, { text: `ריבוע המרחק $${fmt(d2(x))}$` }]} />
      <Reply {...nearReply(guess, seen.includes(2) && seen.includes(0))} />
      <Found caption={wording.caption} head={wording.headers} rows={SPOTS.map((v) => ({ key: String(v), seen: seen.includes(v), now: v === x, cells: [`$${v}$`, `$${fmt(d(v))}$`, `$${fmt(d2(v))}$`] }))} />
    </Sim>
  );
}
