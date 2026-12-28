import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { clamp, dist, fmt, p, type P } from '../../../lib/plot/math';
import { Cells } from '../../sims/g10-lines/grid';
import { Guess, Live, Reply, useSeen } from '../Story';
import { balanceReply, centre, FIRST, middle, type BalanceGuess } from './04-shapes.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-lines/BalancePoint.json';

const wording = bindMoment(wordingData, 'g10-lines/BalancePoint', ['half', 'double', 'varies'], 0);

const NAMES = ['A', 'B', 'C'];
/** Moment 1: the balance point of a cardboard triangle divides every median 2:1. */
export default function BalancePoint() {
  const [guess, setGuess] = useState<BalanceGuess | ''>(''); const [v, setV] = useState<P[]>(FIRST); const [moved, saw] = useSeen<number>([]); const [all, setAll] = useState(false);
  const [A, B, D] = v as [P, P, P]; const g = centre(v); const m = middle(A, B);
  /** The corners never fall on one line. */
  const put = (i: number) => (q: P) => { const n = p(clamp(Math.round(q.x), -6, 6), clamp(Math.round(q.y), -5, 5)); const w = v.map((o, j) => (j === i ? n : o)) as [P, P, P]; const s = (w[1].x - w[0].x) * (w[2].y - w[0].y) - (w[2].x - w[0].x) * (w[1].y - w[0].y); if (Math.abs(s) < 8) return; if (n.x !== v[i]!.x || n.y !== v[i]!.y) { setV(w); saw(i); } };
  return (
    <Sim name="BalancePoint" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-6.9, 6.9]} y={[-5.9, 5.9]} aspect={0.855} axes={false} grid={false} label="משולש ונקודת האיזון שלו">
          <Cells x={[-6.9, 6.9]} y={[-5.9, 5.9]} />
          <Poly pts={v} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.14} />
          {all && <><Seg a={A} b={middle(B, D)} stroke={C.muted} width={2} /><Seg a={B} b={middle(A, D)} stroke={C.muted} width={2} /></>}
          <Seg a={D} b={g} stroke={C.b} width={4} /><Seg a={g} b={m} stroke={C.c} width={4} /><Dot at={m} r={5} fill={C.c} />
          <Dot at={g} r={7} fill={C.fg} /><Label at={g} text="G" dx={12} dy={-8} size={18} />
          {v.map((q, i) => <Handle key={i} at={q} name={NAMES[i]!} label={NAMES[i]} color={C.a} step={1} ldx={q.x >= g.x ? 12 : -24} ldy={q.y >= g.y ? -12 : 24} onMove={put(i)} />)}
        </Plot></>}>
      <Controls><Row><Btn on={all} onClick={() => setAll(!all)}>עוד שני תיכונים</Btn></Row></Controls>
      <Live items={[{ text: `$CG=${fmt(dist(D, g))}$`, tone: C.b }, { text: `$GM=${fmt(dist(g, m))}$`, tone: C.c }, { text: `יחס $${fmt(dist(D, g) / dist(g, m))}$`, strong: true }, { text: `$G(${fmt(g.x)},${fmt(g.y)})$` }]} />
      <Reply {...balanceReply(guess, moved.length > 1)} />
    </Sim>
  );
}
