import { useState } from 'react';
import { Arrow, C, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { argDeg, clamp, fmt, snap, sub, p, type P } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { mirrorReply, path, type MirrorGuess } from './04-relations-and-angles.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/CornerMirror.json';

const wording = bindMoment(wordingData, 'vectors/CornerMirror', ['back', 'perp', 'depends'], 0);

const pair = (v: P) => `(${fmt(v.x)},\\ ${fmt(v.y)})`;
/** Two mirrors at a right angle turn both components of the direction, so the ray goes back parallel to itself. */
export default function CornerMirror() {
  const [guess, setGuess] = useState<MirrorGuess | ''>(''); const [deg, setDeg] = useState(40); const [range, setRange] = useState([40, 40]); const r = path(deg); const [d0, d1, d2] = r.dirs as [P, P, P];
  const move = (v: number) => { const n = snap(clamp(v, 20, 65), 5); setDeg(n); setRange(([a, b]) => [Math.min(a!, n), Math.max(b!, n)]); };
  return (
    <Sim name="CornerMirror" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.4, 5.2]} y={[-0.4, 5.4]} aspect={1.036} axes={false} grid={false} label={`קרן שנכנסת בזווית ${deg} מעלות ויוצאת במקביל`}>
          <Seg a={p(0, 0)} b={p(5.2, 0)} stroke={C.c} width={6} /><Seg a={p(0, 0)} b={p(0, 5.4)} stroke={C.c} width={6} />
          <Arrow a={r.from} b={r.floor} stroke={C.a} width={3.5} /><Arrow a={r.floor} b={r.wall} stroke={C.muted} width={3} /><Arrow a={r.wall} b={r.out} stroke={C.b} width={3.5} />
          <Label at={r.out} text="יוצאת" anchor="middle" dx={0} dy={-10} fill={C.b} size={16} />
          <Handle at={r.from} name="הפנס" color={C.a} valueText={`זווית ${deg} מעלות`} onMove={(q) => move(argDeg(sub(q, r.floor)) ?? deg)} onArrow={(dx, dy) => move(deg + 5 * (dy - dx))} />
        </Plot></>}>
      <Controls><Slider label="זווית הקרן הנכנסת עם הרצפה" value={deg} min={20} max={65} step={5} show={`${deg}^\\circ`} onChange={move} /></Controls>
      <Live items={[{ text: `נכנסת $${pair(d0)}$`, tone: C.a }, { text: `אחרי הרצפה $${pair(d1)}$` }, { text: `יוצאת $${pair(d2)}$`, tone: C.b, strong: true }]} />
      <Reply {...mirrorReply(guess, range[1]! - range[0]! >= 25)} />
    </Sim>
  );
}
