import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Ring } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { cis, clamp, fmt, geoTerms, mod, p, snap, toP, toPolar, type Polar } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join } from '../sequences/talk';
import { ANSWERS, countReply, hit, type CountGuess } from './04-exam-strategy.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/HitTheTarget.json';

const wording = bindMoment(wordingData, 'complex-sequences/HitTheTarget', ['1', '2', '3'], 3);

/** Moment 3: one modulus and three angles bring a_4 to -8. */
export default function HitTheTarget() {
  const [guess, setGuess] = useState<CountGuess | ''>(''); const [q, setQ] = useState<Polar>({ r: 1.8, deg: 30 }); const [seen, setSeen] = useState<number[]>([]);
  const set = (r: number, deg: number) => { const v = { r: snap(clamp(r, 1, 2.2), 0.1), deg: mod(snap(deg, 10), 360) }; setQ(v); if (hit(v)) setSeen((s) => join(s, [v.deg])); };
  const pts = geoTerms({ r: 1, deg: 0 }, q, 4).map(toP); const ok = hit(q); const turns = Math.floor((3 * q.deg) / 360); const found = ANSWERS.filter((a) => seen.includes(a.deg));
  return (
    <Sim name="HitTheTarget" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-12, 12]} aspect={0.95} xName="Re" yName="Im" label={`ארבעה איברים עם מנה במודול ${fmt(q.r)} ובזווית ${q.deg}`}>
          <Ring at={p(-8, 0)} r={0.9} stroke={C.fg} width={2.5} /><Label at={p(-8, 0)} text="−8" anchor="middle" dx={0} dy={32} />
          <Poly pts={pts} stroke={C.a} width={1.75} opacity={0.6} /><Dot at={pts[0]!} r={5} /><Dot at={pts[2]!} r={5} /><Dot at={pts[3]!} r={7.5} fill={ok ? C.b : C.c} />
          {!ok && <Label at={pts[3]!} text="a_4" dx={11} dy={-9} fill={C.c} size={17} />}
          <Handle at={pts[1]!} name="המנה" color={C.a} r={7} valueText={`מודול ${fmt(q.r)}, זווית ${q.deg}`} onMove={(z) => { const w = toPolar(z); set(w.r, w.deg); }} onArrow={(dx, dy) => set(q.r + 0.1 * dy, q.deg + 10 * dx)} />
        </Plot></>}>
      <Controls>
        <Slider label="המודול $r$" value={q.r} min={1} max={2.2} step={0.1} show={fmt(q.r)} onChange={(v) => set(v, q.deg)} />
        <Slider label={String.raw`הזווית $\theta$`} value={q.deg} min={0} max={350} step={10} show={`${q.deg}^\\circ`} onChange={(v) => set(q.r, v)} />
      </Controls>
      <Live items={[{ text: `גודל: $r^3=${fmt(q.r ** 3, 1)}$`, strong: true }, { text: `כיוון: $3\\theta=${3 * q.deg}^\\circ${turns ? `=${3 * q.deg - 360 * turns}^\\circ+${turns}\\cdot360^\\circ` : ''}$`, tone: ok ? C.b : undefined, strong: true }]} />
      <Reply {...countReply(guess, seen.length === 3)} />
      {found.length > 0 && <Found caption={wording.caption} head={wording.headers} rows={found.map((a) => ({ key: String(a.deg), seen: true, now: ok && a.deg === q.deg, cells: [`$${a.deg}^\\circ$`, `$${cis({ r: 2, deg: a.deg })}$`, `$${a.tex}$`] }))} />}
    </Sim>
  );
}
