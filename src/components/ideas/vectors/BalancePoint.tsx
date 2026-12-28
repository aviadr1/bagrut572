import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, dist, fmt, lerp, p, snap, type P } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { balanceReply, centroid, medianParts, type BalanceGuess } from './01-geometric-vectors.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/BalancePoint.json';

const wording = bindMoment(wordingData, 'vectors/BalancePoint', ['middle', 'side', 'depends'], 0);

const START = [p(1, 5), p(0, 0), p(6, 0.5)]; const NAMES = ['A', 'B', 'C'];
/** Where the medians meet: the ratio 2 stays while the triangle changes. */
export default function BalancePoint() {
  const [guess, setGuess] = useState<BalanceGuess | ''>(''); const [pts, setPts] = useState<P[]>(START); const [moved, setMoved] = useState(false); const [A, B, D] = pts as [P, P, P];
  const g = centroid(A, B, D); const { top, bottom } = medianParts(A, B, D); const show = guess !== '';
  const put = (i: number, q: P) => { const n = p(snap(clamp(q.x, -0.5, 7), 0.25), snap(clamp(q.y, -0.5, 6), 0.25)); const next = pts.map((o, k) => (k === i ? n : o)); const [a, b, c] = next as [P, P, P]; if (Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) < 4) return; setPts(next); if (dist(n, START[i]!) >= 1.4) setMoved(true); };
  return (
    <Sim name="BalancePoint" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.2, 7.7]} y={[-1.3, 6.8]} aspect={0.91} axes={false} grid={false} label={`משולש ותיכון, היחס בין חלקי התיכון ${show ? '2' : 'עוד לא ידוע'}`}>
          <Poly pts={pts} close stroke={C.fg} width={2} fill={C.a} fillOpacity={0.08} />
          {show ? <><Seg a={B} b={lerp(A, D, 0.5)} stroke={C.muted} width={1.5} dash="5 5" /><Seg a={D} b={lerp(A, B, 0.5)} stroke={C.muted} width={1.5} dash="5 5" /><Seg a={A} b={g} stroke={C.b} width={4} /><Seg a={g} b={lerp(B, D, 0.5)} stroke={C.c} width={4} /><Dot at={g} r={6.5} fill={C.d} />
            <Label at={lerp(A, g, 0.5)} text={fmt(top)} dx={9} dy={-4} fill={C.b} size={17} /><Label at={lerp(g, lerp(B, D, 0.5), 0.5)} text={fmt(bottom)} dx={9} dy={5} fill={C.c} size={17} /></> : <Seg a={A} b={lerp(B, D, 0.5)} stroke={C.b} width={3} />}
          {pts.map((q, i) => <Handle key={i} at={q} name={`קודקוד ${NAMES[i]}`} label={NAMES[i]} color={C.a} step={0.5} ldx={i === 1 ? -14 : 12} ldy={i === 0 ? -12 : 22} onMove={(n) => put(i, n)} />)}
        </Plot></>}>
      <Controls><Slider label="הזזת $A$ ימינה ושמאלה" value={A.x} min={0} max={7} step={0.25} show={fmt(A.x)} onChange={(x) => put(0, p(x, A.y))} /></Controls>
      {show && <Live items={[{ text: `מהקודקוד $${fmt(top)}$`, tone: C.b }, { text: `אל הצלע $${fmt(bottom)}$`, tone: C.c }, { text: `היחס $${fmt(top / bottom)}$`, strong: true }]} />}
      <Reply {...balanceReply(guess, moved)} />
    </Sim>
  );
}
