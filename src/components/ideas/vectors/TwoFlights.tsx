import { useState } from 'react';
import { Arrow, C, Dot, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, sub } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from './moment';
import { clock, flightReply, MOMENTS, planes, type FlightGuess } from './05-distances.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/TwoFlights.json';

const wording = bindMoment(wordingData, 'vectors/TwoFlights', ['a', 'b', 'between'], 2);

/** Two aircraft in time. Seen from B, the other one moves on a line, and the closest moment is a perpendicular. */
export default function TwoFlights() {
  const [guess, setGuess] = useState<FlightGuess | ''>(''); const { v: k, move, seen, has } = useStops(6, MOMENTS); const [fromB, setFromB] = useState(false); const { a, b, d } = planes(k); const O = p(0, 0); const rel = (s: number) => { const q = planes(s); return sub(q.a, q.b); };
  return (
    <Sim name="TwoFlights" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        {fromB ? <Plot x={[-34, 26]} y={[-13, 44]} aspect={0.95} axes={false} label={`מה שרואים מתוך B: המטוס A במרחק ${fmt(d, 1)} קילומטר`}>
          <Arrow a={rel(0)} b={rel(20)} stroke={C.a} width={2} dash="6 5" /><Seg a={O} b={rel(k)} stroke={C.c} width={4} />
          <Dot at={rel(k)} r={8} fill={C.a} /><Label at={rel(k)} text="A" fill={C.a} size={20} dx={11} dy={-9} /><Dot at={O} r={8} fill={C.b} /><Label at={O} text="B" anchor="end" fill={C.b} size={20} dx={-12} dy={18} />
        </Plot> : <Plot x={[-34, 26]} y={[-43, 14]} aspect={0.95} axes={false} label={`שני מטוסים, המרחק ביניהם ${fmt(d, 1)} קילומטר`}>
          <Arrow a={p(-32, 0)} b={p(25, 0)} stroke={C.a} width={2} dash="6 5" /><Arrow a={p(0, -42)} b={p(0, 13)} stroke={C.b} width={2} dash="6 5" /><Seg a={a} b={b} stroke={C.c} width={4} />
          <Dot at={a} r={8} fill={C.a} /><Label at={a} text="A" anchor="middle" fill={C.a} size={20} dx={0} dy={-14} /><Dot at={b} r={8} fill={C.b} /><Label at={b} text="B" fill={C.b} size={20} dx={13} dy={7} />
        </Plot>}</>}>
      <Controls><Slider label="הזמן (דקות ושניות)" value={k} min={0} max={20} step={1} show={clock(k)} onChange={move} /><Row label="מבט"><Btn on={!fromB} onClick={() => setFromB(false)}>מהקרקע</Btn><Btn on={fromB} onClick={() => setFromB(true)}>מתוך $B$</Btn></Row></Controls>
      <Live items={[{ text: `זמן $${clock(k)}$` }, { text: `המרחק ביניהם $${fmt(d, 1)}$ ק״מ`, tone: C.c, strong: true }]} />
      <Reply {...flightReply(guess, has(12, 14, 16))} />
      <Found caption={wording.caption} head={wording.headers} rows={MOMENTS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === k, cells: [`$${clock(s)}$`, `$${fmt(planes(s).d, 1)}$`] }))} />
    </Sim>
  );
}
