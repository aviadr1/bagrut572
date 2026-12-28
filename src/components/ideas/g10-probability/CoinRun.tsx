import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { at, big, coinReply, MARKS, RUNS, STOPS, type CoinGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-probability/CoinRun.json';

const wording = bindMoment(wordingData, 'g10-probability/CoinRun', ['zero', 'few', 'tens'], 3);

/** The share of heads after 1, 2, ... 10,000 throws. Equal steps to the right are ten times as many throws. */
export default function CoinRun() {
  const [guess, setGuess] = useState<CoinGuess | ''>(''); const [run, setRun] = useState(0); const [i, setI] = useState(0); const [seen, see] = useSeen<number>([10]);
  const n = STOPS[i]!, now = at(run, n), go = (v: number) => { setI(v); see(STOPS[v]!); }, x = (k: number) => Math.log10(k);
  return (
    <Sim name="CoinRun" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.78, 4.5]} y={[-17, 112]} aspect={0.62} axes={false} grid={false} label={`אחרי ${n} הטלות יצא עץ ${now.h} פעמים, ${fmt(now.share, 2)} אחוז`}>
          {[0, 50, 100].map((v) => <g key={v}><Seg a={p(0, v)} b={p(4.1, v)} stroke={v === 50 ? C.b : C.grid} width={v === 50 ? 2 : 1} dash={v === 50 ? '6 4' : undefined} /><Label at={p(-0.06, v)} text={`${v}%`} anchor="end" dx={0} dy={5} fill={v === 50 ? C.b : C.muted} size={15} /></g>)}
          <Poly pts={MARKS.filter((k) => k <= n).map((k) => p(x(k), at(run, k).share))} stroke={C.a} width={2.5} />
          <Dot at={p(x(n), now.share)} fill={C.a} r={5.5} />
          {[10, 100, 1000, 10000].map((k) => <Label key={k} at={p(x(k), -10)} text={k.toLocaleString('en')} anchor="middle" dx={0} dy={5} fill={C.muted} size={15} />)}
        </Plot></>}>
      <Controls><Slider label="מספר ההטלות" value={i} min={0} max={STOPS.length - 1} show={big(n)} onChange={go} />
        <Row><Btn onClick={() => setRun((r) => (r + 1) % RUNS)}>סדרה אחרת</Btn></Row></Controls>
      <Live items={[{ text: `עץ: $${big(now.h)}$`, tone: C.a }, { text: `אחוז: $${fmt(now.share, 2)}\\%$`, tone: C.a, strong: true }]} />
      <Reply {...coinReply(guess, seen.includes(10000), run)} />
      <Found caption={wording.caption} head={wording.headers} rows={STOPS.map((s) => { const e = at(run, s); return { key: String(s), cells: [`$${big(s)}$`, `$${fmt(e.share, 2)}\\%$`, `$${e.gap}$`], seen: seen.includes(s), now: s === n }; })} />
    </Sim>
  );
}
