import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { CREASE_ROWS, creaseAt, F, nearReply, type NearGuess } from './02-parabola.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/CreasePoint.json';

const wording = bindMoment(wordingData, 'analytic/CreasePoint', ['focus', 'edge', 'same'], 3);

const D = p(-1, 4);
/** Moment 2, the reason: walk along one crease and compare the way to F with the way to the edge. */
export default function CreasePoint() {
  const [guess, setGuess] = useState<NearGuess>(''); const [y, setY] = useState(4); const [seen, setSeen] = useState<number[]>([4]); const { q, toF, toEdge } = creaseAt(y);
  const move = (v: number) => { const n = snap(clamp(v, 1.8, 5.2), 0.1); setSeen((s) => [...new Set([...s, ...CREASE_ROWS.filter((k) => k >= Math.min(y, n) && k <= Math.max(y, n))])]); setY(n); };
  return (
    <Sim name="CreasePoint" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.8, 7.4]} y={[-0.9, 6.3]} aspect={0.783} axes={false} grid={false} label={`Q בגובה ${fmt(y)} על הקמט, עם המרחק ל-F ולשפה`}>
          <Seg a={p(-1, -2)} b={p(-1, 8)} stroke={C.fg} width={4} />
          <Seg a={p(-4, 0)} b={p(10, 7)} stroke={C.a} width={2.75} />
          <Seg a={D} b={q} stroke={C.b} width={1.75} dash="4 5" />
          <Seg a={q} b={F} stroke={C.b} width={3.5} /><Seg a={p(-1, y)} b={q} stroke={C.c} width={3.5} />
          <Dot at={F} r={6} fill={C.d} /><Dot at={D} r={5} fill={C.fg} />
          <Label at={F} text="F" dx={10} dy={16} fill={C.d} size={18} /><Label at={D} text="D" anchor="end" dx={-8} dy={-8} size={18} />
          <Handle at={q} name="נקודה על הקמט" label="Q" ldx={6} ldy={26} color={C.a} valueText={`מרחק ל-F ${fmt(toF)}, מרחק לשפה ${fmt(toEdge)}`} onMove={(z) => move((2 * (z.x + 4) + z.y) / 5)} onArrow={(dx, dy) => move(y + (dx + dy) * 0.1)} />
        </Plot></>}>
      <Controls><Slider label="הגובה של $Q$" value={y} min={1.8} max={5.2} step={0.1} show={fmt(y)} onChange={move} /></Controls>
      <Live items={[{ text: `אל $F$: $${fmt(toF)}$`, tone: C.b, strong: true }, { text: `אל השפה: $${fmt(toEdge)}$`, tone: C.c, strong: true }, { text: `אל $D$: $${fmt(toF)}$`, tone: C.b }]} />
      <Reply {...nearReply(guess, seen)} />
      <Found caption={wording.caption} head={wording.headers} rows={CREASE_ROWS.map((k) => ({ key: String(k), seen: seen.includes(k), now: k === y, cells: [`$${k}$`, `$${fmt(creaseAt(k).toF)}$`, `$${fmt(creaseAt(k).toEdge)}$`] }))} />
    </Sim>
  );
}
