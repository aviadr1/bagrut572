import { useState } from 'react';
import { C, Handle, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p } from '../../../lib/plot/math';
import { Cells } from '../../sims/g10-lines/grid';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { area, BASE, HIGH, perimeter, slideReply, TOPS, type SlideGuess } from './04-shapes.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-lines/SlideTop.json';

const wording = bindMoment(wordingData, 'g10-lines/SlideTop', ['grow', 'shrink', 'same'], 3);

/** Moment 2: the top slides on a rail parallel to the base. The area stays, the perimeter does not. */
export default function SlideTop() {
  const [guess, setGuess] = useState<SlideGuess | ''>(''); const [x, setX] = useState(4); const [seen, see] = useSeen<number>([]);
  const move = (n: number) => { const s = clamp(Math.round(n), -1, 13); setX(s); if ((TOPS as readonly number[]).includes(s)) see(s); };
  return (
    <Sim name="SlideTop" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-2, 14]} y={[-1.5, 6]} aspect={7.5 / 16} axes={false} grid={false} label={`משולש שהקודקוד שלו ב־${x}`}>
          <Cells x={[-2, 14]} y={[-1.5, 6]} />
          <Seg a={p(-2, HIGH)} b={p(14, HIGH)} stroke={C.muted} width={4} opacity={0.6} />
          <Poly pts={[p(0, 0), p(BASE, 0), p(x, HIGH)]} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.18} />
          <Seg a={p(x, HIGH)} b={p(x, 0)} stroke={C.b} width={2} dash="6 5" />{x > BASE && <Seg a={p(BASE, 0)} b={p(x, 0)} stroke={C.muted} width={1.5} dash="3 4" />}
          <Handle at={p(x, HIGH)} name="C" label="C" color={C.b} step={1} valueText={`${x}`} onMove={(q) => move(q.x)} onArrow={(dx, dy) => move(x + (dx || dy))} />
        </Plot></>}>
      <Controls><Slider label="מקום הקודקוד" value={x} min={-1} max={13} onChange={move} /></Controls>
      <Live items={[{ text: `שטח $${area()}$`, tone: C.a, strong: true }, { text: `היקף $${fmt(perimeter(x))}$`, tone: C.b }]} />
      <Reply {...slideReply(guess, seen.length === TOPS.length)} />
      <Found caption={wording.caption} head={wording.headers} rows={TOPS.map((s) => ({ key: `${s}`, seen: seen.includes(s), now: s === x, cells: [`$${s}$`, `$${area()}$`, `$${fmt(perimeter(s))}$`] }))} />
    </Sim>
  );
}
