import { useState } from 'react';
import { C, Dot, Label, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, v3 } from '../../../lib/plot/math';
import { Scene, useView } from '../../../lib/plot/Scene';
import { Found, Guess, Live, Reply } from '../Story';
import { bead, beadReply, equal, L1, L2, type BeadGuess } from './04-relations-and-angles.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/TwoBeads.json';

const wording = bindMoment(wordingData, 'vectors/TwoBeads', ['one', 'two', 'three'], 3);

const COUNT = ['אף שיעור לא שווה', 'שיעור אחד שווה', 'שני שיעורים שווים', 'שלושה שיעורים שווים'];
/** Two unknowns and three demands: two of the coordinates can be matched, the third stays different. */
export default function TwoBeads() {
  const [guess, setGuess] = useState<BeadGuess | ''>(''); const [t, setT] = useState(3.5); const [s, setS] = useState(2); const [done, setDone] = useState(false); const [view, setView] = useView(15, 20);
  const P = bead(L1, t); const Q = bead(L2, s); const same = equal(t, s); const n = same.filter(Boolean).length; const mark = (a: number, b: number) => { if (equal(a, b).filter(Boolean).length >= 2) setDone(true); };
  return (
    <Sim name="TwoBeads" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Scene half={4.1} view={view} setView={setView} centre={[1.5, 2.3, 1.7]} label="שני ישרים במרחב וחרוז על כל אחד" aspect={0.8}>{(pr) => <>
          <Seg a={pr(bead(L1, -0.4))} b={pr(bead(L1, 4.4))} stroke={C.a} width={2.5} /><Seg a={pr(bead(L2, -0.3))} b={pr(bead(L2, 2.8))} stroke={C.b} width={2.5} />
          <Seg a={pr(P)} b={pr(Q)} stroke={C.c} width={2} dash="5 5" /><Dot at={pr(P)} r={8} fill={C.a} /><Dot at={pr(Q)} r={8} fill={C.b} /><Label at={pr(P)} text="P" anchor="end" fill={C.a} size={19} dx={-12} dy={-6} /><Label at={pr(Q)} text="Q" fill={C.b} size={19} dx={11} dy={20} />
        </>}</Scene></>}>
      <Controls>
        <Slider label="$t$, מקום החרוז $P$" value={t} min={0} max={4} step={0.5} show={fmt(t)} onChange={(v) => { setT(v); mark(v, s); }} />
        <Slider label="$s$, מקום החרוז $Q$" value={s} min={0} max={2.5} step={0.5} show={fmt(s)} onChange={(v) => { setS(v); mark(t, v); }} />
      </Controls>
      <Found caption={wording.caption} head={wording.headers} rows={['x', 'y', 'z'].map((l, i) => ({ key: l, seen: true, now: same[i], cells: [`$${l}$`, `$${fmt(P[i]!)}$`, `$${fmt(Q[i]!)}$`] }))} />
      <Live items={[{ text: COUNT[n]!, strong: true }, { text: `מרחק בין החרוזים $${fmt(v3.len(v3.sub(P, Q)))}$`, tone: C.c }]} />
      <Reply {...beadReply(guess, done)} />
    </Sim>
  );
}
