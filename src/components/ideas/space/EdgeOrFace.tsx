import { useState } from 'react';
import { C, Dot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, type V3 } from '../../../lib/plot/math';
import { Scene, Solid, useView } from '../../../lib/plot/Scene';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from '../vectors/moment';
import { edgeAngle, faceAngle, HALF as H, steepReply, TOPS, type SteepGuess } from './01-angles-in-solids.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/space/EdgeOrFace.json';

const wording = bindMoment(wordingData, 'space/EdgeOrFace', ['edge', 'face', 'depends'], 3);

const FACES = [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]]; const O: V3 = [0, 0, 0]; const CORNER: V3 = [H, -H, 0]; const MID: V3 = [0, -H, 0];
/** Two right triangles that share the height: one ends in a corner of the base, the other in the middle of a side. */
export default function EdgeOrFace() {
  const [guess, setGuess] = useState<SteepGuess | ''>(''); const { v: h, move, seen, has } = useStops(4, TOPS); const [view, setView] = useView(-22, 20); const top: V3 = [0, 0, h];
  return (
    <Sim name="EdgeOrFace" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Scene half={4.9} view={view} setView={setView} centre={[0, 0, 2.6]} label={`פירמידה בגובה ${h}, זווית המקצוע ${fmt(edgeAngle(h), 1)}, זווית הפאה ${fmt(faceAngle(h), 1)}`} aspect={0.88}>{(pr) => <>
          <Solid verts={[[-H, -H, 0], [H, -H, 0], [H, H, 0], [-H, H, 0], top]} faces={FACES} view={view} pr={pr} fill={C.muted} />
          <Poly pts={[O, CORNER, top].map(pr)} close stroke="none" width={0} fill={C.a} fillOpacity={0.22} /><Poly pts={[O, MID, top].map(pr)} close stroke="none" width={0} fill={C.b} fillOpacity={0.3} />
          <Seg a={pr(O)} b={pr(CORNER)} stroke={C.a} width={2} dash="5 5" /><Seg a={pr(O)} b={pr(MID)} stroke={C.b} width={2} dash="5 5" /><Seg a={pr(O)} b={pr(top)} stroke={C.c} width={3.5} />
          <Seg a={pr(CORNER)} b={pr(top)} stroke={C.a} width={4.5} /><Seg a={pr(MID)} b={pr(top)} stroke={C.b} width={4.5} /><Dot at={pr(O)} r={4.5} fill={C.c} />
        </>}</Scene></>}>
      <Controls><Slider label="גובה הפירמידה" value={h} min={1} max={7} step={1} show={String(h)} onChange={move} /></Controls>
      <Live items={[{ text: `המקצוע $${fmt(edgeAngle(h), 1)}^\\circ$`, tone: C.a }, { text: `הפאה $${fmt(faceAngle(h), 1)}^\\circ$`, tone: C.b, strong: true }]} />
      <Reply {...steepReply(guess, has(2, 6))} />
      <Found caption={wording.caption} head={wording.headers} rows={TOPS.map((t) => ({ key: String(t), seen: seen.includes(t), now: t === h, cells: [`$${t}$`, `$${fmt(edgeAngle(t), 1)}^\\circ$`, `$${fmt(faceAngle(t), 1)}^\\circ$`] }))} />
    </Sim>
  );
}
