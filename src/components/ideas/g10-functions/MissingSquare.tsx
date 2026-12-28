import { useState } from 'react';
import { C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { area, areaReply, D_ROWS, type AreaGuess } from './02-linear-and-quadratic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-functions/MissingSquare.json';

const wording = bindMoment(wordingData, 'g10-functions/MissingSquare', ['same', 'more', 'less'], 3);

const box = (w: number, h: number) => [p(0, 0), p(w, 0), p(w, h), p(0, h)];
/** Moment 2: rectangles with one perimeter. Moving d from one side to the other always loses a small square of side d. */
export default function MissingSquare() {
  const [guess, setGuess] = useState<AreaGuess | ''>(''); const [d, setD] = useState(0); const [seen, see] = useSeen<number>([0]);
  const go = (v: number) => { const n = clamp(snap(v, 0.5), -4, 4); setD(n); see(n); }; const w = 5 + d, h = 5 - d, k = Math.abs(d);
  const reply = areaReply(guess, seen.some((v) => v >= 1) && seen.some((v) => v <= -1)); const hit = (r: number) => seen.includes(r) || seen.includes(-r);
  // The strip that was cut off, laid against the other side, does not reach the end: a square of side |d| is missing.
  const strip = d > 0 ? { at: [p(5, 0), p(w, 0), p(w, h), p(5, h)], gap: [p(5, h), p(w, h), p(w, 5), p(5, 5)] } : { at: [p(0, 5), p(w, 5), p(w, h), p(0, h)], gap: [p(w, 5), p(5, 5), p(5, h), p(w, h)] };
  return (
    <Sim name="MissingSquare" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1, 10]} y={[-1.2, 9.8]} aspect={1} axes={false} grid={false} label={`מלבן ${fmt(w)} על ${fmt(h)}, שטח ${fmt(area(d))}`}>
          <Poly pts={box(5, 5)} close stroke={C.muted} width={1.5} dash="4 5" />
          <Poly pts={box(w, h)} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.18} />
          {k > 0 && <><Poly pts={strip.at} close stroke={C.a} width={1} fill={C.a} fillOpacity={0.25} /><Poly pts={strip.gap} close stroke={C.d} width={2.5} fill={C.d} fillOpacity={0.35} /></>}
          <Seg a={p(0, 0)} b={p(w, 0)} stroke={C.b} width={4} /><Seg a={p(0, 0)} b={p(0, h)} stroke={C.c} width={4} />
          <Label at={p(w / 2, 0)} text={fmt(w)} dy={22} anchor="middle" fill={C.b} size={17} /><Label at={p(0, h / 2)} text={fmt(h)} dx={-10} dy={5} anchor="end" fill={C.c} size={17} />
          <Handle at={p(w, h)} name="הפינה" color={C.a} valueText={`${fmt(w)} על ${fmt(h)}`} onMove={(q) => go((q.x - q.y) / 2)} onArrow={(dx, dy) => go(d + (dx - dy) * 0.5)} />
        </Plot></>}>
      <Controls><Slider label="כמה עבר מצלע לצלע" value={d} min={-4} max={4} step={0.5} show={fmt(d)} onChange={go} /></Controls>
      <Live items={[{ text: `$${fmt(w)}\\times${fmt(h)}$` }, { text: `שטח $${fmt(area(d))}$`, tone: C.a, strong: true }, { text: k ? `חסר $${fmt(k * k)}$` : 'ריבוע', tone: C.d }]} />
      <Reply {...reply} />
      <Found caption={wording.caption} head={wording.headers} rows={D_ROWS.map((r) => ({ key: String(r), cells: [`$${r}$`, `$${area(r)}$`, `$${25 - area(r)}$`], seen: hit(r), now: k === r }))} />
    </Sim>
  );
}
