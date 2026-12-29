import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { add, dist, fmt, p, scale, snap, sub, type P } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { DECOY, fits, QUAKE, quakeReply, STATIONS, type QuakeGuess } from './01-line-and-circle.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/QuakeStations.json';

const wording = bindMoment(wordingData, 'analytic/QuakeStations', ['one', 'two', 'many'], 0);

const TONE = [C.a, C.b, C.c];
/** Moment 3: a distance is a circle. Every station removes places. */
export default function QuakeStations() {
  const [guess, setGuess] = useState<QuakeGuess>(''); const [n, setN] = useState(1); const [seen, setSeen] = useState<number[]>([1]); const [q, setQ] = useState<P>(p(-6, 8)); const ok = fits(q, n);
  const move = (z: P) => { const spot = [QUAKE, DECOY].find((s) => n > 1 && dist(s, z) < 0.9); const A = STATIONS[0]; const r = dist(z, A.at); setQ(spot ?? (Math.abs(r - A.r) < 0.6 ? add(A.at, scale(sub(z, A.at), A.r / r)) : p(snap(z.x, 0.1), snap(z.y, 0.1)))); };
  const choose = (k: number) => { setN(k); setSeen((s) => [...new Set([...s, k])]); };
  return (
    <Sim name="QuakeStations" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-11, 17]} y={[-11, 16]} aspect={0.964} label={`מעגלים סביב ${n} תחנות, ונקודה לבדיקה`}>
          {STATIONS.slice(0, n).map((s, i) => <Ring key={s.name} at={s.at} r={s.r} stroke={TONE[i]} width={2.5} />)}
          {STATIONS.slice(0, n).map((s, i) => <Seg key={s.name} a={s.at} b={q} stroke={TONE[i]} width={1.5} dash="4 5" />)}
          {n > 1 && <Dot at={DECOY} r={6} fill={n > 2 ? C.muted : C.d} hollow />}{n > 1 && <Dot at={QUAKE} r={7} fill={C.d} hollow />}
          {STATIONS.slice(0, n).map((s, i) => <Dot key={s.name} at={s.at} r={5} fill={TONE[i]} />)}
          {STATIONS.slice(0, n).map((s, i) => <Label key={s.name} at={s.at} text={s.name} anchor={i === 2 ? 'start' : 'end'} dx={i === 2 ? 10 : -9} dy={i === 2 ? 6 : 18} fill={TONE[i]} size={18} />)}
          <Handle at={q} name="מקום לבדיקה" color={C.d} valueText={STATIONS.slice(0, n).map((s) => `מרחק ${fmt(dist(q, s.at), 1)} מתחנה ${s.name}`).join(', ')} onMove={move} onArrow={(dx, dy) => setQ(p(snap(q.x + dx * 0.4, 0.2), snap(q.y + dy * 0.4, 0.2)))} />
        </Plot></>}>
      <Controls>
        <Row label="תחנות">{[1, 2, 3].map((k) => <Btn key={k} on={k === n} onClick={() => choose(k)}>{['אחת', 'שתיים', 'שלוש'][k - 1]!}</Btn>)}</Row>
        {n > 1 && <Row label="להזיז את הנקודה"><Btn onClick={() => setQ(QUAKE)}>לחיתוך העליון</Btn><Btn onClick={() => setQ(DECOY)}>לחיתוך התחתון</Btn></Row>}
      </Controls>
      <Live items={[...STATIONS.slice(0, n).map((s, i) => ({ text: `מ $${s.name}$: $${fmt(dist(q, s.at), 1)}$ מתוך $${s.r}$`, tone: TONE[i] })), { text: ok ? 'המקום מתאים' : 'המקום לא מתאים', strong: true }]} />
      <Reply {...quakeReply(guess, seen)} />
    </Sim>
  );
}
