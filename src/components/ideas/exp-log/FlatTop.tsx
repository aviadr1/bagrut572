import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { flatReply, loss, many, MISSES, type FlatGuess } from './06-optimization.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/FlatTop.json';

const wording = bindMoment(wordingData, 'exp-log/FlatTop', ['same', 'ten', 'two'], 2);

const BEST = 1 / Math.E;
/** Miss the best x by some percent and see how little height is lost. */
export default function FlatTop() {
  const [guess, setGuess] = useState<FlatGuess | ''>(''); const [d, setD] = useState(0); const [seen, see] = useSeen<number>([]);
  const go = (v: number) => { const s = clamp(snap(v, 5), -80, 120); setD(s); see(s); }; const x = BEST * (1 + d / 100); const y = many(x); const lost = 100 * loss(d / 100);
  return (
    <Sim name="FlatTop" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.11, 1.08]} y={[-0.05, 0.47]} aspect={0.75} yName="P" label={`הגרף של מינוס x כפול ln x. סטייה של ${d} אחוז, הפסד של ${fmt(lost, 1)} אחוז`}>
          <Seg a={p(0, BEST)} b={p(1.08, BEST)} stroke={C.muted} width={1.5} dash="5 5" />
          <Fn f={many} from={0} to={1} stroke={C.a} />
          <Dot at={p(BEST, BEST)} r={4.5} fill={C.fg} />
          {d !== 0 && <><Seg a={p(x, y)} b={p(x, BEST)} stroke={C.b} width={4} /><Label at={p(x, BEST)} text={`-${fmt(lost, 1)}%`} anchor="middle" dx={0} dy={-10} fill={C.b} /></>}
          <Handle at={p(x, y)} name="נקודה על הגרף" color={C.a} valueText={`סטייה ${d} אחוז, הפסד ${fmt(lost, 1)} אחוז`} onMove={(q) => go((q.x / BEST - 1) * 100)} onArrow={(dx, dy) => go(d + (dx + dy) * 5)} />
        </Plot></>}>
      <Controls><Slider label="הסטייה מהערך הטוב ביותר" value={d} min={-80} max={120} step={5} show={`${d}\\%`} onChange={go} /></Controls>
      <Live items={[{ text: `$x=${fmt(x)}$` }, { text: `הסיכוי $${fmt(y, 3)}$` }, { text: `הפסד $${fmt(lost, 1)}\\%$`, tone: C.b, strong: true }]} />
      <Reply {...flatReply(guess, seen.includes(20))} />
      <Found caption={wording.caption} head={wording.headers} rows={MISSES.map((m) => ({ key: String(m), cells: [`$+${m}\\%$`, `$${fmt(100 * loss(m / 100), 1)}\\%$`], seen: seen.includes(m), now: m === d }))} />
    </Sim>
  );
}
