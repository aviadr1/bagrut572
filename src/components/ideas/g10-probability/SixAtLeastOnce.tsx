import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { added, MAX, none, sixReply, some, type SixGuess } from './01-events.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-probability/SixAtLeastOnce.json';

const wording = bindMoment(wordingData, 'g10-probability/SixAtLeastOnce', ['sixth', 'half', 'sum'], 3);

/** Every throw keeps five sixths of the part in which no six has come yet. */
export default function SixAtLeastOnce() {
  const [guess, setGuess] = useState<SixGuess | ''>(''); const [n, setN] = useState(1); const [top, setTop] = useState(1);
  const go = (v: number) => { setN(v); setTop((t) => Math.max(t, v)); };
  const box = (i: number, a: number, b: number) => [p(i + 0.1, a), p(i + 0.9, a), p(i + 0.9, b), p(i + 0.1, b)];
  return (
    <Sim name="SixAtLeastOnce" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-1.15, MAX + 0.15]} y={[-0.15, 1.06]} aspect={0.66} axes={false} grid={false} label={`אחרי ${n} הטלות: ${some(n)} אחוז שיצא שש לפחות פעם אחת`}>
          {Array.from({ length: n }, (_, i) => <g key={i}><Poly close pts={box(i, 0, none(i + 1))} stroke={C.muted} fill={C.muted} fillOpacity={0.18} width={1.25} /><Poly close pts={box(i, none(i + 1), 1)} stroke={C.a} fill={C.a} fillOpacity={i === n - 1 ? 0.55 : 0.25} width={1.25} /></g>)}
          <Seg a={p(-0.05, 0.5)} b={p(MAX + 0.05, 0.5)} stroke={C.b} width={2} dash="6 4" />
          {[0, 0.5, 1].map((v) => <Label key={v} at={p(-0.12, v)} text={`${100 * v}%`} anchor="end" dx={0} dy={5} fill={v === 0.5 ? C.b : C.muted} size={15} />)}
          {Array.from({ length: MAX }, (_, i) => <Label key={i} at={p(i + 0.5, 0)} text={String(i + 1)} anchor="middle" dx={0} dy={19} fill={C.muted} size={15} />)}
        </Plot></>}>
      <Controls><Slider label="מספר ההטלות" value={n} min={1} max={MAX} onChange={go} /></Controls>
      <Live items={[{ text: `אף שש: $${fmt(100 * none(n), 1)}\\%$` }, { text: `שש לפחות פעם אחת: $${some(n)}\\%$`, tone: C.a, strong: true }]} />
      <Reply {...sixReply(guess, top >= 4)} />
      <Found caption={wording.caption} head={wording.headers} rows={[1, 2, 4, 6, 7].map((v) => ({ key: String(v), cells: [`$${v}$`, `$${some(v)}\\%$`, `$${added(v)}\\%$`], seen: v <= top, now: v === n }))} />
    </Sim>
  );
}
