import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { join, passed } from '../answer';
import { Found, Guess, Live, Reply } from '../Story';
import { rect } from './shapes';
import { foldReply, half, RATIOS, type FoldGuess } from './02-powers-and-roots.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-algebra/FoldSheet.json';

const wording = bindMoment(wordingData, 'g10-algebra/FoldSheet', ['mid', 'root', 'two'], 2);

/** Moment 1: the only sheet whose half has the same shape. */
export default function FoldSheet() {
  const [guess, setGuess] = useState<FoldGuess | ''>(''); const [r, setR] = useState(1.8); const [seen, setSeen] = useState<number[]>([]);
  const h = half(r); const go = (v: number) => { setSeen((s) => join(s, passed(RATIOS, r, v))); setR(v); };
  // The half sheet, turned upright and enlarged to the same width as the whole one.
  return (
    <Sim name="FoldSheet" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.25, 2.85]} y={[-0.32, 2.12]} aspect={0.78} axes={false} grid={false} label={`הדף ארוך פי ${r}, והחצי ארוך פי ${h.toFixed(2)}`}>
          <Poly pts={rect(0, 0, 1, r)} close stroke={C.a} fill={C.a} fillOpacity={0.2} width={2.5} />
          <Seg a={p(0, r / 2)} b={p(1, r / 2)} stroke={C.muted} dash="6 5" />
          <Poly pts={rect(1.6, 0, 1, h)} close stroke={C.b} fill={C.b} fillOpacity={0.25} width={2.5} />
          <Label at={p(0.5, 0)} text="הדף" dx={0} dy={22} anchor="middle" fill={C.a} /><Label at={p(2.1, 0)} text="החצי" dx={0} dy={22} anchor="middle" fill={C.b} />
        </Plot></>}>
      <Controls><Slider label="אורך הדף חלקי רוחבו" value={r} min={1.2} max={2} step={0.01} show={r.toFixed(2)} onChange={go} /></Controls>
      <Live items={[{ text: `הדף: פי $${r.toFixed(2)}$`, tone: C.a }, { text: `החצי: פי $${h.toFixed(2)}$`, tone: C.b, strong: true }]} />
      <Reply {...foldReply(guess, seen.includes(1.41))} />
      <Found caption={wording.caption} head={wording.headers} rows={RATIOS.map((q) => ({ key: String(q), seen: seen.includes(q), now: Math.abs(q - r) < 1e-9, cells: [`$${q}$`, `$${half(q).toFixed(2)}$`] }))} />
    </Sim>
  );
}
