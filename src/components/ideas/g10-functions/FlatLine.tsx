import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { flatReply, height, LINE, place, ROAD, type Axis, type FlatGuess } from './01-read-a-graph.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-functions/FlatLine.json';

const wording = bindMoment(wordingData, 'g10-functions/FlatLine', ['stands', 'drives', 'unknown'], 3);

/** Moment 1: the same line as a distance and as a speed. The car on the road shows what the flat part means. */
export default function FlatLine() {
  const [guess, setGuess] = useState<FlatGuess | ''>(''); const [axis, setAxis] = useState<Axis>('far'); const [t, setT] = useState(1); const [seen, see] = useSeen<string>([]);
  const mark = (a: Axis, v: number) => { if (v >= 3 && v <= 4) see(a); }; const go = (v: number) => { const n = clamp(snap(v, 0.25), 0, 5); setT(n); mark(axis, n); };
  const reply = flatReply(guess, seen.includes('far') && seen.includes('speed')); const y = height(t); const car = place(axis, t); const at = (km: number) => 0.2 + (km / ROAD) * 4.9;
  return (
    <Sim name="FlatLine" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.7, 5.6]} y={[-38, 76]} aspect={0.86} axes={false} grid={false} label={`שעה ${fmt(t)}, גובה הקו ${fmt(y)}, המכונית במרחק ${fmt(car)} קילומטרים`}>
          <Seg a={p(0, 0)} b={p(5.4, 0)} stroke={C.muted} width={1.5} /><Seg a={p(0, 0)} b={p(0, 70)} stroke={C.muted} width={1.5} />
          {[1, 2, 3, 4, 5].map((h) => <Label key={h} at={p(h, 0)} text={String(h)} dy={18} anchor="middle" fill={C.muted} size={14} />)}
          <Seg a={p(0, 60)} b={p(4, 60)} stroke={C.muted} width={1} dash="3 5" /><Label at={p(0, 60)} text="60" dx={-8} dy={5} anchor="end" fill={C.muted} size={14} />
          <Poly pts={LINE.map(([a, b]) => p(a, b))} stroke={C.a} width={3.5} /><Seg a={p(t, 0)} b={p(t, y)} stroke={C.b} width={2} dash="4 4" />
          <Seg a={p(0.2, -29)} b={p(5.1, -29)} stroke={C.fg} width={3} /><Seg a={p(0.2, -29)} b={p(at(car), -29)} stroke={C.d} width={6} opacity={0.5} /><Dot at={p(0.2, -29)} r={5} fill={C.fg} /><Dot at={p(at(car), -29)} r={10} fill={C.d} />
          <Handle at={p(t, y)} name="השעה" color={C.b} valueText={`שעה ${fmt(t)}`} onMove={(q) => go(q.x)} onArrow={(dx) => go(t + dx * 0.25)} />
        </Plot></>}>
      <Pick label="הציר האנכי:" value={axis} onChange={(a) => { setAxis(a); mark(a, t); }} options={[['far', 'מרחק מהבית, בק״מ'], ['speed', 'מהירות, בקמ״ש']]} />
      <Controls><Slider label="השעה" value={t} min={0} max={5} step={0.25} show={fmt(t)} onChange={go} /></Controls>
      <Live items={[{ text: axis === 'far' ? `מרחק מהבית לפי הקו: $${fmt(y)}$ ק״מ` : `מהירות לפי הקו: $${fmt(y)}$ קמ״ש`, tone: C.b }, { text: `המכונית במרחק $${fmt(car, 1)}$ ק״מ מהבית`, tone: C.d, strong: true }]} />
      <Reply {...reply} />
      <Found caption={wording.caption} head={wording.headers} rows={[{ key: 'far', cells: ['מרחק', '$60$ ק״מ מהבית', '$60$ ק״מ מהבית'], seen: seen.includes('far'), now: axis === 'far' }, { key: 'speed', cells: ['מהירות', '$60$ ק״מ מהבית', '$180$ ק״מ מהבית'], seen: seen.includes('speed'), now: axis === 'speed' }]} />
    </Sim>
  );
}
