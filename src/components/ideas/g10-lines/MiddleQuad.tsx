import { useState } from 'react';
import { C, Dot, Handle, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { clamp, p } from '../../../lib/plot/math';
import { Cells } from '../../sims/g10-lines/grid';
import { Guess, Live, Reply, useSeen } from '../Story';
import { middleReply, middles, START, way, type MiddleGuess } from './01-points.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-lines/MiddleQuad.json';

const wording = bindMoment(wordingData, 'g10-lines/MiddleQuad', ['any', 'para', 'rect'], 0);

const NAMES = ['A', 'B', 'C', 'D'];
/** Moment 2: the middles of the sides of any quadrilateral. */
export default function MiddleQuad() {
  const [guess, setGuess] = useState<MiddleGuess | ''>(''); const [v, setV] = useState(START); const [moved, saw] = useSeen<number>([]); const [diag, setDiag] = useState(false);
  const m = middles(v); const mid = p(v.reduce((s, q) => s + q.x, 0) / 4, v.reduce((s, q) => s + q.y, 0) / 4);
  const put = (i: number) => (q: { x: number; y: number }) => { const n = p(clamp(Math.round(q.x), -6, 6), clamp(Math.round(q.y), -5, 5)); if (n.x === v[i]!.x && n.y === v[i]!.y) return; setV(v.map((o, j) => (j === i ? n : o))); saw(i); };
  return (
    <Sim name="MiddleQuad" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-6.9, 6.9]} y={[-5.9, 5.9]} aspect={0.855} axes={false} grid={false} label="מרובע ABCD והמרובע שבין אמצעי הצלעות">
          <Cells x={[-6.9, 6.9]} y={[-5.9, 5.9]} />
          <Poly pts={v} close stroke={C.a} width={3} />
          <Poly pts={m} close stroke={C.b} width={3} fill={C.b} fillOpacity={0.2} />
          {diag && <Seg a={v[0]!} b={v[2]!} stroke={C.c} width={2.5} dash="6 5" />}
          {m.map((q, i) => <Dot key={i} at={q} r={5} fill={C.b} />)}
          {v.map((q, i) => <Handle key={i} at={q} name={NAMES[i]!} label={NAMES[i]} color={C.a} step={1} ldx={q.x >= mid.x ? 12 : -24} ldy={q.y >= mid.y ? -12 : 24} onMove={put(i)} />)}
        </Plot></>}>
      <Controls><Row><Btn on={diag} onClick={() => setDiag(!diag)}>להראות את האלכסון $AC$</Btn></Row></Controls>
      <Live items={[{ text: `צלע אחת של הפנימי: ${way(m[0]!, m[1]!)}`, tone: C.b }, { text: `הצלע שמולה: ${way(m[3]!, m[2]!)}`, tone: C.b, strong: true }, ...(diag ? [{ text: `מ $A$ ל $C$: ${way(v[0]!, v[2]!)}`, tone: C.c }] : [])]} />
      <Reply {...middleReply(guess, moved.length > 1)} />
    </Sim>
  );
}
