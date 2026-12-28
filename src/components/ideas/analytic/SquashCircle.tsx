import { useState } from 'react';
import { C, Handle, Label, Plot, Poly, Ring, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { areaAt, areaReply, SQUASH, type AreaGuess } from './03-ellipse.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/SquashCircle.json';

const wording = bindMoment(wordingData, 'analytic/SquashCircle', ['k', 'kk', 'same'], 3);

const N = 20; const STRIPS = Array.from({ length: N }, (_, i) => { const x = -5 + ((i + 0.5) * 10) / N; return { x, h: Math.sqrt(25 - x * x) }; });
/** Moment 3: squash a circle. Each strip keeps its width, so the area shrinks as much as the heights. */
export default function SquashCircle() {
  const [guess, setGuess] = useState<AreaGuess>(''); const [k, setK] = useState(1); const [seen, setSeen] = useState<number[]>([1]);
  const move = (v: number) => { const n = snap(clamp(v, 0.2, 1), 0.05); setSeen((s) => [...new Set([...s, ...SQUASH.filter((q) => q >= Math.min(n, k) - 1e-9 && q <= Math.max(n, k) + 1e-9)])]); setK(n); };
  return (
    <Sim name="SquashCircle" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-5.8, 5.8]} y={[-5.6, 5.8]} aspect={0.98} axes={false} grid={false} label={`מעגל ברדיוס 5 שגובהו נכפל ב-${fmt(k)}`}>
          <Ring at={p(0, 0)} r={5} stroke={C.muted} width={1.5} dash="5 5" />
          {STRIPS.map(({ x, h }) => <Poly key={x} pts={[p(x - 0.25, -h * k), p(x + 0.25, -h * k), p(x + 0.25, h * k), p(x - 0.25, h * k)]} close stroke={C.b} width={1} fill={C.b} fillOpacity={0.18} />)}
          <Poly pts={Array.from({ length: 120 }, (_, i) => p(5 * Math.cos((i * Math.PI) / 60), 5 * k * Math.sin((i * Math.PI) / 60)))} close stroke={C.a} width={2.75} />
          <Seg a={p(0, 0)} b={p(5, 0)} stroke={C.fg} width={2.5} /><Seg a={p(0, 0)} b={p(0, 5 * k)} stroke={C.c} width={3} />
          <Label at={p(2.5, 0)} text="5" anchor="middle" dx={0} dy={20} /><Label at={p(0, 2.5 * k)} text={fmt(5 * k)} anchor="end" dx={-9} dy={5} fill={C.c} />
          <Handle at={p(0, 5 * k)} name="גובה הצורה" color={C.c} valueText={`חצי הגובה ${fmt(5 * k)}, שטח ${fmt(areaAt(k))}`} onMove={(q) => move(q.y / 5)} onArrow={(dx, dy) => move(k + (dx + dy) * 0.05)} />
        </Plot></>}>
      <Controls><Slider label="פי כמה הגובה" value={k} min={0.2} max={1} step={0.05} show={fmt(k)} onChange={move} /></Controls>
      <Live items={[{ text: `השטח $${fmt(areaAt(k))}$`, tone: C.b }, { text: `חלק מהמעגל: $${fmt(areaAt(k) / areaAt(1))}$`, strong: true }]} />
      <Reply {...areaReply(guess, seen)} />
      <Found caption={wording.caption} head={wording.headers} rows={SQUASH.map((q) => ({ key: String(q), seen: seen.includes(q), now: q === k, cells: [`$${q}$`, `$${fmt(5 * q)}$`, `$${fmt(areaAt(q))}$`] }))} />
    </Sim>
  );
}
