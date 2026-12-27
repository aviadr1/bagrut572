import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { above, DOGS, dogReply, legs, STOPS, type DogGuess } from './topic.story';

/** Every dog is a column of its legs; the line is the mean. */
export default function DogPark() {
  const [guess, setGuess] = useState<DogGuess | ''>(''); const [k, setK] = useState(1); const [seen, see] = useSeen<number>([]); const [moved, setMoved] = useState(false);
  const m = legs(k), go = (v: number) => { setK(v); see(v); setMoved(true); };
  return (
    <Sim name="DogPark" title="מספר הרגליים של עשרים כלבים והממוצע" ask="בגינה $20$ כלבים. לאחד מהם שלוש רגליים."
      stage={<>
        <Guess ask="לכמה כלבים יש **יותר** רגליים מהממוצע?" options={[['one', 'למעטים'], ['half', 'לחצי בערך'], ['all', 'לכמעט כולם']]} value={guess} onChange={setGuess} />
        <Plot x={[-3, 21]} y={[-0.75, 5.1]} aspect={0.55} axes={false} grid={false} label={`${DOGS - k} כלבים עם 4 רגליים ו־${k} עם 3`}>
          {Array.from({ length: DOGS }, (_, i) => { const n = i < k ? 3 : 4, col = !guess || n > m ? C.a : C.d; return <Poly key={i} close pts={[p(i + 0.12, 0), p(i + 0.88, 0), p(i + 0.88, n), p(i + 0.12, n)]} stroke={col} fill={col} fillOpacity={0.3} width={1.25} />; })}
          <Seg a={p(-0.4, 0)} b={p(20.4, 0)} stroke={C.axis} width={1.5} />
          {guess && <Seg a={p(-0.4, m)} b={p(20.6, m)} stroke={C.b} width={2.5} />}
          {guess && <Label at={p(10, 4.62)} text="ממוצע" anchor="middle" dx={0} dy={0} fill={C.b} size={16} />}
          <Label at={p(-0.6, 3)} text="3" anchor="end" dx={0} dy={5} fill={C.muted} size={15} />
          <Label at={p(-0.6, 4)} text="4" anchor="end" dx={0} dy={5} fill={C.muted} size={15} />
          <Label at={p(10, -0.6)} text="כל עמודה היא כלב אחד" anchor="middle" dx={0} dy={0} fill={C.muted} size={15} />
        </Plot></>}>
      <Controls><Slider label="כלבים עם שלוש רגליים" value={k} min={0} max={10} onChange={go} /></Controls>
      <Live items={[...(guess ? [{ text: `ממוצע $${fmt(m)}$`, tone: C.b }] : [{ text: 'בחרו ניחוש, והממוצע יופיע' }]), ...(guess ? [{ text: `מעל הממוצע: $${above(k)}$ מתוך $20$`, tone: C.a, strong: true }] : [])]} />
      <Reply {...dogReply(guess, moved)} />
      <Found caption="כמה כלבים מעל הממוצע" head={['שלוש רגליים', 'ממוצע', 'מעל הממוצע']} rows={STOPS.map((v) => ({ key: String(v), cells: [`$${v}$`, `$${fmt(legs(v))}$`, `$${above(v)}$`], seen: seen.includes(v), now: v === k }))} />
    </Sim>
  );
}
