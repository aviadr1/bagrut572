import { useState } from 'react';
import { C, Dot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, type V3 } from '../../../lib/plot/math';
import { Scene, Solid, useView, type View3 } from '../../../lib/plot/Scene';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from './moment';
import { apparent, BETWEEN, cubeReply, DIAGONAL, EDGE, PITCHES, type CubeGuess } from './05-distances.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/CubeFromAbove.json';

const wording = bindMoment(wordingData, 'vectors/CubeFromAbove', ['one', 'root', 'half'], 2);

const VERTS: V3[] = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]; const FACES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
/** From straight above, the edge is a point and the distance shows in its true length. */
export default function CubeFromAbove() {
  const [guess, setGuess] = useState<CubeGuess | ''>(''); const { v: pitch, move, seen, has } = useStops(20, PITCHES); const [view, setView] = useView(-20, 20); const show = guess !== '';
  const look = (v: View3) => { const q = clamp(v.pitch, 0, 90); setView({ yaw: v.yaw, pitch: q }); move(q); }; const shown = Math.round(pitch);
  return (
    <Sim name="CubeFromAbove" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Scene half={1.15} view={view} setView={look} centre={[0.5, 0.5, 0.5]} label={`קובייה במבט מגובה ${shown} מעלות`} aspect={0.84}>{(pr) => <>
          <Solid verts={VERTS} faces={FACES} view={view} pr={pr} />
          <Seg a={pr(DIAGONAL[0])} b={pr(DIAGONAL[1])} stroke={C.a} width={4.5} /><Seg a={pr(EDGE[0])} b={pr(EDGE[1])} stroke={C.b} width={6} /><Dot at={pr(EDGE[1])} r={5} fill={C.b} />
          {show && <Seg a={pr(BETWEEN[0])} b={pr(BETWEEN[1])} stroke={C.c} width={4.5} />}
        </>}</Scene></>}>
      <Controls><Slider label="גובה המבט" value={shown} min={0} max={90} step={5} show={`${shown}^\\circ`} onChange={(v) => look({ yaw: view.yaw, pitch: v })} /></Controls>
      <Live items={[{ text: `המקצוע נראה באורך $${fmt(apparent(EDGE, view.yaw, view.pitch))}$`, tone: C.b }, ...(show ? [{ text: `הקטע המחבר נראה באורך $${fmt(apparent(BETWEEN, view.yaw, view.pitch))}$`, tone: C.c, strong: true }] : [])]} />
      <Reply {...cubeReply(guess, has(90))} />
      <Found caption={wording.caption} head={wording.headers} rows={PITCHES.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === shown, cells: [`$${s}^\\circ$`, `$${fmt(Math.cos((s * Math.PI) / 180))}$`] }))} />
    </Sim>
  );
}
