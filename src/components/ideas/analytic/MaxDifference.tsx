import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { A, B, C0, DIFFS, halfB, kindOf, maxReply, placeAt, toA, toB, type MaxGuess } from './04-hyperbola.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/MaxDifference.json';

const wording = bindMoment(wordingData, 'analytic/MaxDifference', ['narrow', 'wide', 'nothing'], 2);

/** Moment 3: raise the difference until no place is left. */
export default function MaxDifference() {
  const [guess, setGuess] = useState<MaxGuess>(''); const [d, setD] = useState(34); const [seen, setSeen] = useState<number[]>([34]); const b = halfB(d); const q = b === null ? null : d === 100 ? p(80, 0) : placeAt(45, d);
  const move = (v: number) => { setD(v); setSeen((s) => [...new Set([...s, ...DIFFS.filter((k) => k >= Math.min(v, d) && k <= Math.max(v, d))])]); };
  return (
    <Sim name="MaxDifference" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-75, 120]} y={[-80, 80]} aspect={0.82} axes={false} label={`הפרש ${d}: ${kindOf(d)}`}>
          <Seg a={A} b={B} stroke={C.fg} width={2} />
          {b !== null && (d === 100 ? <Seg a={B} b={p(130, 0)} stroke={C.d} width={5} /> : <Poly pts={Array.from({ length: 91 }, (_, i) => placeAt(-90 + 2 * i, d))} stroke={C.d} width={3} />)}
          {q && d !== 100 && <><Seg a={A} b={q} stroke={C.a} width={2} /><Seg a={B} b={q} stroke={C.b} width={2} /></>}{q && <Dot at={q} r={6} fill={C.d} />}
          <Dot at={A} r={6} fill={C.a} /><Dot at={B} r={6} fill={C.b} />
          <Label at={p(0, 0)} text={fmt(2 * C0)} anchor="middle" dx={-26} dy={22} /><Label at={A} text="A" anchor="middle" dx={0} dy={26} fill={C.a} size={18} /><Label at={B} text="B" anchor="middle" dx={0} dy={26} fill={C.b} size={18} />
        </Plot></>}>
      <Controls><Slider label="ההפרש" value={d} min={0} max={120} step={2} onChange={move} /></Controls>
      <Live items={[...(q ? [{ text: `$${fmt(toA(q), 1)}$ פחות $${fmt(toB(q), 1)}$`, tone: C.d }] : []), { text: kindOf(d), strong: true }]} />
      <Reply {...maxReply(guess, seen)} />
      <Found caption={wording.caption} head={wording.headers} rows={DIFFS.map((k) => ({ key: String(k), seen: seen.includes(k), now: k === d, cells: [`$${k}$`, kindOf(k)] }))} />
    </Sim>
  );
}
