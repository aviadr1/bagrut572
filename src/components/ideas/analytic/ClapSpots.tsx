import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap, type P } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { A, B, clapReply, DIFF, placeAt, toA, toB, type ClapGuess } from './04-hyperbola.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/ClapSpots.json';

const wording = bindMoment(wordingData, 'analytic/ClapSpots', ['one', 'two', 'many'], 0);

const HINTS = [0, 30, -30, 60, -60, 75, -75];
/** Moment 1: hunt for places that are closer to B by 34 m. Each one found leaves a mark. */
export default function ClapSpots() {
  const [guess, setGuess] = useState<ClapGuess>(''); const [q, setQ] = useState<P>(p(5, 50)); const [marks, setMarks] = useState<number[]>([]);
  const diff = toA(q) - toB(q); const hit = Math.abs(diff - DIFF) < 0.05; const reply = clapReply(guess, marks.length);
  const put = (y: number) => { setQ(placeAt(y)); setMarks((s) => (s.some((m) => Math.abs(m - y) < 12) ? s : [...s, y])); };
  const move = (z: P, grip = 4) => { const y = snap(clamp(z.y, -80, 80), 1); const on = placeAt(y); if (Math.abs(z.x - on.x) < grip) put(y); else setQ(p(snap(clamp(z.x, -72, 97), 1), y)); };
  return (
    <Sim name="ClapSpots" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-75, 100]} y={[-86, 86]} aspect={0.983} axes={false} label={`מוחא הכף במרחק ${fmt(toA(q), 1)} מ-A ו-${fmt(toB(q), 1)} מ-B`}>
          {reply.done && <Poly pts={Array.from({ length: 91 }, (_, i) => placeAt(-90 + i * 2))} stroke={C.d} width={3} />}
          <Seg a={A} b={q} stroke={C.a} width={2.5} /><Seg a={B} b={q} stroke={C.b} width={2.5} />
          {marks.map((y) => <Dot key={y} at={placeAt(y)} r={5} fill={C.d} />)}
          <Dot at={A} r={6} fill={C.a} /><Dot at={B} r={6} fill={C.b} />
          <Label at={A} text="A" anchor="middle" dx={0} dy={q.y > 0 ? 26 : -14} fill={C.a} size={18} /><Label at={B} text="B" anchor="middle" dx={6} dy={q.y > 0 ? 26 : -14} fill={C.b} size={18} />
          <Handle at={q} name="מוחא הכף" color={hit ? C.d : C.fg} valueText={`הפרש ${fmt(diff, 1)} מטר`} onMove={move} onArrow={(dx, dy) => (hit && dx ? setQ(p(clamp(q.x + dx * 6, -72, 97), q.y)) : hit ? put(clamp(q.y + dy * 4, -80, 80)) : move(p(q.x + dx * 4, q.y + dy * 4), 3))} />
        </Plot></>}>
      <Controls><Row><Btn onClick={() => { const y = HINTS.find((h) => !marks.some((m) => Math.abs(m - h) < 12)); if (y !== undefined) put(y); }}>הראו מקום נוסף</Btn></Row></Controls>
      <Live items={[{ text: `עד $A$: $${fmt(toA(q), 1)}$`, tone: C.a }, { text: `עד $B$: $${fmt(toB(q), 1)}$`, tone: C.b }, { text: `ההפרש $${fmt(diff, 1)}$`, tone: hit ? C.d : undefined, strong: true }]} />
      <Reply {...reply} />
    </Sim>
  );
}
