import { useState } from 'react';
import { Arc, C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Sim } from '../../../lib/plot/ui';
import { argDeg, p, type P } from '../../../lib/plot/math';
import { Found, Guess, Reply, useSeen } from '../Story';
import { KNOWN, TRI, cutReply, footOf, type Corner } from './03-shapes.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-trig/CutChoice.json';

const wording = bindMoment(wordingData, 'g10-trig/CutChoice', ['A', 'B', 'C'], 3);

const CORNERS: Corner[] = ['A', 'B', 'C'];
/** The small square at the foot h of the height from v; it opens towards `side`. */
const square = (h: P, v: P, side: P): P[] => { const u = (q: P) => { const d = Math.hypot(q.x - h.x, q.y - h.y); return p((q.x - h.x) / d * 0.5, (q.y - h.y) / d * 0.5); }; const a = u(v), b = u(side); return [p(h.x + a.x, h.y + a.y), p(h.x + a.x + b.x, h.y + a.y + b.y), p(h.x + b.x, h.y + b.y)]; };

/** One triangle, three heights: which small triangle keeps enough data? */
export default function CutChoice() {
  const [guess, setGuess] = useState<Corner | ''>(''); const [cut, setCut] = useState<Corner | ''>(''); const [seen, see] = useSeen<Corner>([]);
  const { A, B, C: K } = TRI; const pick = (k: Corner) => { setCut(k); see(k); };
  const H = cut ? footOf(cut) : null; const v = cut ? TRI[cut] : A;
  return (
    <Sim name="CutChoice" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.2, 11.2]} y={[-1.4, 8.1]} aspect={0.766} axes={false} grid={false} label={cut ? `משולש ABC והגובה מהקודקוד ${cut}` : 'משולש ABC. AB שווה 8, AC שווה 10, זווית A 60 מעלות'}>
          <Poly pts={[A, B, K]} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.08} />
          {H && cut !== 'A' && <Poly pts={[A, H, v]} close stroke="none" fill={C.c} fillOpacity={0.3} />}
          <Seg a={B} b={K} stroke={C.b} width={3.5} />
          {H && <><Seg a={v} b={H} stroke={C.fg} width={2} dash="6 5" /><Poly pts={square(H, v, cut === 'A' ? K : A)} stroke={C.fg} width={1.5} /></>}
          <Arc at={A} rpx={26} a={0} b={argDeg(B) ?? 60} stroke={C.d} />
          <Label at={A} text={cut === 'A' ? '?' : '60°'} dx={29} dy={-11} fill={C.d} />
          <Label at={p(2, 2 * Math.sqrt(3))} text="8" anchor="end" dx={-9} dy={0} fill={C.a} /><Label at={p(5, 0)} text="10" anchor="middle" dx={cut === 'B' ? 18 : 0} dy={20} fill={C.a} /><Label at={p(7, 2 * Math.sqrt(3))} text="?" dx={10} dy={0} fill={C.b} />
          <Label at={A} text="A" anchor="end" dx={-6} dy={12} /><Label at={B} text="B" anchor="middle" dx={0} dy={-9} /><Label at={K} text="C" dx={6} dy={12} />
        </Plot></>}>
      <Controls><Pick label="הגובה" value={cut as Corner} onChange={pick} options={[['A', 'מ $A$'], ['B', 'מ $B$'], ['C', 'מ $C$']]} /></Controls>
      <Reply {...cutReply(guess, seen.length === 3)} />
      <Found caption={wording.caption} head={wording.headers} rows={CORNERS.map((k) => ({ key: k, cells: [`מ $${k}$`, KNOWN[k].data, KNOWN[k].result], seen: seen.includes(k), now: k === cut }))} />
    </Sim>
  );
}
