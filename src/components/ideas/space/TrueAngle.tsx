import { useState } from 'react';
import { C, Label, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, type V3 } from '../../../lib/plot/math';
import { arc3, Scene, Solid, Tag, useView, type View3 } from '../../../lib/plot/Scene';
import { Guess, Live, Reply } from '../Story';
import { BOX, onPaper, rightReply, type RightGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/space/TrueAngle.json';

const wording = bindMoment(wordingData, 'space/TrueAngle', ['same', 'right', 'unknown'], 0);

const [a, b, h] = BOX; const V: V3[] = [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0], [0, 0, h], [a, 0, h], [a, b, h], [0, b, h]]; const FACES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
const A = V[0]!; const D = V[2]!; const T = V[6]!; const START = 25;
/** The angle in the drawing changes with every turn, the angle in the box does not. */
export default function TrueAngle() {
  const [guess, setGuess] = useState<RightGuess | ''>(''); const [view, setView] = useView(START, 20); const first = onPaper(START); const [far, setFar] = useState(0); const now = onPaper(view.yaw, view.pitch);
  const look = (v: View3) => { const n = { yaw: clamp(v.yaw, -70, 70), pitch: clamp(v.pitch, 5, 60) }; setView(n); setFar((f) => Math.max(f, Math.abs(onPaper(n.yaw, n.pitch) - first))); };
  return (
    <Sim name="TrueAngle" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question.replace('{{value}}', () => String(fmt(first, 0)))} value={guess} onChange={setGuess} options={wording.options} />
        <Scene half={3.9} view={view} setView={look} centre={[a / 2, b / 2, h / 2]} label={`תיבה, הזווית המסומנת נראית ${fmt(now, 0)} מעלות`} aspect={0.82}>{(pr) => <>
          <Solid verts={V} faces={FACES} view={view} pr={pr} />
          <Seg a={pr(A)} b={pr(D)} stroke={C.b} width={4} /><Seg a={pr(D)} b={pr(T)} stroke={C.c} width={4} /><Poly pts={[pr(D), ...arc3(D, [-a, -b, 0], [0, 0, 1], 0.9).map(pr)]} close stroke={C.d} width={2.5} fill={C.d} fillOpacity={0.25} />
          <Tag at={pr(A)} from={pr(D)} text="A" size={18} /><Label at={pr(D)} text="C" dx={12} dy={-6} size={18} />
        </>}</Scene></>}>
      <Controls><Slider label="סיבוב התיבה" value={Math.round(view.yaw)} min={-70} max={70} step={5} show={`${Math.round(view.yaw)}^\\circ`} onChange={(v) => look({ yaw: v, pitch: view.pitch })} /></Controls>
      <Live items={[{ text: `הזווית בציור $${fmt(now, 0)}^\\circ$`, tone: C.d }, ...(guess ? [{ text: 'הזווית בתיבה $90^\\circ$', strong: true }] : [])]} />
      <Reply {...rightReply(guess, far >= 25)} />
    </Sim>
  );
}
