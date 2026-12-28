import { useState } from 'react';
import { C, Dot, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, rad } from '../../../lib/plot/math';
import { Guess, Live, Reply, useSeen } from '../Story';
import { Corner, Line, Shape } from './draw';
import { lean, MEDIAN, POINT, spotReply, type SpotGuess } from './04-medians-and-heights.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/FingerTip.json';

const wording = bindMoment(wordingData, 'g10-geometry/FingerTip', ['third', 'half', 'two'], 0);

const A = p(2.4, 11), B = p(0, 0), D = p(12, 0), M = p(6, 0), on = (t: number) => p(A.x + ((M.x - A.x) * t) / MEDIAN, A.y + ((M.y - A.y) * t) / MEDIAN);
/** Moment 1: a card triangle on a fingertip that moves along the median. Above: from the top. Below: from the side. */
export default function FingerTip() {
  const [g, setG] = useState<SpotGuess | ''>(''); const [t, setT] = useState(5); const [seen, see] = useSeen<number>([]);
  const set = (v: number) => { setT(v); see(v); };
  const f = on(t), tilt = rad(lean(t)), o = p(6, -4.2), end = (d: number) => p(o.x + d * 0.8 * Math.cos(tilt), o.y - d * 0.8 * Math.sin(tilt));
  const say = t === POINT ? 'המשולש ישר' : t < POINT ? 'צד הצלע יורד' : 'צד הקודקוד יורד';
  return (
    <Sim name="FingerTip" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={[-1.6, 13.6]} y={[-7.6, 12.6]} aspect={1.329} axes={false} grid={false} label={`משולש מקרטון על אצבע במרחק ${fmt(t, 1)} מהקודקוד לאורך תיכון של 12. ${say}`}>
          <Shape pts={[A, B, D]} /><Line a={A} b={M} color={C.muted} dash="6 5" />
          <Corner at={A} name="A" from={p(5, 4)} /><Corner at={M} name="M" from={p(6, 5)} /><Dot at={f} r={9} fill={C.b} />
          <Seg a={o} b={p(o.x, -7.4)} stroke={C.b} width={14} /><Seg a={end(-t)} b={end(MEDIAN - t)} stroke={t === POINT ? C.c : C.a} width={6} /><Dot at={o} r={6} fill={C.b} />
          <Label at={end(-t)} text="A" anchor="middle" dy={-12} fill={C.fg} /><Label at={end(MEDIAN - t)} text="M" anchor="middle" dy={-12} fill={C.fg} />
        </Plot></>}>
      <Controls><Slider label="מרחק האצבע מהקודקוד" value={t} min={3} max={11} step={0.5} show={fmt(t, 1)} onChange={set} /></Controls>
      <Live items={[{ text: `התיכון: $12$. מ־$A$ לאצבע: $${fmt(t, 1)}$, ומשם ל־$M$: $${fmt(MEDIAN - t, 1)}$` }, { text: say, strong: true, tone: t === POINT ? C.c : undefined }]} />
      <Reply {...spotReply(g, seen.includes(POINT))} />
    </Sim>
  );
}
