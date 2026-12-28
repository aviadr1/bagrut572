import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, rad, type P } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { HALF, hit, kindOf, NAMES, spotE, spotReply, type Kind, type SpotGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/TorchSpot.json';

const wording = bindMoment(wordingData, 'analytic/TorchSpot', ['two', 'three', 'four'], 0);

const WALL = -1.3; const TORCH = WALL - 1; const MID = 1.55;
/** Moment 1: one torch, one wall. Left: from the side. Right: the spot on the wall at the same heights. */
export default function TorchSpot() {
  const [guess, setGuess] = useState<SpotGuess>(''); const [t, setT] = useState(0); const [seen, setSeen] = useState<Kind[]>(['circle']); const kind = kindOf(spotE(t));
  const move = (v: number) => { setT(v); const k = kindOf(spotE(v)); setSeen((s) => (s.includes(k) ? s : [...s, k])); };
  const pts = Array.from({ length: 721 }, (_, i) => hit(t, Math.PI + ((i - 360) * Math.PI) / 360)).filter((q): q is P => q !== null && Math.hypot(q.x, q.y) < 60).map((q) => p(MID + q.x, q.y));
  const ray = (deg: number) => { const d = p(Math.cos(rad(deg)), Math.sin(rad(deg))); return p(TORCH + (d.x > 0.02 && d.y / d.x < 9 ? 1 : 9 * Math.max(0, d.x)), d.x > 0.02 && d.y / d.x < 9 ? d.y / d.x : 9 * d.y); };
  const top = ray(t + HALF), low = ray(t - HALF); const o = p(TORCH, 0); const back = p(TORCH - 0.35 * Math.cos(rad(t)), -0.35 * Math.sin(rad(t)));
  return (
    <Sim name="TorchSpot" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-2.8, 4]} y={[-1.25, 5.2]} aspect={0.949} axes={false} grid={false} label={`פנס בהטיה של ${t} מעלות. הכתם: ${NAMES[kind]}`}>
          <Poly pts={pts} close={kind === 'circle' || kind === 'ellipse'} stroke={C.a} width={3} fill={C.a} fillOpacity={0.2} />
          <Poly pts={[p(-9, -9), p(WALL, -9), p(WALL, 9), p(-9, 9)]} close stroke="none" fill="var(--plot-bg)" fillOpacity={1} />
          <Poly pts={[top, o, low]} stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.2} />
          <Seg a={p(WALL, -2)} b={p(WALL, 7)} stroke={C.fg} width={4} /><Seg a={back} b={o} stroke={C.b} width={9} /><Dot at={o} r={6} fill={C.b} />
          <Label at={p(MID, -1.25)} text="מלפנים" anchor="middle" dx={0} dy={-10} fill={C.muted} /><Label at={p(-2.05, -1.25)} text="מהצד" anchor="middle" dx={0} dy={-10} fill={C.muted} />
        </Plot></>}>
      <Controls><Slider label="הטיית הפנס" value={t} min={0} max={80} step={1} show={`${t}^\\circ`} onChange={move} /></Controls>
      <Live items={[{ text: `עכשיו: ${NAMES[kind]}`, tone: C.a, strong: true }, { text: `קצה הכתם: ${kind === 'circle' || kind === 'ellipse' ? `גובה $${fmt(Math.tan(rad(t + HALF)))}$` : 'אין, הוא פתוח'}`, tone: C.b }]} />
      <Reply {...spotReply(guess, seen)} />
    </Sim>
  );
}
