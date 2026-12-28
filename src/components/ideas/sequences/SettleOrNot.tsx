import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { eq, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join } from './talk';
import { fate, RATIOS, settleReply, time, type SettleGuess } from './03-infinite-sum.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/sequences/SettleOrNot.json';

const wording = bindMoment(wordingData, 'sequences/SettleOrNot', ['yes', 'jump', 'zero'], 2);

const LAST = 30;
const view = (q: number): [number, number] => (q === 0.5 ? [-0.5, 2.6] : q >= 0.9 ? [-2, 12] : q > -1.05 ? [-0.5, 1.4] : [-10, 10]);
/** Moment 3: which ratios give sums that settle. */
export default function SettleOrNot() {
  const [guess, setGuess] = useState<SettleGuess | ''>(''); const [q, setQ] = useState(0.5); const [seen, setSeen] = useState<number[]>([0.5]); const y = view(q);
  const sums = Array.from({ length: LAST }, (_, i) => p(i + 1, time(i + 1, q))).filter((s) => s.y > y[0] && s.y < y[1]); const lim = 1 / (1 - q); const calm = Math.abs(q) < 1;
  return (
    <Sim name="SettleOrNot" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-2.6, 32.5]} y={y} aspect={0.75} xName="n" yName="" label={`הסכומים החלקיים עם מנה ${fmt(q)}`}>
          {calm && <><Seg a={p(0, lim)} b={p(32.5, lim)} stroke={C.b} width={1.75} dash="6 5" /><Label at={p(31, lim)} text={fmt(lim, 3)} anchor="end" dx={0} dy={-10} fill={C.b} size={17} /></>}
          <Poly pts={sums} stroke={C.a} width={1.25} opacity={0.5} />{sums.map((s) => <Dot key={s.x} at={s} r={4} fill={C.a} />)}
        </Plot></>}>
      <Controls><Row label="המנה">{RATIOS.map((r) => <Btn key={r} on={r === q} onClick={() => { setQ(r); setSeen((s) => join(s, [r])); }}>{`$${r}$`}</Btn>)}</Row></Controls>
      <Live items={[{ text: `$S_{29}${eq(time(29, q), 3)}$` }, { text: `$S_{30}${eq(time(30, q), 3)}$`, strong: true }]} />
      <Reply {...settleReply(guess, seen.includes(-0.9))} />
      <Found caption={wording.caption} head={wording.headers} rows={RATIOS.map((r) => ({ key: String(r), seen: seen.includes(r), now: r === q, cells: [`$${r}$`, fate(r)] }))} />
    </Sim>
  );
}
