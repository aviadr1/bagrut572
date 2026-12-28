import { useState } from 'react';
import { C, Dot, Label, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { second, third, wheelReply, type WheelGuess } from './02-rules.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/WheelChain.json';

const wording = bindMoment(wordingData, 'g10-derivative/WheelChain', ['three', 'five', 'six'], 0);

/** Radii: the first wheel drives a small one (ratio 2); on the same axle sits a large wheel that drives a small one (ratio 3). */
const A = { x: 0, r: 1.5 }, B = { x: 5, r: 0.75 }, D = { x: 5, r: 1.8 }, E = { x: 10, r: 0.6 };
const rim = (w: { x: number; r: number }, turns: number, k = 1) => { const t = Math.PI / 2 - 2 * Math.PI * turns; return p(w.x + k * w.r * Math.cos(t), k * w.r * Math.sin(t)); };
const Belt = ({ from: a, to: b, color }: { from: typeof A; to: typeof A; color: string }) => { const s = (a.r - b.r) / (b.x - a.x), c = Math.sqrt(1 - s * s); return <>{[1, -1].map((m) => <Seg key={m} a={p(a.x + a.r * s, m * a.r * c)} b={p(b.x + b.r * s, m * b.r * c)} stroke={color} width={1.75} />)}</>; };
export default function WheelChain() {
  const [guess, setGuess] = useState<WheelGuess | ''>(''); const [t, setT] = useState(0); const [full, setFull] = useState(false);
  return (
    <Sim name="WheelChain" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-2, 11.2]} y={[-2.9, 2.3]} aspect={0.42} axes={false} grid={false} label={`שלושה גלגלים מחוברים ברצועות. הראשון הסתובב ${fmt(t)}, האמצעי ${fmt(second(t))}, השלישי ${fmt(third(t))}`}>
          <Belt from={A} to={B} color={C.a} /><Belt from={D} to={E} color={C.b} />
          <Ring at={p(A.x, 0)} r={A.r} stroke={C.a} width={2.25} /><Ring at={p(D.x, 0)} r={D.r} stroke={C.b} width={2.25} /><Ring at={p(B.x, 0)} r={B.r} stroke={C.a} width={1.75} /><Ring at={p(E.x, 0)} r={E.r} stroke={C.b} width={2.25} />
          <Seg a={p(A.x, 0)} b={rim(A, t)} stroke={C.fg} width={2.5} /><Seg a={p(D.x, 0)} b={rim(D, second(t))} stroke={C.fg} width={2.5} /><Seg a={p(E.x, 0)} b={rim(E, third(t))} stroke={C.fg} width={2.5} />
          <Dot at={rim(A, t)} r={4.5} fill={C.c} /><Dot at={rim(D, second(t))} r={4.5} fill={C.c} /><Dot at={rim(E, third(t))} r={4.5} fill={C.c} />
          {([[A.x, 'x'], [D.x, 'u'], [E.x, 'y']] as const).map(([x, s]) => <Label key={s} at={p(x, -2)} text={s} anchor="middle" dx={0} dy={14} />)}
        </Plot></>}>
      <Controls><Slider label="סיבובים של הראשון $x$" value={t} min={0} max={1} step={0.05} show={fmt(t)} onChange={(v) => { const s = snap(v, 0.05); setT(s); if (s >= 1) setFull(true); }} /></Controls>
      <Live items={[{ text: `האמצעי $u=${fmt(second(t))}$` }, { text: `השלישי $y=${fmt(third(t))}$`, tone: C.b, strong: true }]} />
      <Reply {...wheelReply(guess, full)} />
    </Sim>
  );
}
