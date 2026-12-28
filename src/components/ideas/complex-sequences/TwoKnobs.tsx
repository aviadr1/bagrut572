import { useState } from 'react';
import { C, Dot, Plot, Poly, Ring } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { cis, fmt, geoTerms, p, toP } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { knobReply, type KnobGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/TwoKnobs.json';

const wording = bindMoment(wordingData, 'complex-sequences/TwoKnobs', ['angle', 'size', 'both'], 0);

const O = p(0, 0); const START = { r: 4, deg: 0 };
/** The modulus alone decides whether the spiral opens. */
export default function TwoKnobs() {
  const [guess, setGuess] = useState<KnobGuess | ''>(''); const [r, setR] = useState(0.9); const [deg, setDeg] = useState(30); const [turned, setTurned] = useState(false); const [open, setOpen] = useState(false);
  const pts = geoTerms(START, { r, deg }, 21).map(toP);
  return (
    <Sim name="TwoKnobs" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-11.5, 11.5]} aspect={0.95} xName="Re" yName="Im" label={`ספירלה עם מודול ${fmt(r)} וזווית ${deg}`}>
          <Ring at={O} r={4} dash="5 5" /><Poly pts={pts} stroke={C.a} width={1.5} opacity={0.55} />
          {pts.map((q, i) => <Dot key={i} at={q} r={i === 12 ? 7 : 4} fill={i === 12 ? C.b : C.a} />)}
        </Plot></>}>
      <Controls>
        <Slider label="הזווית של $q$" value={deg} min={0} max={180} step={5} show={`${deg}^\\circ`} onChange={(v) => { setDeg(v); setTurned(true); }} />
        <Slider label="המודול $|q|$" value={r} min={0.85} max={1.05} step={0.01} show={fmt(r)} onChange={(v) => { setR(v); if (v > 1) setOpen(true); }} />
      </Controls>
      <Live items={[{ text: `$q=${cis({ r, deg })}$`, tone: C.a }, { text: `המרחק אחרי $12$ צעדים: $${fmt(4 * r ** 12)}$`, tone: C.b, strong: true }]} />
      <Reply {...knobReply(guess, turned && open)} />
    </Sim>
  );
}
