import { useState } from 'react';
import { C, Dot, Plot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { Shape } from './draw';
import { above, cutReply, MEDIAN, POINT, type CutGuess } from './04-medians-and-heights.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/CutThrough.json';

const wording = bindMoment(wordingData, 'g10-geometry/CutThrough', ['same', 'top', 'base'], 2);

const A = p(3, 9), B = p(0, 0), D = p(12, 0), M = p(6, 0), at = (q: { x: number; y: number }, t: number) => p(A.x + ((q.x - A.x) * t) / MEDIAN, A.y + ((q.y - A.y) * t) / MEDIAN);
const ROWS = [6, 8, 8.5, 10] as const, NOTE: Record<number, string> = { 6: 'באמצע', 8: 'בנקודת האיזון', 8.5: 'קצת אחריה', 10: 'ליד הצלע' };
/** Moment 2: a cut parallel to the base. Through the balance point the two parts are not equal. */
export default function CutThrough() {
  const [g, setG] = useState<CutGuess | ''>(''); const [t, setT] = useState(6); const [seen, see] = useSeen<number>([6]);
  const set = (v: number) => { setT(v); see(v); };
  const L = at(B, t), R = at(D, t), top = Math.round(above(t));
  return (
    <Sim name="CutThrough" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={[-0.8, 12.8]} y={[-0.8, 9.8]} aspect={0.779} axes={false} grid={false} label={`משולש שנחתך במקביל לצלע. ${top} אחוזים מהשטח ליד הקודקוד`}>
          <Shape pts={[A, L, R]} color={C.b} fill={0.25} /><Shape pts={[L, B, D, R]} color={C.c} fill={0.18} /><Dot at={at(M, POINT)} r={7} fill={C.fg} />
        </Plot></>}>
      <Controls><Slider label="מרחק החתך מהקודקוד, לאורך התיכון" value={t} min={4} max={11} step={0.5} show={fmt(t, 1)} onChange={set} /></Controls>
      <Live items={[{ text: `ליד הקודקוד: $${top}\\%$`, tone: C.b }, { text: `ליד הצלע: $${100 - top}\\%$`, tone: C.c }]} />
      <Reply {...cutReply(g, seen.includes(POINT))} />
      <Found caption={wording.caption} head={wording.headers} rows={ROWS.map((v) => ({ key: String(v), cells: [`$${v}$, ${NOTE[v]}`, `$${Math.round(above(v))}\\%$`], seen: seen.includes(v), now: v === t }))} />
    </Sim>
  );
}
