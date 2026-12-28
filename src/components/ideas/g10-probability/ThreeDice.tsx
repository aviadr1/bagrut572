import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { diceReply, NINE, TEN, upTo, type DiceGuess } from './01-events.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-probability/ThreeDice.json';

const wording = bindMoment(wordingData, 'g10-probability/ThreeDice', ['nine', 'ten', 'same'], 0);

const ROWS = [{ t: NINE, y: 9, name: 'סכום 9', tone: C.a }, { t: TEN, y: 0, name: 'סכום 10', tone: C.b }];
/** Six triples give each sum. A square is one order in which the triple can fall. */
export default function ThreeDice() {
  const [guess, setGuess] = useState<DiceGuess | ''>(''); const [k, setK] = useState(0); const [done, setDone] = useState(false);
  const go = (v: number) => { setK(v); if (v === 6) setDone(true); };
  return (
    <Sim name="ThreeDice" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[0, 12]} y={[-1.5, 16.7]} aspect={1} axes={false} grid={false} label={`נספרו ${k} צירופים: ${upTo(NINE, k)} סדרים לסכום 9 ו־${upTo(TEN, k)} לסכום 10`}>
          {ROWS.map(({ t, y, name, tone }) => <g key={name}>
            <Seg a={p(0.2, y)} b={p(11.8, y)} stroke={C.axis} width={1.5} /><Label at={p(6, y + 6.85)} text={name} anchor="middle" dx={0} dy={5} fill={tone} size={16} />
            {t.map((o, i) => <g key={o.of.join('')}><Label at={p(2 * i + 1, y)} text={o.of.join(' ')} anchor="middle" dx={0} dy={19} fill={i < k ? C.fg : C.muted} size={15} />
              {i < k && Array.from({ length: o.orders }, (_, j) => <Poly key={j} close pts={[p(2 * i + 0.45, y + j + 0.1), p(2 * i + 1.55, y + j + 0.1), p(2 * i + 1.55, y + j + 0.9), p(2 * i + 0.45, y + j + 0.9)]} stroke={tone} fill={tone} fillOpacity={0.35} width={1.25} />)}</g>)}
          </g>)}
        </Plot></>}>
      <Controls><Slider label="כמה צירופים נספרו" value={k} min={0} max={6} onChange={go} /></Controls>
      <Live items={[{ text: `סכום $9$: $${upTo(NINE, k)}$ סדרים`, tone: C.a, strong: true }, { text: `סכום $10$: $${upTo(TEN, k)}$ סדרים`, tone: C.b, strong: true }]} />
      <Reply {...diceReply(guess, done)} />
    </Sim>
  );
}
