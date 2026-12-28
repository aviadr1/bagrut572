import { useState } from 'react';
import { C, Dot, Label, Plot, Ring } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { tellerReply, type TellerGuess } from './02-table.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-probability/BankTellers.json';

const wording = bindMoment(wordingData, 'g10-probability/BankTellers', ['teller', 'both', 'any'], 0);

/** A hundred women who fit the description. The active tellers are always some of the tellers. */
export default function BankTellers() {
  const [guess, setGuess] = useState<TellerGuess | ''>(''); const [t, setT] = useState(8); const [b, setB] = useState(3); const [edge, setEdge] = useState(false);
  const both = Math.min(b, t);
  return (
    <Sim name="BankTellers" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.2, 20.2]} y={[-1.4, 5.4]} aspect={0.36} axes={false} grid={false} label={`${t} פקידות, ומהן ${both} פעילות`}>
          {Array.from({ length: 100 }, (_, i) => { const at = p(Math.floor(i / 5) + 0.5, 4.5 - (i % 5)); return i < t ? <g key={i}><Ring at={at} r={0.42} stroke={C.a} width={2} />{i < both && <Dot at={at} r={3.6} fill={C.b} />}</g> : <Dot key={i} at={at} r={2.4} fill={C.muted} opacity={0.5} />; })}
          <Label at={p(10, -0.75)} text="כל נקודה היא אישה אחת" anchor="middle" dx={0} dy={4} fill={C.muted} size={15} />
        </Plot></>}>
      <Controls>
        <Slider label="פקידות בבנק" value={t} min={1} max={20} onChange={(v) => { setT(v); if (both >= v) setEdge(true); }} />
        <Slider label="מהן פעילות" value={both} min={0} max={t} onChange={(v) => { setB(v); if (v === t) setEdge(true); }} />
      </Controls>
      <Live items={[{ text: `פקידה: $\\frac{${t}}{100}$`, tone: C.a, strong: true }, { text: `פקידה וגם פעילה: $\\frac{${both}}{100}$`, tone: C.b, strong: true }]} />
      <Reply {...tellerReply(guess, edge)} />
    </Sim>
  );
}
