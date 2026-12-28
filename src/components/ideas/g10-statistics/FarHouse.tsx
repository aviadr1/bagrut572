import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { FAR, farReply, mean, middle, moved, type FarGuess } from './03-center.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-statistics/FarHouse.json';

const wording = bindMoment(wordingData, 'g10-statistics/FarHouse', ['both', 'mean', 'none'], 3);

/** One house moves far away: the mean follows it, the median does not. */
export default function FarHouse() {
  const [guess, setGuess] = useState<FarGuess | ''>(''); const [last, setLast] = useState(12); const [seen, see] = useSeen<number>([12]);
  const v = moved(last), m = mean(v), md = middle(v), go = (x: number) => { setLast(x); see(x); };
  return (
    <Sim name="FarHouse" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-3, 45]} y={[-2.3, 3.4]} aspect={0.46} axes={false} grid={false} label={`בתים במקומות ${v.join(', ')}. ממוצע ${fmt(m)}, חציון ${md}`}>
          <Seg a={p(-2, 0)} b={p(44, 0)} stroke={C.axis} width={1.5} />
          {v.map((h) => <Dot key={h} at={p(h, 0.45)} fill={C.a} r={5} />)}
          <Seg a={p(md, 0)} b={p(md, 2.2)} stroke={C.d} width={2} dash="5 4" /><Label at={p(md + 0.4, 2.75)} text="חציון" anchor="middle" dx={0} dy={0} fill={C.d} size={16} />
          <Poly close pts={[p(m, -0.05), p(m - 0.9, -0.6), p(m + 0.9, -0.6)]} stroke={C.b} fill={C.b} fillOpacity={1} /><Label at={p(m, -1.15)} text="ממוצע" anchor="middle" dx={0} dy={0} fill={C.b} size={16} />
          {[0, 20, 30, 40].map((t) => <Label key={t} at={p(t, -2.05)} text={String(t)} anchor="middle" dx={0} dy={0} fill={C.muted} size={15} />)}
        </Plot></>}>
      <Controls><Slider label="מקום הבית הימני" value={last} min={12} max={42} step={10} onChange={go} /></Controls>
      <Live items={[{ text: `ממוצע $${fmt(m)}$`, tone: C.b, strong: true }, { text: `חציון $${md}$`, tone: C.d }]} />
      <Reply {...farReply(guess, seen.includes(42))} />
      <Found caption={wording.caption} head={wording.headers} rows={FAR.map((x) => ({ key: String(x), cells: [`$${x}$`, `$${fmt(mean(moved(x)))}$`, `$${middle(moved(x))}$`], seen: seen.includes(x), now: x === last }))} />
    </Sim>
  );
}
