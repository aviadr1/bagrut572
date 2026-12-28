import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { LOTTERY, PHONES, pollReply, SIZES, VOTE, type PollGuess } from './01-data.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-statistics/PollSize.json';

const wording = bindMoment(wordingData, 'g10-statistics/PollSize', ['exact', 'near', 'wrong'], 3);

/** A bigger sample from the wrong list settles on the wrong number. */
export default function PollSize() {
  const [guess, setGuess] = useState<PollGuess | ''>(''); const [i, setI] = useState(0); const [seen, see] = useSeen<number>([0]);
  const go = (v: number) => { for (let k = Math.min(i, v); k <= Math.max(i, v); k++) if (!seen.includes(k)) see(k); setI(v); };
  const line = (v: number[]) => v.slice(0, i + 1).map((y, x) => p(x, y));
  return (
    <Sim name="PollSize" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.75, 4.45]} y={[13, 92]} aspect={0.62} axes={false} grid={false} label={`אחרי ${SIZES[i]} נשאלים: בהגרלה ${fmt(LOTTERY[i], 1)} אחוז, מהרשימה ${fmt(PHONES[i], 1)} אחוז`}>
          <Seg a={p(-0.2, 25)} b={p(4.35, 25)} stroke={C.axis} width={1.5} />
          <Seg a={p(-0.2, 50)} b={p(4.35, 50)} stroke={C.muted} width={1.25} dash="5 5" />
          {[25, 50, 75].map((v) => <Label key={v} at={p(-0.25, v)} text={`${v}%`} anchor="end" dx={0} dy={5} fill={C.muted} size={15} />)}
          {SIZES.map((n, k) => <Label key={n} at={p(k, 17)} text={String(n)} anchor="middle" dx={0} dy={0} fill={C.muted} size={15} />)}
          <Poly pts={line(LOTTERY)} stroke={C.a} width={2.75} /><Poly pts={line(PHONES)} stroke={C.b} width={2.75} />
          {line(LOTTERY).map((q) => <Dot key={q.x} at={q} fill={C.a} />)}{line(PHONES).map((q) => <Dot key={q.x} at={q} fill={C.b} />)}
          <Label at={p(3.5, 85)} text="הגרלה" anchor="middle" dx={0} dy={0} fill={C.a} size={16} />
          <Label at={p(1, 85)} text="רשימה" anchor="middle" dx={0} dy={0} fill={C.b} size={16} />
        </Plot></>}>
      <Controls><Slider label="מספר הנשאלים" value={i} min={0} max={4} show={String(SIZES[i])} onChange={go} /></Controls>
      <Live items={[{ text: `הגרלה $${fmt(LOTTERY[i], 1)}\\%$`, tone: C.a }, { text: `רשימה $${fmt(PHONES[i], 1)}\\%$`, tone: C.b, strong: true }, ...(i === 4 ? [{ text: `בבחירות $${VOTE}\\%$` }] : [])]} />
      <Reply {...pollReply(guess, seen.includes(4))} />
      <Found caption={wording.caption} head={wording.headers} rows={SIZES.map((n, k) => ({ key: String(n), cells: [`$${n}$`, `$${fmt(LOTTERY[k], 1)}\\%$`, `$${fmt(PHONES[k], 1)}\\%$`], seen: seen.includes(k), now: k === i }))} />
    </Sim>
  );
}
