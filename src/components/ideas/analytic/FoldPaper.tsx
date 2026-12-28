import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { ALL_FOLDS, curve, ENOUGH, F, foldReply, type FoldGuess } from './02-parabola.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/FoldPaper.json';

const wording = bindMoment(wordingData, 'analytic/FoldPaper', ['closed', 'open', 'lines'], 0);

const crease = (d: number) => (d === 0 ? [p(0, -9), p(0, 9)] : [p(-1, (2 * (-1 + (d * d) / 4)) / d), p(9, (2 * (9 + (d * d) / 4)) / d)]) as [ReturnType<typeof p>, ReturnType<typeof p>];
/** Moment 1: fold the edge of a sheet onto F again and again. The creases stay and wrap a curve. */
export default function FoldPaper() {
  const [guess, setGuess] = useState<FoldGuess>(''); const [d, setD] = useState(2); const [folds, setFolds] = useState<number[]>([2]); const reply = foldReply(guess, folds.length);
  const move = (v: number) => { const n = snap(clamp(v, -5, 5), 0.5); const lo = Math.min(d, n), hi = Math.max(d, n); setFolds((s) => [...new Set([...s, ...ALL_FOLDS.filter((k) => k >= lo && k <= hi)])]); setD(n); };
  const [a, b] = crease(d); const mid = p(0, d / 2);
  return (
    <Sim name="FoldPaper" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-2.3, 7.5]} y={[-5.3, 5.3]} aspect={1.05} axes={false} grid={false} label={`דף עם ${folds.length} קמטים`}>
          {folds.map((k) => { const [s, t] = crease(k); return <Seg key={k} a={s} b={t} stroke={C.a} width={1.4} opacity={0.6} />; })}
          {reply.done && <Poly pts={Array.from({ length: 81 }, (_, i) => curve(-5.6 + i * 0.14))} stroke={C.b} width={3.5} />}
          <Seg a={p(-1, -6)} b={p(-1, 6)} stroke={C.fg} width={4} />
          <Seg a={p(-1, d)} b={F} stroke={C.c} width={2} dash="4 5" /><Seg a={a} b={b} stroke={C.a} width={3} />
          <Dot at={mid} r={4} fill={C.c} /><Dot at={F} r={6} fill={C.d} />
          <Label at={F} text="F" dx={11} dy={6} fill={C.d} size={18} />
          <Handle at={p(-1, d)} name="נקודה על שפת הדף" label="D" ldx={-30} ldy={6} color={C.c} valueText={`גובה ${fmt(d)}, ${folds.length} קמטים`} onMove={(q) => move(q.y)} onArrow={(dx, dy) => move(d + (dx + dy) * 0.5)} />
        </Plot></>}>
      <Controls><Slider label="הגובה של $D$" value={d} min={-5} max={5} step={0.5} show={fmt(d)} onChange={move} />
        <Row><Btn primary onClick={() => setFolds(ALL_FOLDS)}>לקפל את כולם</Btn><Btn onClick={() => { setD(2); setFolds([2]); }}>דף חדש</Btn></Row></Controls>
      <Live items={[{ text: `קמטים: $${folds.length}$${folds.length < ENOUGH ? '' : ' (מספיק)'}`, tone: C.a, strong: true }]} />
      <Reply {...reply} />
    </Sim>
  );
}
