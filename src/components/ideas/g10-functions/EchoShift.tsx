import { useState } from 'react';
import { C, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { clap, D_ROWS, delay, ECHO, echoReply, type EchoGuess } from './04-transformations.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-functions/EchoShift.json';

const wording = bindMoment(wordingData, 'g10-functions/EchoShift', ['half', 'one', 'left'], 3);

/** Moment 1: a clap and its echo. The echo is the same graph, later and lower. */
export default function EchoShift() {
  const [guess, setGuess] = useState<EchoGuess | ''>(''); const [d, setD] = useState(34); const [seen, see] = useSeen<number>([34]);
  const go = (v: number) => { const n = clamp(snap(v, 17), 17, 187); setD(n); see(n); }; const late = delay(d); const reply = echoReply(guess, seen.includes(170));
  return (
    <Sim name="EchoShift" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.12, 1.32]} y={[-3.2, 4]} aspect={0.62} grid={false} xName="t" yName="" label={`מחיאה בזמן 0 והד בזמן ${fmt(late)}`}>
          <Fn f={clap} from={0} to={0.12} stroke={C.a} width={3} /><Fn f={(t) => ECHO * clap(t - late)} from={late} to={late + 0.12} stroke={C.b} width={3} />
          <Seg a={p(0, 3.2)} b={p(late, 3.2)} stroke={C.muted} width={2} dash="4 4" /><Label at={p(late / 2, 3.2)} text={fmt(late)} dy={-7} anchor="middle" fill={C.fg} />
          <Handle at={p(late, 0)} name="ההד" color={C.b} valueText={`${fmt(late)} שניות`} onMove={(q) => go((q.x * 340) / 2)} onArrow={(dx) => go(d + dx * 17)} />
        </Plot></>}>
      <Controls><Slider label="המרחק לקיר, במטרים" value={d} min={17} max={187} step={17} show={String(d)} onChange={go} /></Controls>
      <Live items={[{ text: `דרך הלוך וחזור: $${2 * d}$ מטר` }, { text: `ההד: $0.5f(t-${fmt(late)})$`, tone: C.b, strong: true }]} />
      <Reply {...reply} />
      <Found caption={wording.caption} head={wording.headers} rows={D_ROWS.map((r) => ({ key: String(r), cells: [`$${r}$`, `$${2 * r}$`, `$${fmt(delay(r))}$`], seen: seen.includes(r), now: r === d }))} />
    </Sim>
  );
}
