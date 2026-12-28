import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { abs, dist, fmt, p, type P } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { ENOUGH, lineReply, markOf, onRing, QUIET, ratioAt, ringOf, settleOn, type LineGuess } from './07-loci.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/EqualLoud.json';

const wording = bindMoment(wordingData, 'complex/EqualLoud', ['quiet', 'loud', 'closed'], 0);

/** Walk around two speakers and collect the places where they sound equal: |z| = 2|z-3|. */
export default function EqualLoud() {
  const [guess, setGuess] = useState<LineGuess | ''>(''); const [z, setZ] = useState(p(1, 1.5)); const [marks, setMarks] = useState<Record<number, P>>({}); const [shown, setShown] = useState(false);
  const n = Object.keys(marks).length; const open = shown || n >= ENOUGH; const on = onRing(z); const k = ratioAt(z); const ring = ringOf(2);
  const move = (q: P, snapIt = true) => { let t = snapIt ? settleOn(q) : q; if (dist(t, QUIET) < 0.2) t = p(QUIET.x + 0.2, 0); setZ(t); if (onRing(t)) setMarks((m) => (m[markOf(t)] ? m : { ...m, [markOf(t)]: t })); };
  const side = k < 2 ? 'החזק נשמע חזק יותר' : 'החלש נשמע חזק יותר';
  return (
    <Sim name="EqualLoud" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.5, 7.1]} aspect={0.72} xName="Re" yName="Im" label={`המאזין במרחק ${fmt(abs(z))} מהחזק ו־${fmt(dist(z, QUIET))} מהחלש`}>
          {open && <Ring at={p(ring.c, 0)} r={ring.r} stroke={C.b} width={2.5} fill={C.b} fillOpacity={0.1} />}
          <Seg a={p(0, 0)} b={z} stroke={C.a} width={2.5} /><Seg a={QUIET} b={z} stroke={C.c} width={2.5} />
          {Object.entries(marks).map(([i, q]) => <Dot key={i} at={q} r={5} fill={C.b} />)}
          <Dot at={p(0, 0)} r={11} fill={C.a} /><Dot at={QUIET} r={6.5} fill={C.c} />
          <Label at={p(0, 0)} text="חזק" anchor="middle" dx={0} dy={29} fill={C.a} /><Label at={QUIET} text="חלש" anchor="middle" dx={0} dy={29} fill={C.c} />
          <Handle at={z} name="המאזין" color={on ? C.b : C.d} valueText={`יחס המרחקים ${fmt(k)}`} onMove={(q) => move(q)} onArrow={(dx, dy) => move(p(z.x + dx * 0.25, z.y + dy * 0.25))} />
        </Plot></>}>
      <Controls><Row><Btn onClick={() => setShown(true)}>הראו את כל המקומות</Btn><Btn onClick={() => { setMarks({}); setShown(false); setZ(p(1, 1.5)); }}>מההתחלה</Btn></Row></Controls>
      <Live items={[{ text: `מהחזק $${fmt(abs(z))}$`, tone: C.a }, { text: `מהחלש $${fmt(dist(z, QUIET))}$`, tone: C.c }, { text: `היחס $${fmt(k)}$`, strong: true }, { text: on ? 'העוצמות שוות' : side, tone: on ? C.b : undefined }]} />
      <Reply {...lineReply(guess, n, shown)} />
    </Sim>
  );
}
