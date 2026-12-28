import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, near, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { balance, bought, gapReply, sold, YEARS, type GapGuess } from './01-read-a-graph.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-functions/TradeGap.json';

const wording = bindMoment(wordingData, 'g10-functions/TradeGap', ['up', 'down', 'turns'], 4);

/** Moment 2: two rising lines and the sign and direction of the gap between them. */
export default function TradeGap() {
  const [guess, setGuess] = useState<GapGuess | ''>(''); const [t, setT] = useState(0); const [far, setFar] = useState(0); const [seen, see] = useSeen<number>([0]);
  const go = (v: number) => { const n = clamp(snap(v, 0.5), 0, 10); YEARS.filter((y) => y <= Math.max(n, far)).forEach(see); setFar(Math.max(far, n)); setT(n); };
  const b = balance(t); const tone = near(b, 0) ? C.fg : b > 0 ? C.c : C.d; const reply = gapReply(guess, far >= 10);
  return (
    <Sim name="TradeGap" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.9, 11]} y={[-3.4, 12.4]} aspect={1} xName="" yName="" label={`שנה ${fmt(t)}: מכירות ${fmt(sold(t))}, קניות ${fmt(bought(t))}, מאזן ${fmt(b)}`}>
          <Fn f={bought} from={0} to={10} stroke={C.b} width={3} /><Fn f={sold} from={0} to={10} stroke={C.a} width={3} /><Seg a={p(t, bought(t))} b={p(t, sold(t))} stroke={tone} width={5} opacity={0.7} />
          {far > 0 && <Fn f={balance} from={0} to={far} stroke={C.e} width={3} dash="7 4" />}<Seg a={p(t, 0)} b={p(t, b)} stroke={tone} width={5} opacity={0.7} /><Dot at={p(t, b)} r={6} fill={C.e} />
          <Label at={p(10, 11)} text="מכירות" dx={-46} dy={4} anchor="end" fill={C.a} /><Label at={p(6, bought(6))} text="קניות" dx={-34} dy={-16} anchor="middle" fill={C.b} />
          <Handle at={p(t, sold(t))} name="השנה" color={C.a} valueText={`שנה ${fmt(t)}`} onMove={(q) => go(q.x)} onArrow={(dx) => go(t + dx * 0.5)} />
        </Plot></>}>
      <Controls><Slider label="השנה" value={t} min={0} max={10} step={0.5} show={fmt(t)} onChange={go} /></Controls>
      <Live items={[{ text: `מכירות $${fmt(sold(t))}$, קניות $${fmt(bought(t))}$` }, { text: `המאזן: $${fmt(b)}$`, tone: C.e, strong: true }]} />
      <Reply {...reply} />
      <Found caption={wording.caption} head={wording.headers} rows={YEARS.map((y) => ({ key: String(y), cells: [`$${y}$`, `$${fmt(sold(y))}$`, `$${fmt(bought(y))}$`, `$${fmt(balance(y))}$`], seen: seen.includes(y), now: near(y, t) }))} />
    </Sim>
  );
}
