import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { added, fallen, stepReply, TICKS, type StepGuess } from './02-linear-and-quadratic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-functions/FallSteps.json';

const wording = bindMoment(wordingData, 'g10-functions/FallSteps', ['one', 'two', 'three'], 3);

/** Moment 1: a falling ball adds 1, 3, 5, 7, 9. */
export default function FallSteps() {
  const [guess, setGuess] = useState<StepGuess | ''>(''); const [t, setT] = useState(1); const [far, setFar] = useState(1);
  const go = (v: number) => { const n = clamp(Math.round(v), 0, 5); setT(n); setFar(Math.max(far, n)); }; const reply = stepReply(guess, far >= 3);
  return (
    <Sim name="FallSteps" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.6, 6]} y={[-26.5, 2.5]} aspect={1} axes={false} grid={false} label={`אחרי ${t} פעימות הכדור נפל ${fallen(t)} יחידות`}>
          <Seg a={p(-0.6, 0)} b={p(5.6, 0)} stroke={C.fg} width={2} />
          {TICKS.filter((k) => k <= far).map((k) => <Seg key={k} a={p(-0.6, -fallen(k - 1))} b={p(-0.6, -fallen(k))} stroke={k % 2 ? C.b : C.c} width={k === t ? 9 : 5} />)}
          {TICKS.filter((k) => k <= far).map((k) => <Seg key={k} a={p(-0.6, -fallen(k))} b={p(k, -fallen(k))} stroke={C.muted} width={1} dash="3 5" />)}
          {TICKS.filter((k) => k <= far).map((k) => <Label key={k} at={p(-0.6, -(fallen(k) + fallen(k - 1)) / 2)} text={String(added(k))} dx={-14} dy={5} anchor="end" fill={k % 2 ? C.b : C.c} size={15} />)}
          {reply.done && <Fn f={(x) => -x * x} from={0} to={far} stroke={C.a} width={2.5} />}
          {[0, ...TICKS].filter((k) => k <= far && k !== t).map((k) => <Dot key={k} at={p(k, -fallen(k))} r={5} fill={C.muted} />)}
          <Handle at={p(t, -fallen(t))} name="הכדור" color={C.d} r={11} valueText={`פעימה ${t}`} onMove={(q) => go(q.x)} onArrow={(dx) => go(t + dx)} />
        </Plot></>}>
      <Controls><Slider label="הפעימה" value={t} min={0} max={5} step={1} show={String(t)} onChange={go} /></Controls>
      <Live items={[{ text: t ? `בפעימה הזאת: $${added(t)}$` : 'עוד לא נפל' }, { text: `מההתחלה: $${fallen(t)}$`, tone: C.d, strong: true }]} />
      <Reply {...reply} />
      <Found caption={wording.caption} head={wording.headers} rows={TICKS.map((k) => ({ key: String(k), cells: [`$${k}$`, `$${added(k)}$`, `$${fallen(k)}$`], seen: k <= far, now: k === t }))} />
    </Sim>
  );
}
