import { useState } from 'react';
import { Arc, C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { argDeg, clamp, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { TILTS, cosDeg, sinDeg, squareReply, type SquareGuess } from './02-values.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-trig/SquareSum.json';

const wording = bindMoment(wordingData, 'g10-trig/SquareSum', ['up', 'same', 'down'], 4);

/** Squares on the two legs of a triangle whose hypotenuse is 1. */
export default function SquareSum() {
  const [guess, setGuess] = useState<SquareGuess | ''>(''); const [t, setT] = useState(30); const [seen, see] = useSeen<number>([30]);
  const go = (v: number) => { const n = clamp(Math.round(v / 5) * 5, 10, 80); TILTS.filter((s) => s >= Math.min(t, n) && s <= Math.max(t, n)).forEach(see); setT(n); };
  const x = cosDeg(t), y = sinDeg(t);
  return (
    <Sim name="SquareSum" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.25, 1.65]} y={[-1.08, 1.16]} aspect={1.179} axes={false} grid={false} label={`משולש ישר זווית עם יתר 1 וזווית ${t} מעלות, וריבועים על שני הניצבים`}>
          <Poly pts={[p(0, 0), p(x, 0), p(x, -x), p(0, -x)]} close stroke={C.b} width={2} fill={C.b} fillOpacity={0.2} />
          <Poly pts={[p(x, 0), p(x + y, 0), p(x + y, y), p(x, y)]} close stroke={C.c} width={2} fill={C.c} fillOpacity={0.2} />
          <Poly pts={[p(0, 0), p(x, 0), p(x, y)]} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.14} />
          <Seg a={p(0, 0)} b={p(x, 0)} stroke={C.b} width={4} /><Seg a={p(x, 0)} b={p(x, y)} stroke={C.c} width={4} />
          <Arc at={p(0, 0)} rpx={24} a={0} b={t} stroke={C.fg} />
          <Label at={p(x / 2 - 0.09 * y, y / 2 + 0.09 * x)} text="1" anchor="middle" dx={0} dy={4} fill={C.a} />
          <Label at={p(x / 2, -x / 2)} text={(x * x).toFixed(2)} anchor="middle" dx={0} dy={5} fill={C.b} />
          <Label at={p(x + y / 2, y / 2)} text={(y * y).toFixed(2)} anchor="middle" dx={0} dy={5} fill={C.c} />
          <Handle at={p(x, y)} name="קצה היתר" color={C.a} valueText={`${t} מעלות`} onMove={(q) => { const a = argDeg(q) ?? 0; go(a > 225 ? 0 : a); }} onArrow={(dx, dy) => go(t + (dy - dx) * 5)} />
        </Plot></>}>
      <Controls><Slider label="הזווית" value={t} min={10} max={80} step={5} show={`${t}°`} onChange={go} /></Controls>
      <Live items={[{ text: `סכום הניצבים $${(x + y).toFixed(2)}$` }, { text: `סכום השטחים $${(x * x + y * y).toFixed(2)}$`, strong: true }]} />
      <Reply {...squareReply(guess, seen.includes(60))} />
      <Found caption={wording.caption} head={wording.headers} rows={TILTS.map((s) => { const a = sinDeg(s), b = cosDeg(s); return { key: String(s), cells: [`$${s}^\\circ$`, `$${(a * a).toFixed(2)}$`, `$${(b * b).toFixed(2)}$`, `$${(a * a + b * b).toFixed(2)}$`], seen: seen.includes(s), now: s === t }; })} />
    </Sim>
  );
}
