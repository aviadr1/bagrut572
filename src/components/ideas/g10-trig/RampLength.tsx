import { useState } from 'react';
import { C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { DOOR, RAMP, RAMPS, angleOf, rampReply, type RampGuess } from './01-ratios.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-trig/RampLength.json';

const wording = bindMoment(wordingData, 'g10-trig/RampLength', ['m1', 'm3', 'm7'], 3);

const TOP = 8.4;
/** The height is fixed and the ratio is limited, so the length follows. */
export default function RampLength() {
  const [guess, setGuess] = useState<RampGuess | ''>(''); const [d, setD] = useState(1.2); const [seen, see] = useSeen<number>([1.2]);
  const go = (v: number) => { const n = clamp(snap(v, 0.3), 1.2, TOP); [...RAMPS].filter((w) => w >= Math.min(d, n) - 1e-9 && w <= Math.max(d, n) + 1e-9).forEach(see); setD(n); };
  const ok = d >= RAMP - 1e-9;
  return (
    <Sim name="RampLength" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.7, 9.5]} y={[-0.9, 2.2]} aspect={0.304} axes={false} grid={false} label={`רמפה שעולה 0.6 מטר לאורך ${fmt(d)} מטרים על הקרקע`}>
          <Seg a={p(-0.5, 0)} b={p(9.3, 0)} stroke={C.muted} width={1.5} />
          <Poly pts={[p(0, 0), p(0, DOOR), p(-0.6, DOOR), p(-0.6, 0)]} close stroke={C.muted} width={1.5} fill={C.muted} fillOpacity={0.25} />
          <Poly pts={[p(0, 0), p(d, 0), p(0, DOOR)]} close stroke={ok ? C.a : C.c} width={2.5} fill={ok ? C.a : C.c} fillOpacity={0.18} />
          <Label at={p(d / 2, 0)} text={fmt(d)} anchor="middle" dx={0} dy={19} fill={C.b} /><Label at={p(0, DOOR)} text="0.6" anchor="middle" dx={0} dy={-10} />
          <Handle at={p(d, 0)} name="תחתית הרמפה" color={ok ? C.a : C.c} valueText={`${fmt(d)} מטרים על הקרקע`} onMove={(q) => go(q.x)} onArrow={(dx, dy) => go(d + (dx + dy) * 0.3)} />
        </Plot></>}>
      <Controls><Slider label="המרחק על הקרקע" value={d} min={1.2} max={TOP} step={0.3} show={fmt(d)} onChange={go} /></Controls>
      <Live items={[{ text: `זווית $${angleOf(DOOR / d).toFixed(1)}^\\circ$` }, { text: `היחס $${(DOOR / d).toFixed(3)}$`, strong: true }, { text: ok ? 'לא יותר מ־$\\frac1{12}$' : 'תלול מדי: יותר מ־$\\frac1{12}$', tone: ok ? C.a : C.c }]} />
      <Reply {...rampReply(guess, seen.includes(7.2))} />
      <Found caption={wording.caption} head={wording.headers} rows={RAMPS.map((w) => ({ key: String(w), cells: [`$${w}$`, `$${(DOOR / w).toFixed(3)}$`, `$${angleOf(DOOR / w).toFixed(1)}^\\circ$`], seen: seen.includes(w), now: Math.abs(w - d) < 1e-9 }))} />
    </Sim>
  );
}
