import { useState } from 'react';
import { C, Dot, Label, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { growReply, nearSide, QUIET, RATIOS, ringOf, type GrowGuess } from './07-loci.story';
import { join, passed } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/RatioRing.json';

const wording = bindMoment(wordingData, 'complex/RatioRing', ['shrink', 'same', 'grow'], 3);

/** |z| = k|z-3| while k goes down to 1. */
export default function RatioRing() {
  const [guess, setGuess] = useState<GrowGuess | ''>(''); const [k, setK] = useState(2); const [seen, setSeen] = useState<number[]>([2]); const flat = k === 1; const { c, r } = ringOf(k);
  const set = (v: number) => { const n = snap(v, 0.1); setSeen((s) => join(s, passed(RATIOS, k, n))); setK(n); };
  return (
    <Sim name="RatioRing" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.5, 12.5]} aspect={0.8} xName="Re" yName="Im" label={flat ? 'האנך האמצעי בין 0 ל־3' : `מעגל שמרכזו ${fmt(c)} ורדיוסו ${fmt(r)}`}>
          {flat ? <Seg a={p(1.5, -9)} b={p(1.5, 9)} stroke={C.b} width={3.5} /> : <><Ring at={p(c, 0)} r={r} stroke={C.b} width={3.5} fill={C.b} fillOpacity={0.09} /><Dot at={p(c, 0)} r={5} fill={C.b} hollow /></>}
          <Dot at={p(0, 0)} r={7} fill={C.a} /><Dot at={QUIET} r={7} fill={C.c} />
          <Dot at={p(nearSide(k), 0)} r={6} fill={C.d} /><Label at={p(nearSide(k), 0)} text={fmt(nearSide(k))} anchor="end" dx={-8} dy={-14} fill={C.d} />
        </Plot></>}>
      <Controls><Slider label="היחס $k$" value={k} min={1} max={3} step={0.1} show={fmt(k)} onChange={set} /></Controls>
      <Live items={[{ text: flat ? 'אין מרכז ואין רדיוס' : `המרכז $${fmt(c)}$` }, { text: flat ? 'ישר $x=1.5$' : `הרדיוס $${fmt(r)}$`, tone: C.b, strong: true }]} />
      <Reply {...growReply(guess, seen.includes(1))} />
      <Found caption={wording.caption} head={wording.headers} rows={RATIOS.map((v) => ({ key: String(v), seen: seen.includes(v), now: v === k, cells: [`$${v}$`, v === 1 ? 'ישר' : `$${fmt(ringOf(v).r)}$`, `$${fmt(nearSide(v))}$`] }))} />
    </Sim>
  );
}
