import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { rect } from './shapes';
import { corner, splitReply, STRIPS, UNITS, type SplitGuess } from './01-factoring.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-algebra/StripSplit.json';

const wording = bindMoment(wordingData, 'g10-algebra/StripSplit', ['1', '2', '3'], 2);

const X = 5;
/** Moment 2: the strips set the sides of the corner, so their numbers must multiply to the free term. */
export default function StripSplit() {
  const [guess, setGuess] = useState<SplitGuess | ''>(''); const [k, setK] = useState(0); const [seen, add] = useSeen<number>([]);
  const down = STRIPS - k; const room = corner(k); const cells = Math.min(room, UNITS);
  return (
    <Sim name="StripSplit" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.4, 9.6]} y={[-7.4, 6.2]} aspect={1.05} axes={false} grid={false} label={`${k} רצועות מימין ו־${down} למטה. בפינה יש מקום ל־${room} ריבועים`}>
          <Poly pts={rect(0, 0, X, X)} close stroke={C.a} fill={C.a} fillOpacity={0.22} width={2.5} />
          <Label at={p(X / 2, X / 2)} text="x^2" dx={0} dy={7} anchor="middle" fill={C.a} size={24} />
          {Array.from({ length: k }, (_, i) => <Poly key={`r${i}`} pts={rect(X + i, 0, 1, X)} close stroke={C.c} fill={C.c} fillOpacity={0.25} />)}
          {Array.from({ length: down }, (_, i) => <Poly key={`d${i}`} pts={rect(0, -i - 1, X, 1)} close stroke={C.c} fill={C.c} fillOpacity={0.25} />)}
          {k > 0 && Array.from({ length: cells }, (_, i) => <Poly key={`c${i}`} pts={rect(X + (i % k), -1 - Math.floor(i / k), 1, 1)} close stroke={C.b} fill={C.b} fillOpacity={0.4} />)}
          <Label at={p(X / 2, X)} text="x" dx={0} dy={-8} anchor="middle" size={18} />
          <Label at={p(0, X / 2)} text="x" dx={-8} dy={5} anchor="end" size={18} />
          {k > 0 && <Label at={p(X + k / 2, X)} text={String(k)} dx={0} dy={-8} anchor="middle" fill={C.c} size={18} />}
          <Label at={p(0, -down / 2)} text={String(down)} dx={-8} dy={5} anchor="end" fill={C.c} size={18} />
        </Plot></>}>
      <Controls><Slider label="כמה רצועות מימין" value={k} min={0} max={4} onChange={(v) => { setK(v); add(v); }} /></Controls>
      <Live items={[{ text: `בפינה יש מקום ל־$${room}$`, tone: C.b, strong: true }, { text: room === UNITS ? 'כל $12$ הריבועים נכנסו' : `נשארו בחוץ $${UNITS - room}$` }]} />
      <Reply {...splitReply(guess, seen.includes(3) || seen.includes(4))} />
      <Found caption={wording.caption} head={wording.headers} rows={[1, 2, 3].map((r) => ({ key: String(r), seen: seen.includes(r) || seen.includes(STRIPS - r), now: k === r || down === r, cells: [`$${r}+${STRIPS - r}$`, `$${corner(r)}$`] }))} />
    </Sim>
  );
}
