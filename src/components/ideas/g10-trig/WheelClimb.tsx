import { useState } from 'react';
import { Arc, C, Dot, Handle, Label, Plot, Poly, Ring, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { argDeg, clamp, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { TIMES, cosDeg, sinDeg, wheelReply, type WheelGuess } from './02-values.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-trig/WheelClimb.json';

const wording = bindMoment(wordingData, 'g10-trig/WheelClimb', ['third', 'half', 'most'], 3);

/** A quarter turn of a big wheel: the angle grows evenly, the height does not. */
export default function WheelClimb() {
  const [guess, setGuess] = useState<WheelGuess | ''>(''); const [t, setT] = useState(5); const [seen, see] = useSeen<number>([0]);
  const go = (v: number) => { const n = clamp(Math.round(v), 0, 90); TIMES.filter((s) => s >= Math.min(t, n) && s <= Math.max(t, n)).forEach(see); setT(n); };
  const x = cosDeg(t), y = sinDeg(t); const percent = Math.round(100 * y);
  return (
    <Sim name="WheelClimb" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.12, 1.42]} y={[-0.42, 1.16]} aspect={0.622} axes={false} grid={false} label={`גלגל ענק. עברו ${t} שניות והקרון עלה ${percent} אחוז מהגובה`}>
          <Ring at={p(0, 0)} r={1} stroke={C.muted} width={2} /><Seg a={p(-1.05, 0)} b={p(1.05, 0)} stroke={C.muted} width={1} dash="3 5" />
          <Poly pts={[p(0, 0), p(x, 0), p(x, y)]} close stroke="none" fill={C.a} fillOpacity={0.14} />
          <Seg a={p(0, 0)} b={p(x, y)} stroke={C.a} width={2.5} /><Seg a={p(0, 0)} b={p(x, 0)} stroke={C.b} width={3.5} /><Seg a={p(x, 0)} b={p(x, y)} stroke={C.c} width={4} />
          <Arc at={p(0, 0)} rpx={24} a={0} b={t} stroke={C.fg} /><Dot at={p(0, 0)} r={3.5} fill={C.fg} />
          <Label at={p(1.05, 0)} text={`${percent}%`} dx={6} dy={-8} fill={C.c} />
          <Handle at={p(x, y)} name="הקרון" color={C.a} valueText={`${t} מעלות, ${percent} אחוז מהגובה`} onMove={(q) => { const a = argDeg(q) ?? 0; go(a > 225 ? 0 : a); }} onArrow={(dx, dy) => go(t - dx + dy)} />
        </Plot></>}>
      <Controls><Slider label="הזמן בשניות" value={t} min={0} max={90} show={String(t)} onChange={go} /></Controls>
      <Live items={[{ text: `הזווית $${t}^\\circ$` }, { text: `מהרדיוס, אופקית $${x.toFixed(2)}$`, tone: C.b }, { text: `מהרדיוס, למעלה $${y.toFixed(2)}$`, tone: C.c, strong: true }]} />
      <Reply {...wheelReply(guess, seen.includes(30))} />
      <Found caption={wording.caption} head={wording.headers} rows={TIMES.map((s) => ({ key: String(s), cells: [`$${s}$`, `$${Math.round((100 * s) / 90)}\\%$`, `$${Math.round(100 * sinDeg(s))}\\%$`], seen: seen.includes(s), now: s === t }))} />
    </Sim>
  );
}
