import { useState } from 'react';
import { C, Dot, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { rect } from './shapes';
import { STEPS, trickReply, value, type TrickGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-algebra/NumberTrick.json';

const wording = bindMoment(wordingData, 'g10-algebra/NumberTrick', ['depends', 'one', 'big'], 2);

const LAST = STEPS.length - 1;
/** The secret number is a closed bag. The bag leaves, so the number cannot matter. */
export default function NumberTrick() {
  const [guess, setGuess] = useState<TrickGuess | ''>(''); const [x, setX] = useState(4); const [step, setStep] = useState(0); const [ends, addEnd] = useSeen<number>([]);
  const go = (s: number, n = x) => { setStep(s); if (s === LAST) addEnd(n); };
  const now = STEPS[step]!; const total = value(step, x);
  const at = (i: number) => p(4.4 + (i % 3) * 0.95, 2.3 - Math.floor(i / 3) * 0.95);
  return (
    <Sim name="NumberTrick" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[0, 7.2]} y={[0, 3.6]} aspect={0.5} axes={false} grid={false} label={`על השולחן ${now.bags} שקים ו־${now.dots} נקודות`}>
          {Array.from({ length: now.bags }, (_, i) => <g key={`b${i}`}>
            <Poly pts={rect(0.35 + i * 1.8, 0.9, 1.5, 1.6)} close stroke={C.a} fill={C.a} fillOpacity={0.2} width={2.5} />
            <Label at={p(1.1 + i * 1.8, 1.7)} text="x" dx={0} dy={7} anchor="middle" fill={C.a} size={24} /></g>)}
          {Array.from({ length: now.dots }, (_, i) => <Dot key={`d${i}`} at={at(i)} r={11} fill={C.b} />)}
        </Plot></>}>
      <Controls>
        <Row><Btn primary onClick={() => go(step < LAST ? step + 1 : 0)}>{step < LAST ? 'הצעד הבא' : 'מההתחלה'}</Btn></Row>
        <Slider label="המספר שבשק" value={x} min={1} max={20} onChange={(n) => { setX(n); if (step === LAST) addEnd(n); }} />
      </Controls>
      <Live items={[{ text: now.say }, { text: step === LAST ? 'נשאר $1$' : `$${now.tex}$`, tone: C.a }, { text: `אצלכם עכשיו: $${total}$`, strong: true, tone: C.b }]} />
      <Reply {...trickReply(guess, ends.length > 1)} />
      <Found caption={wording.caption} head={wording.headers} rows={[0, 1, 2].map((i) => ({ key: String(i), seen: ends[i] !== undefined, now: step === LAST && ends[i] === x, cells: [ends[i] === undefined ? '?' : `$${ends[i]}$`, `$${value(LAST, 0)}$`] }))} />
    </Sim>
  );
}
