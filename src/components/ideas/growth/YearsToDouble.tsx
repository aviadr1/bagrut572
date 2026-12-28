import { useState } from 'react';
import { C, Dot, Fn, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { doubleReply, doubling, RATES, type DoubleGuess } from './01-models.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/growth/YearsToDouble.json';

const wording = bindMoment(wordingData, 'growth/YearsToDouble', ['y7', 'y10', 'y14'], 3);

/** Change the yearly percent and watch rate times years stay near 70. */
export default function YearsToDouble() {
  const [guess, setGuess] = useState<DoubleGuess | ''>(''); const [r, setR] = useState(2); const [seen, see] = useSeen<number>([2]); const go = (v: number) => { setR(v); see(v); }; const T = doubling(r); const f = (t: number) => (1 + r / 100) ** t;
  return (
    <Sim name="YearsToDouble" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-3, 76]} y={[-0.25, 2.6]} aspect={0.7} xName="" yName="" label={`בריבית ${r} אחוז הכסף מוכפל אחרי ${fmt(T, 1)} שנים`}>
          <Seg a={p(0, 2)} b={p(76, 2)} stroke={C.muted} width={1.25} dash="5 5" />
          <Fn f={f} from={0} to={76} stroke={C.a} />
          <Seg a={p(T, 0)} b={p(T, 2)} stroke={C.b} width={2.5} /><Dot at={p(T, 2)} r={6} fill={C.b} />
          <Label at={p(T, 0.75)} text={fmt(T, 1)} dx={9} dy={5} fill={C.b} size={17} />
          <Label at={p(76, 0)} text="שנים" anchor="end" dx={-4} dy={-8} fill={C.muted} size={15} />
        </Plot></>}>
      <Controls><Slider label="ריבית שנתית" value={r} min={1} max={20} show={`${r}\\%`} onChange={go} /></Controls>
      <Live items={[{ text: `$${fmt(T, 1)}$ שנים`, tone: C.b }, { text: `ריבית כפול שנים: $${fmt(r * T, 0)}$`, strong: true }]} />
      <Reply {...doubleReply(guess, seen.includes(7))} />
      <Found caption={wording.caption} head={wording.headers} rows={RATES.map((v) => ({ key: String(v), cells: [`$${v}\\%$`, `$${fmt(doubling(v), 1)}$`, `$${fmt(v * doubling(v), 0)}$`], seen: seen.includes(v), now: v === r }))} />
    </Sim>
  );
}
