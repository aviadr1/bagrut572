import { useState } from 'react';
import { Arc, C, Dot, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { usePlay } from '../../../lib/plot/hooks';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, geoTerm, p, toP } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { area, areaReply, Q, R, type AreaGuess } from './01-spirals.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/TriangleChain.json';

const wording = bindMoment(wordingData, 'complex-sequences/TriangleChain', ['r', 'r2', 'same'], 0);

const O = p(0, 0); const Z1 = { r: R, deg: 0 }; const pts = Array.from({ length: 9 }, (_, i) => toP(geoTerm(Z1, Q, i + 1)));
/** Moment 3: one multiplication by q lays each triangle on the next one. */
export default function TriangleChain() {
  const [guess, setGuess] = useState<AreaGuess | ''>(''); const [t, setT] = useState(0); const [done, setDone] = useState(false);
  const go = (v: number) => { setT(v); if (v >= 100) setDone(true); }; const { play, stop } = usePlay(go); const s = t / 100; const k = Q.r ** s;
  const moved = [O, toP({ r: R * k, deg: Q.deg * s }), toP({ r: R * Q.r * k, deg: Q.deg * (1 + s) })];
  return (
    <Sim name="TriangleChain" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-7, 11.5]} y={[-4.2, 8.6]} aspect={12.8 / 18.5} xName="Re" yName="Im" label="שרשרת משולשים שהולכים וקטנים סביב הראשית">
          {pts.slice(0, 8).map((q, i) => <Poly key={i} close pts={[O, q, pts[i + 1]!]} stroke={C.a} width={1.5} fill={C.a} fillOpacity={i === 1 ? 0.3 : 0.08} />)}
          <Poly close pts={moved} stroke={C.b} width={3} fill={C.b} fillOpacity={0.3} />
          <Arc at={O} rpx={26} a={Q.deg * s} b={Q.deg * (1 + s)} stroke={C.b} />
          {pts.slice(0, 4).map((q, i) => <g key={i}><Dot at={q} r={5} /><Label at={q} text={`a_${i + 1}`} dx={i > 2 ? -10 : 8} dy={i ? -8 : 20} anchor={i > 2 ? 'end' : 'start'} fill={C.a} /></g>)}
        </Plot></>}>
      <Controls>
        <Slider label="לסובב ולכווץ" value={Math.round(t)} min={0} max={100} show={`${Math.round(t)}\\%`} onChange={(v) => { stop(); go(v); }} />
        <Row><Btn primary onClick={() => play(0, 100, 1800)}>כפלו ב־$q$</Btn></Row>
      </Controls>
      <Live items={[{ text: `הצלעות: $${fmt(R * k, 1)}$ ו־$${fmt(R * Q.r * k, 1)}$` }, { text: `השטח: $${fmt(area(1) * k * k)}$`, tone: C.b, strong: true }]} />
      <Reply {...areaReply(guess, done)} />
    </Sim>
  );
}
