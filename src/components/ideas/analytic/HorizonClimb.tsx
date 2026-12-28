import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Ring, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { useGlide } from '../../../lib/plot/hooks';
import { add, fmt, p, scale } from '../../../lib/plot/math';
import { Found, Guess, Reply } from '../Story';
import { farReply, horizon, km, PLACES, type FarGuess } from './01-line-and-circle.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/HorizonClimb.json';

const wording = bindMoment(wordingData, 'analytic/HorizonClimb', ['near', 'mid', 'far'], 3);

const R = 4;
/** Moment 1: how far the horizon is, and how little it gains from height. The height in the picture is exaggerated. */
export default function HorizonClimb() {
  const [guess, setGuess] = useState<FarGuess>(''); const [i, setI] = useState(0); const [seen, setSeen] = useState<number[]>([]);
  const see = (j: number) => { setI(j); setSeen((s) => (s.includes(j) ? s : [...s, j])); };
  const h = useGlide(PLACES[i]!.draw); const cos = R / (R + h); const sin = Math.sqrt(1 - cos * cos); const T = p(R * sin, R * cos); const eye = p(0, R + h); const known = seen.includes(i);
  const back = p(-sin, -cos), along = p(-cos, sin), k = 0.32;
  return (
    <Sim name="HorizonClimb" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={(g) => { setGuess(g); see(i); }} options={wording.options} />
        <Plot x={[-4.6, 4.6]} y={[-0.5, 6.9]} aspect={0.805} axes={false} grid={false} label="כדור הארץ, העין מעליו, וקו הראייה שמשיק לו">
          <Ring at={p(0, 0)} r={R} stroke={C.a} width={2.75} fill={C.a} fillOpacity={0.07} />
          <Seg a={p(0, 0)} b={p(0, R)} stroke={C.muted} width={2} /><Seg a={p(0, R)} b={eye} stroke={C.c} width={4} />
          <Seg a={p(0, 0)} b={T} stroke={C.muted} width={2} /><Seg a={eye} b={T} stroke={C.b} width={3.5} />
          <Poly pts={[add(T, scale(back, k)), add(T, add(scale(back, k), scale(along, k))), add(T, scale(along, k))]} stroke={C.fg} width={1.5} />
          <Dot at={p(0, 0)} r={4} fill={C.muted} /><Dot at={eye} r={6} fill={C.c} /><Dot at={T} r={5} fill={C.b} />
          <Label at={p(0, 2)} text="R" anchor="end" dx={-9} dy={5} fill={C.muted} /><Label at={scale(T, 0.5)} text="R" dx={10} dy={12} fill={C.muted} />
          <Label at={p(0, R + h / 2)} text="h" anchor="end" dx={-10} dy={5} fill={C.c} />
          <Label at={p(T.x / 2, (eye.y + T.y) / 2)} text="d" dx={8} dy={-10} fill={C.b} size={18} />
        </Plot></>}>
      <Controls><Row label="עומדים על">{PLACES.map((s, j) => <Btn key={s.h} on={known && j === i} onClick={() => see(j)}>{s.name}</Btn>)}</Row></Controls>
      <Reply {...farReply(guess, seen)} />
      <Found caption={wording.caption} head={wording.headers}
        rows={PLACES.map((s, j) => ({ key: String(s.h), seen: seen.includes(j), now: known && j === i, cells: [`$${fmt(s.h)}$`, `$${km(s.h)}$`, `$${fmt(horizon(s.h) ** 2 / s.h, 2)}$`] }))} />
    </Sim>
  );
}
