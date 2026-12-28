import { useState } from 'react';
import { C, Dot, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Guess, Live, Reply, useSeen } from '../Story';
import { DIGITS, digitReply, ones, place, type DigitGuess } from './02-logarithmic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/FirstDigit.json';

const wording = bindMoment(wordingData, 'exp-log/FirstDigit', ['ninth', 'third', 'half'], 0);

const NINE = [1, 2, 3, 4, 5, 6, 7, 8, 9];
/** Powers of 2 laid on one decade of the logarithmic clock: the strip of the digit 1 is the widest. */
export default function FirstDigit() {
  const [guess, setGuess] = useState<DigitGuess | ''>(''); const [n, setN] = useState(10); const [seen, see] = useSeen<boolean>([]);
  const go = (v: number) => { setN(v); if (v >= 100) see(true); }; const first = ones(n);
  return (
    <Sim name="FirstDigit" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.01, 1.01]} y={[0, 1.12]} aspect={0.72} axes={false} grid={false} label={`${n} החזקות הראשונות של 2 לפי הספרה הראשונה. ${first} מתחילות ב־1`}>
          {NINE.map((d) => { const a = Math.log10(d); const b = Math.log10(d + 1); return <Poly key={d} close pts={[p(a, 0), p(b, 0), p(b, 1), p(a, 1)]} stroke={C.muted} width={1} fill={d === 1 ? C.b : C.muted} fillOpacity={d === 1 ? 0.25 : d % 2 ? 0.04 : 0.12} />; })}
          {NINE.map((d) => <Label key={`t${d}`} at={p((Math.log10(d) + Math.log10(d + 1)) / 2, 1)} text={String(d)} anchor="middle" dx={0} dy={-8} fill={d === 1 ? C.b : C.fg} size={16} />)}
          {DIGITS.slice(0, n).map((d, i) => <Dot key={i} at={p(place(i) + 0.004, 0.965 - (0.93 * i) / Math.max(n - 1, 1))} r={n > 120 ? 2.5 : 3.5} fill={d === 1 ? C.b : C.a} />)}
        </Plot></>}>
      <Controls><Slider label="כמה חזקות" value={n} min={10} max={300} step={10} onChange={go} /></Controls>
      <Live items={[{ text: `מתחילות ב־$1$: $${first}$ מתוך $${n}$`, tone: C.b }, { text: `$${((100 * first) / n).toFixed(1)}\\%$`, strong: true }]} />
      <Reply {...digitReply(guess, seen.includes(true))} />
    </Sim>
  );
}
