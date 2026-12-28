import { useState } from 'react';
import { C, Fn, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { diceReply, reachedAt, rounds, type DiceGuess } from './01-models.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/growth/DiceDecay.json';

const wording = bindMoment(wordingData, 'growth/DiceDecay', ['less', 'same', 'more'], 2);

const PARTS = [['חצי', 0.5], ['רבע', 0.25], ['שמינית', 0.125]] as const; const LAST = 14;
/** Roll, take out every 6, and see that each halving takes about as long as the one before. */
export default function DiceDecay() {
  const [guess, setGuess] = useState<DiceGuess | ''>(''); const [n, setN] = useState(100); const [seed, setSeed] = useState(3); const [k, setK] = useState(0);
  const left = rounds(seed, n); const now = left[k]!; const fresh = (m: number) => { setN(m); setSeed(seed + 1); setK(0); };
  return (
    <Sim name="DiceDecay" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-1.4, 14.8]} y={[-0.13, 1.12]} aspect={0.72} axes={false} grid={false} label={`אחרי ${k} סיבובים נשארו ${now} קוביות מתוך ${n}`}>
          {PARTS.map(([t, v]) => <Seg key={t} a={p(-0.5, v)} b={p(14.6, v)} stroke={C.c} width={1.25} dash="5 5" />)}
          {PARTS.map(([t, v]) => <Label key={`l${t}`} at={p(14.6, v)} text={t} anchor="end" dx={0} dy={-5} fill={C.c} size={15} />)}
          {left.slice(0, k + 1).map((v, i) => <Poly key={i} close pts={[p(i - 0.36, 0), p(i + 0.36, 0), p(i + 0.36, v / n), p(i - 0.36, v / n)]} stroke={i === k ? C.b : C.a} width={1.25} fill={i === k ? C.b : C.a} fillOpacity={0.45} />)}
          {k === LAST && <Fn f={(t) => (5 / 6) ** t} from={0} to={14} stroke={C.fg} width={2} dash="3 5" />}
          <Seg a={p(-0.6, 0)} b={p(14.6, 0)} stroke={C.axis} width={1.5} />
          <Label at={p(k, now / n)} text={String(now)} anchor="middle" dx={0} dy={-9} fill={C.b} size={17} />
          {[0, 4, 8, 12].map((v) => <Label key={v} at={p(v, 0)} text={String(v)} anchor="middle" dx={0} dy={19} fill={C.muted} size={15} />)}
        </Plot></>}>
      <Controls>
        <Row><Btn primary onClick={() => setK(Math.min(LAST, k + 1))}>הטילו</Btn><Btn onClick={() => setK(LAST)}>עד הסוף</Btn></Row>
        <Row label="משחק חדש עם">{[100, 10000].map((m) => <Btn key={m} on={m === n} onClick={() => fresh(m)}>{`$${m}$ קוביות`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `סיבוב $${k}$` }, { text: `נשארו $${now}$ מתוך $${n}$`, tone: C.b, strong: true }]} />
      <Reply {...diceReply(guess, left, k)} />
      <Found caption={wording.caption} head={wording.headers} rows={PARTS.map(([t, v]) => { const r = reachedAt(left, v); return { key: t, cells: [t, `$${r ?? LAST}$`], seen: r !== null && r <= k, now: r === k }; })} />
    </Sim>
  );
}
