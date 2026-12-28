import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p, solidEdges, type P, type V3 } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { body, FACES, faceReply, type FaceGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/space/WhichFace.json';

const wording = bindMoment(wordingData, 'space/WhichFace', ['low', 'high', 'unknown'], 0);

/** One drawing of the cube. Before it turns, no edge is marked as hidden: this is the ambiguous picture. */
function Body({ verts, x, near, turned }: { verts: V3[]; x: number; near: number; turned: boolean }) {
  const at = (v: V3): P => p(v[0] + x, v[2]);
  const both = (f: number, a: number, b: number) => FACES[f]!.includes(a) && FACES[f]!.includes(b); const colour = (a: number, b: number) => (both(2, a, b) ? C.b : both(4, a, b) ? C.c : C.fg);
  return <g>{turned && <Poly pts={FACES[near]!.map((k) => at(verts[k]!))} close stroke="none" width={0} fill={near === 2 ? C.b : C.c} fillOpacity={0.35} />}
    {solidEdges(verts, FACES, [0, -1, 0]).map((e) => <Seg key={`${e.a}-${e.b}`} a={at(verts[e.a]!)} b={at(verts[e.b]!)} stroke={colour(e.a, e.b)} width={turned && e.hidden ? 1.75 : 3} dash={turned && e.hidden ? '5 5' : undefined} />)}</g>;
}
/** Necker's cube twice: the same drawing of two bodies, which part as soon as they turn. */
export default function WhichFace() {
  const [guess, setGuess] = useState<FaceGuess | ''>(''); const [turn, setTurn] = useState(0); const [done, setDone] = useState(false);
  return (
    <Sim name="WhichFace" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-3.9, 3.9]} y={[-2.4, 2.1]} aspect={0.577} axes={false} grid={false} label={`שתי קוביות אחרי סיבוב של ${turn} מעלות`}>
          <Body verts={body(false, turn)} x={-1.95} near={2} turned={turn > 0} /><Body verts={body(true, turn)} x={1.95} near={4} turned={turn > 0} />
          <Label at={p(-1.95, -2.2)} text="גוף ראשון" anchor="middle" dx={0} dy={0} size={15} fill={C.muted} /><Label at={p(1.95, -2.2)} text="גוף שני" anchor="middle" dx={0} dy={0} size={15} fill={C.muted} />
        </Plot></>}>
      <Controls><Slider label="סיבוב שני הגופים" value={turn} min={0} max={30} step={5} show={`${turn}^\\circ`} onChange={(v) => { setTurn(v); if (v >= 20) setDone(true); }} /></Controls>
      <Live items={[{ text: turn ? 'הציורים כבר שונים' : 'הציורים זהים', strong: true }, ...(turn ? [{ text: 'הריבוע המלא הוא הקרוב' }] : [])]} />
      <Reply {...faceReply(guess, done)} />
    </Sim>
  );
}
