import { useState } from 'react';
import { C } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, toViewer, v3, type V3 } from '../../../lib/plot/math';
import { Scene, Solid, useView } from '../../../lib/plot/Scene';
import { Guess, Live, Reply } from '../Story';
import { PARTS, thirdReply, V, type ThirdGuess } from './02-areas-and-volumes.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/space/CubeInThree.json';

const wording = bindMoment(wordingData, 'space/CubeInThree', ['half', 'third', 'quarter'], 0);

const FACES = [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]]; const FILL = [C.b, C.a, C.c];
const CUBE: V3[] = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]; const SIDES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
/** One cube, three equal pyramids: they share a corner, and each stands on a face that does not touch it. */
export default function CubeInThree() {
  const [guess, setGuess] = useState<ThirdGuess | ''>(''); const [apart, setApart] = useState(0); const [done, setDone] = useState(false); const [view, setView] = useView(-12, 22); const eye = toViewer(view.yaw, view.pitch);
  const parts = PARTS.map((q, i) => ({ i, verts: [...q.base, V].map((v) => v3.add(v, v3.mul(q.out, apart * 0.8))) })).map((q) => ({ ...q, depth: v3.dot(v3.mul(q.verts.reduce(v3.add), 1 / 5), eye) })).sort((a, b) => a.depth - b.depth);
  return (
    <Sim name="CubeInThree" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Scene half={1.15 + 0.5 * apart} view={view} setView={setView} centre={v3.lerp([0.5, 0.5, 0.5], [0.7, 0.6, 0.35], apart)} label={apart ? 'שלוש פירמידות שהתרחקו זו מזו' : 'קובייה ובתוכה פירמידה'} aspect={0.9}>{(pr) => <>
          {!apart && <Solid verts={CUBE} faces={SIDES} view={view} pr={pr} fill={C.muted} />}
          {parts.filter((q) => q.i === 0 || apart > 0).map((q) => <g key={`f${q.i}`} opacity={0.9}>{[0, 1, 2].map((n) => <Solid key={n} verts={q.verts} faces={FACES} view={view} pr={pr} fill={FILL[q.i]} />)}</g>)}
        </>}</Scene></>}>
      <Controls><Slider label="להרחיק את החלקים" value={apart} min={0} max={1} step={0.1} show={`${fmt(apart * 100, 0)}\\%`} onChange={(v) => { setApart(v); if (v >= 0.8) setDone(true); }} /></Controls>
      <Live items={apart ? [{ text: 'כתומה', tone: C.b }, { text: 'ועוד שתיים כמוה', tone: C.c }, { text: 'שלוש פירמידות, קובייה אחת', strong: true }] : [{ text: 'קובייה שמקצועה $1$' }]} />
      <Reply {...thirdReply(guess, done)} />
    </Sim>
  );
}
