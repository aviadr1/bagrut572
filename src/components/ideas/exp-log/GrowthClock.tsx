import { useState } from 'react';
import { C, Dot, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { CLOCK_MAX, CLOCK_ROWS, clockReply, timeTo, type ClockGuess } from './02-logarithmic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/GrowthClock.json';

const wording = bindMoment(wordingData, 'exp-log/GrowthClock', ['half', 'double', 'ten'], 2);

const COLORS: Record<number, string> = { 2: C.a, 3: C.c, 10: C.b };
/** Each multiplication adds its own stretch of time, so multiplying amounts adds times. */
export default function GrowthClock() {
  const [guess, setGuess] = useState<ClockGuess | ''>(''); const [steps, setSteps] = useState<number[]>([10]); const [seen, see] = useSeen<number>([10]);
  const amounts = steps.reduce<number[]>((o, f) => [...o, o[o.length - 1]! * f], [1]); const now = amounts[amounts.length - 1]!;
  const add = (f: number) => { if (now * f > CLOCK_MAX) return; setSteps([...steps, f]); see(now * f); };
  return (
    <Sim name="GrowthClock" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.35, 7.45]} y={[-1.5, 1.5]} aspect={0.36} axes={false} grid={false} label={`ציר הזמן: הכמות גדלה מ־1 ל־${now} בזמן ${fmt(timeTo(now))}`}>
          <Seg a={p(0, 0)} b={p(7.2, 0)} stroke={C.axis} width={1.5} />
          {steps.map((f, i) => <Seg key={i} a={p(timeTo(amounts[i]!), 0)} b={p(timeTo(amounts[i + 1]!), 0)} stroke={COLORS[f]} width={9} />)}
          {steps.map((f, i) => <Label key={`f${i}`} at={p((timeTo(amounts[i]!) + timeTo(amounts[i + 1]!)) / 2, 0)} text={`×${f}`} anchor="middle" dx={0} dy={-14} fill={COLORS[f]} />)}
          {amounts.map((a, i) => <Dot key={`d${i}`} at={p(timeTo(a), 0)} r={5} fill={C.fg} />)}
          {amounts.map((a, i) => <Label key={`a${i}`} at={p(timeTo(a), 0)} text={String(a)} anchor="middle" dx={0} dy={25} size={15} />)}
        </Plot></>}>
      <Controls>
        <Row label="לגדול">{[2, 3, 10].map((f) => <Btn key={f} onClick={() => add(f)}>{`פי $${f}$`}</Btn>)}</Row>
        <Row><Btn onClick={() => setSteps(steps.slice(0, -1))}>צעד אחורה</Btn><Btn onClick={() => setSteps([])}>מההתחלה</Btn></Row>
      </Controls>
      <Live items={[{ text: `הכמות $${now}$` }, { text: `הזמן $${timeTo(now).toFixed(2)}$`, strong: true }, ...(now * 2 > CLOCK_MAX ? [{ text: 'כאן הציר נגמר.' }] : [])]} />
      <Reply {...clockReply(guess, seen.includes(100))} />
      <Found caption={wording.caption} head={wording.headers} rows={CLOCK_ROWS.map((a) => ({ key: String(a), cells: [`$${a}$`, `$${timeTo(a).toFixed(2)}$`], seen: seen.includes(a), now: a === now }))} />
    </Sim>
  );
}
