import { useState } from 'react';
import { Arc, C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, p, rad } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { ANGLES, percentReply, tanDeg, type PercentGuess } from './01-ratios.story';

/** 100 metres along the ground: which angle gives which rise. */
export default function SlopePercent() {
  const [guess, setGuess] = useState<PercentGuess | ''>(''); const [t, setT] = useState(5); const [seen, see] = useSeen<number>([5]);
  const go = (v: number) => { const n = clamp(Math.round(v), 1, 50); see(n); setT(n); };
  const h = 100 * tanDeg(t);
  return (
    <Sim name="SlopePercent" title="מעלות ואחוזים" ask="הדרך נמשכת $100$ מטרים אופקית. סובבו אותה."
      stage={<>
        <Guess ask="הרחוב עולה $35$ מטרים על כל $100$ מטרים אופקיים. מהי הזווית שלו?" value={guess} onChange={setGuess} options={[['a35', '$35^\\circ$'], ['a31', 'בערך $31^\\circ$'], ['a19', 'בערך $19^\\circ$']]} />
        <Plot x={[-12, 128]} y={[-14, 126]} aspect={0.86} axes={false} grid={false} label={`דרך בזווית ${t} מעלות. על 100 מטרים אופקיים היא עולה ${h.toFixed(1)} מטרים`}>
          <Seg a={p(0, 35)} b={p(100, 35)} stroke={C.muted} width={1.25} dash="5 5" /><Label at={p(0, 35)} text="35" anchor="start" dx={0} dy={-7} fill={C.muted} />
          <Poly pts={[p(0, 0), p(100, 0), p(100, h)]} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.14} />
          <Seg a={p(0, 0)} b={p(100, 0)} stroke={C.b} width={4} /><Seg a={p(100, 0)} b={p(100, h)} stroke={C.c} width={4} />
          <Arc at={p(0, 0)} rpx={34} a={0} b={t} stroke={C.fg} />
          <Label at={p(50, 0)} text="100" anchor="middle" dx={0} dy={19} fill={C.b} /><Label at={p(100, h / 2)} text={h.toFixed(1)} dx={10} dy={5} fill={C.c} />
          <Handle at={p(100, h)} name="קצה הדרך" color={C.a} valueText={`זווית ${t} מעלות, עלייה ${h.toFixed(1)} מטרים`} onMove={(q) => go(Math.atan2(Math.max(q.y, 0), 100) / rad(1))} onArrow={(dx, dy) => go(t + dx + dy)} />
        </Plot></>}>
      <Controls><Slider label="הזווית" value={t} min={1} max={50} show={`${t}°`} onChange={go} /></Controls>
      <Live items={[{ text: `זווית $${t}^\\circ$` }, { text: `עלייה $${h.toFixed(1)}$ על $100$`, tone: C.c }, { text: `היחס $${tanDeg(t).toFixed(3)}$`, strong: true }]} />
      <Reply {...percentReply(guess, seen.includes(19))} />
      <Found caption="עלייה על 100 מטרים לפי הזווית" head={['זווית', 'עלייה על $100$', 'היחס']} rows={ANGLES.map((a) => ({ key: String(a), cells: [`$${a}^\\circ$`, `$${(100 * tanDeg(a)).toFixed(1)}$`, `$${tanDeg(a).toFixed(3)}$`], seen: seen.includes(a), now: a === t }))} />
    </Sim>
  );
}
