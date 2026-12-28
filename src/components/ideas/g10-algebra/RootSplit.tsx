import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { join, passed } from '../answer';
import { Found, Guess, Live, Reply } from '../Story';
import { short } from './shapes';
import { direct, LEG, LEGS, walkReply, type WalkGuess } from './02-powers-and-roots.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-algebra/RootSplit.json';

const wording = bindMoment(wordingData, 'g10-algebra/RootSplit', ['five', 'seven', 'twentyfive'], 3);

/** Moment 2: the root of a sum is the shortcut, the sum of the roots is the way around. */
export default function RootSplit() {
  const [guess, setGuess] = useState<WalkGuess | ''>(''); const [b, setB] = useState(1); const [seen, setSeen] = useState<number[]>([]);
  const d = direct(b); const exact = Number.isInteger(d); const go = (v: number) => { setSeen((s) => join(s, passed(LEGS, b, v))); setB(v); };
  return (
    <Sim name="RootSplit" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.9, 5]} y={[-0.8, 3.7]} aspect={0.74} axes={false} grid={false} label={`הדרך סביב: ${LEG + b}. הקיצור: ${d.toFixed(2)}`}>
          <Poly pts={[p(0, LEG), p(0, 0), p(b, 0)]} stroke={C.a} width={4} />
          <Seg a={p(0, LEG)} b={p(b, 0)} stroke={C.b} width={4} />
          <Label at={p(0, LEG)} text="A" dx={0} dy={-10} anchor="middle" size={18} /><Label at={p(b, 0)} text="B" dx={12} dy={6} size={18} />
          <Label at={p(0, LEG / 2)} text="3" dx={-10} dy={5} anchor="end" fill={C.a} size={18} />
          {b > 0 && <Label at={p(b / 2, 0)} text={short(b)} dx={0} dy={22} anchor="middle" fill={C.a} size={18} />}
        </Plot></>}>
      <Controls><Slider label="הצלע השנייה" value={b} min={0} max={4} step={0.5} onChange={go} /></Controls>
      <Live items={[{ text: `סביב: $3+${short(b)}=${short(3 + b)}$`, tone: C.a }, { text: `$\\sqrt{9+${short(b * b)}}${exact ? '=' : '\\approx'}${short(d)}$`, tone: C.b, strong: true }]} />
      <Reply {...walkReply(guess, seen.includes(4))} />
      <Found caption={wording.caption} head={wording.headers} rows={LEGS.map((q) => ({ key: String(q), seen: seen.includes(q), now: q === b, cells: [`$${q}$`, `$${LEG + q}$`, `$${short(direct(q))}$`] }))} />
    </Sim>
  );
}
