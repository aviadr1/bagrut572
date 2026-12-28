import { useState } from 'react';
import { C, Dot, Fn, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join, passed } from './talk';
import { debt, debtReply, interest, MONTHS, PAY, PAYMENTS, type DebtGuess } from './02-finite-sum.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/sequences/DebtLeft.json';

const wording = bindMoment(wordingData, 'sequences/DebtLeft', ['less', 'half', 'more'], 3);

/** Moment 3: what is left of a mortgage while the payment never changes. */
export default function DebtLeft() {
  const [guess, setGuess] = useState<DebtGuess | ''>(''); const [n, setN] = useState(0); const [seen, setSeen] = useState<number[]>([]); const y = debt(n) / 1000;
  const move = (v: number) => { setSeen((s) => join(s, passed(PAYMENTS, n, v))); setN(v); };
  return (
    <Sim name="DebtLeft" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-36, 262]} y={[-130, 1140]} aspect={0.8} xName="n" yName="" label={`החוב אחרי ${n} תשלומים, באלפי שקלים`}>
          <Label at={p(0, 1140)} text="אלפי שקלים" anchor="start" dx={8} dy={16} fill={C.muted} size={15} />
          <Seg a={p(0, 1000)} b={p(MONTHS, 0)} stroke={C.muted} width={1.5} dash="6 5" />
          <Fn f={(t) => debt(t) / 1000} from={0} to={n} stroke={C.b} /><Dot at={p(n, y)} r={6.5} fill={C.b} />
          <Label at={p(n, y)} text={fmt(y, 0)} dx={9} dy={-9} fill={C.b} size={17} />
        </Plot></>}>
      <Controls><Slider label="תשלומים ששולמו" value={n} min={0} max={MONTHS} onChange={move} /></Controls>
      <Live items={n ? [{ text: `בתשלום הזה: ריבית $${fmt(interest(n), 0)}$`, tone: C.c }, { text: `והקטנת החוב $${fmt(PAY - interest(n), 0)}$`, tone: C.b, strong: true }] : [{ text: 'עוד לא שילמתם. הקו המקווקו הוא ירידה בקצב קבוע.' }]} />
      <Reply {...debtReply(guess, seen.includes(120))} />
      <Found caption={wording.caption} head={wording.headers} rows={PAYMENTS.map((m) => ({ key: String(m), seen: seen.includes(m), now: m === n, cells: [`$${m}$`, `$${fmt(interest(m), 0)}$`, `$${fmt(PAY - interest(m), 0)}$`] }))} />
    </Sim>
  );
}
