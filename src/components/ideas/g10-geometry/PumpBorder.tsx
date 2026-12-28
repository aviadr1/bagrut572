import { useState } from 'react';
import { C, Dot, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { dist, fmt, near, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { Line } from './draw';
import { A, B, border, gap, lineReply, STREETS, type LineGuess } from './05-bisectors.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/PumpBorder.json';

const wording = bindMoment(wordingData, 'g10-geometry/PumpBorder', ['mid', 'line', 'curve'], 2);

const NAMES = ['הדרומי', 'השני', 'השלישי', 'הרביעי', 'הצפוני'];
/** Moment 1: a house moves along a street; the places that are equally far from both pumps stay marked. */
export default function PumpBorder() {
  const [g, setG] = useState<LineGuess | ''>(''); const [k, setK] = useState(0); const [x, setX] = useState(3); const [seen, see] = useSeen<number>([]);
  const y = STREETS[k]!, q = p(x, y), tie = near(gap(q), 0), done = seen.length >= 3;
  const go = (nx: number, nk: number) => { setX(nx); setK(nk); if (near(gap(p(nx, STREETS[nk]!)), 0)) see(STREETS[nk]!); };
  const say = tie ? 'המרחקים שווים: זה הגבול' : gap(q) < 0 ? 'הבית קרוב יותר למשאבה A' : 'הבית קרוב יותר למשאבה B';
  return (
    <Sim name="PumpBorder" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={[-0.8, 12.8]} y={[-1.2, 9.2]} aspect={0.765} axes={false} grid={false} label={`שתי משאבות וחמישה רחובות. ${say}`}>
          {STREETS.map((s, i) => <Seg key={s} a={p(-0.5, s)} b={p(12.5, s)} stroke={i === k ? C.fg : C.muted} width={i === k ? 3 : 1.5} opacity={i === k ? 0.6 : 0.4} />)}
          {done && <Line a={p(border(-1), -1)} b={p(border(9), 9)} color={C.c} dash="7 5" />}
          <Line a={A} b={q} color={C.a} /><Line a={B} b={q} color={C.b} />
          {seen.map((s) => <Dot key={s} at={p(border(s), s)} r={6} fill={C.c} />)}
          <Dot at={A} r={8} fill={C.a} /><Label at={A} text="A" anchor="middle" dy={-14} fill={C.fg} size={17} /><Dot at={B} r={8} fill={C.b} /><Label at={B} text="B" anchor="middle" dy={-14} fill={C.fg} size={17} />
          <Dot at={q} r={7} fill={tie ? C.c : C.fg} />
        </Plot></>}>
      <Controls>
        <Slider label="הרחוב, מדרום לצפון" value={k + 1} min={1} max={5} step={1} show={String(k + 1)} onChange={(v) => go(x, v - 1)} />
        <Slider label="מקום הבית ברחוב" value={x} min={1} max={11} step={0.5} show={fmt(x, 1)} onChange={(v) => go(v, k)} />
      </Controls>
      <Live items={[{ text: `אל $A$: $${fmt(dist(q, A), 2)}$`, tone: C.a }, { text: `אל $B$: $${fmt(dist(q, B), 2)}$`, tone: C.b }, { text: say, strong: true, tone: tie ? C.c : undefined }]} />
      <Reply {...lineReply(g, done)} />
      <Found caption={wording.caption} head={wording.headers} rows={STREETS.map((s, i) => ({ key: String(s), cells: [NAMES[i]!, `$${fmt(border(s), 1)}$`], seen: seen.includes(s), now: i === k }))} />
    </Sim>
  );
}
