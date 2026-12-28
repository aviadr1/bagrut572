import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { HOUSES, PLACES, stopReply, walk, type StopGuess } from './03-center.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-statistics/BusStop.json';

const wording = bindMoment(wordingData, 'g10-statistics/BusStop', ['median', 'mean', 'half'], 2);

const NAMES: Record<number, string> = { 2: 'חציון', 4: 'ממוצע', 6: 'אמצע הקצוות' };
/** The walk of every house is a line of its own above the street; the reader moves the stop. */
export default function BusStop() {
  const [guess, setGuess] = useState<StopGuess | ''>(''); const [stop, setStop] = useState(9); const [seen, see] = useSeen<number>([]);
  const go = (v: number) => { const x = snap(clamp(v, 0, 12), 1); setStop(x); see(x); };
  return (
    <Sim name="BusStop" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.9, 12.9]} y={[-1.7, 6.2]} aspect={0.62} axes={false} grid={false} label={`תחנה במקום ${stop}. מרחקי ההליכה: ${HOUSES.map((h) => Math.abs(h - stop)).join(', ')}. ביחד ${walk(HOUSES, stop)}`}>
          {HOUSES.map((h, i) => { const y = 5.4 - i; return <g key={h}>
            <Seg a={p(h, 0)} b={p(h, y)} stroke={C.muted} width={1} dash="2 4" />
            {h !== stop && <Seg a={p(h, y)} b={p(stop, y)} stroke={C.a} width={4} />}<Dot at={p(h, y)} fill={C.a} r={5} />
          </g>; })}
          <Seg a={p(-0.6, 0)} b={p(12.6, 0)} stroke={C.axis} width={1.5} />
          <Seg a={p(stop, 0)} b={p(stop, 5.8)} stroke={C.b} width={2} />
          {[0, 2, 4, 6, 8, 10, 12].map((t) => <Label key={t} at={p(t, -1.35)} text={String(t)} anchor="middle" dx={0} dy={0} fill={C.muted} size={15} />)}
          <Handle k="stop" name="התחנה" at={p(stop, 0)} color={C.b} step={1} valueText={String(stop)} onMove={(z) => go(z.x)} onArrow={(dx, dy) => go(stop + dx + dy)} />
        </Plot></>}>
      <Controls><Slider label="מקום התחנה" value={stop} min={0} max={12} onChange={go} /></Controls>
      <Live items={[{ text: `ההליכות: $${HOUSES.map((h) => Math.abs(h - stop)).join('+')}$`, tone: C.a }, { text: `ביחד $${walk(HOUSES, stop)}$`, tone: C.b, strong: true }]} />
      <Reply {...stopReply(guess, PLACES.every((x) => seen.includes(x)))} />
      <Found caption={wording.caption} head={wording.headers} rows={PLACES.map((x) => ({ key: String(x), cells: [`${NAMES[x]}, $${x}$`, `$${walk(HOUSES, x)}$`], seen: seen.includes(x), now: x === stop }))} />
    </Sim>
  );
}
