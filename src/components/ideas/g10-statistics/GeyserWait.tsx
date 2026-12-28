import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { FROM, groups, hills, MEAN, TO, waitReply, WIDTHS, type WaitGuess } from './02-graphs.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-statistics/GeyserWait.json';

const wording = bindMoment(wordingData, 'g10-statistics/GeyserWait', ['mean', 'two', 'any'], 3);

/** The same 272 waits in wide and in narrow groups; the mean stands in the valley. */
export default function GeyserWait() {
  const [guess, setGuess] = useState<WaitGuess | ''>(''); const [i, setI] = useState(0); const [seen, see] = useSeen<number>([60]);
  const w = WIDTHS[i]!, f = groups(w), top = Math.max(...f), go = (v: number) => { setI(v); see(WIDTHS[v]!); };
  return (
    <Sim name="GeyserWait" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[36, 104]} y={[-0.17, 1.3]} aspect={0.62} axes={false} grid={false} label={`היסטוגרמה ברוחב ${w} דקות, מ־40 עד 100. שכיחויות משמאל לימין: ${f.join(', ')}`}>
          {f.map((v, k) => <Poly key={k} close pts={[p(FROM + k * w, 0), p(FROM + (k + 1) * w, 0), p(FROM + (k + 1) * w, v / top), p(FROM + k * w, v / top)]} stroke={C.a} fill={C.a} fillOpacity={0.3} width={1.25} />)}
          {w > 5 && w < 60 && f.map((v, k) => <Label key={k} at={p(FROM + (k + 0.5) * w, (v / top) * 0.5)} text={String(v)} anchor="middle" dx={0} dy={5} fill={C.a} size={15} />)}
          <Seg a={p(FROM - 1, 0)} b={p(TO + 1, 0)} stroke={C.axis} width={1.5} />
          {[40, 55, 70, 85, 100].map((t) => <Label key={t} at={p(t, 0)} text={String(t)} anchor="middle" dx={0} dy={19} fill={C.muted} size={15} />)}
          <Seg a={p(MEAN, 0)} b={p(MEAN, 1.06)} stroke={C.b} width={2.25} dash="6 4" />
          <Label at={p(MEAN, 1.2)} text="ממוצע" anchor="middle" dx={0} dy={0} fill={C.b} size={16} />
        </Plot></>}>
      <Controls><Slider label="רוחב הקבוצה, בדקות" value={i} min={0} max={WIDTHS.length - 1} show={String(w)} onChange={go} /></Controls>
      <Live items={[{ text: `קבוצות: $${f.length}$` }, { text: `גבעות: $${hills(f)}$`, tone: C.a, strong: true }]} />
      <Reply {...waitReply(guess, seen)} />
      <Found caption={wording.caption} head={wording.headers} rows={WIDTHS.map((x) => { const g = groups(x); return { key: String(x), cells: [`$${x}$`, `$${g.length}$`, `$${hills(g)}$`], seen: seen.includes(x), now: x === w }; })} />
    </Sim>
  );
}
