import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { rate, STONES, stoneReply, type StoneGuess, type View } from './01-data.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-statistics/TwoTreatments.json';

const wording = bindMoment(wordingData, 'g10-statistics/TwoTreatments', ['a', 'b', 'same'], 3);

const VIEWS: [View, string][] = [['small', 'אבנים קטנות'], ['large', 'אבנים גדולות'], ['all', 'כולם ביחד']];
/** Width of a column is the number of patients, filled part is the share that got well. */
export default function TwoTreatments() {
  const [guess, setGuess] = useState<StoneGuess | ''>(''); const [view, setView] = useState<View>('small'); const [seen, see] = useSeen<View>(['small']);
  const now = STONES[view], go = (v: View) => { setView(v); see(v); };
  const cols = [{ x: 1, v: now.a, c: C.a, t: 'טיפול א' }, { x: 3, v: now.b, c: C.b, t: 'טיפול ב' }];
  return (
    <Sim name="TwoTreatments" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[0, 4]} y={[-32, 140]} aspect={0.62} axes={false} grid={false} label={`טיפול א ${now.a[0]} מתוך ${now.a[1]}, טיפול ב ${now.b[0]} מתוך ${now.b[1]}`}>
          {cols.map(({ x, v, c, t }) => { const w = (0.9 * v[1]) / 350, r = rate(v); return (
            <g key={x}>
              <Poly close pts={[p(x - w, 0), p(x + w, 0), p(x + w, 100), p(x - w, 100)]} stroke={C.muted} width={1.25} />
              <Poly close pts={[p(x - w, 0), p(x + w, 0), p(x + w, r), p(x - w, r)]} stroke={c} fill={c} fillOpacity={0.3} />
              <Label at={p(x, 100)} text={`${fmt(r, 0)}%`} anchor="middle" dx={0} dy={-9} fill={c} size={18} />
              <Label at={p(x, -13)} text={t} anchor="middle" dx={0} dy={0} fill={c} size={16} />
              <Label at={p(x, -28)} text={`${v[0]} / ${v[1]}`} anchor="middle" dx={0} dy={0} fill={C.muted} size={15} />
            </g>); })}
          <Seg a={p(0.05, 0)} b={p(3.95, 0)} stroke={C.axis} width={1.5} />
        </Plot></>}>
      <Controls><Row label="מי נספר">{VIEWS.map(([v, t]) => <Btn key={v} on={v === view} onClick={() => go(v)}>{t}</Btn>)}</Row></Controls>
      <Live items={[{ text: `א: $${fmt(rate(now.a), 0)}\\%$`, tone: C.a }, { text: `ב: $${fmt(rate(now.b), 0)}\\%$`, tone: C.b }, { text: rate(now.a) > rate(now.b) ? 'טיפול א מוביל' : 'טיפול ב מוביל', strong: true }]} />
      <Reply {...stoneReply(guess, seen.includes('all'))} />
      <Found caption={wording.caption} head={wording.headers} rows={VIEWS.map(([v, t]) => ({ key: v, cells: [t, `$${fmt(rate(STONES[v].a), 0)}\\%$`, `$${fmt(rate(STONES[v].b), 0)}\\%$`], seen: seen.includes(v), now: v === view }))} />
    </Sim>
  );
}
