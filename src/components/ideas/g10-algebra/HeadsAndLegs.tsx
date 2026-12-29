import { useState } from 'react';
import { C, Dot, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { join, passed } from '../answer';
import { Found, Guess, Live, Reply } from '../Story';
import { cageReply, feet, FEET, HEADS, TRIED, type CageGuess } from './04-systems.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-algebra/HeadsAndLegs.json';

const wording = bindMoment(wordingData, 'g10-algebra/HeadsAndLegs', ['12', '17', '23'], 3);

/** Moment 1: every pheasant that becomes a rabbit adds two feet. */
export default function HeadsAndLegs() {
  const [guess, setGuess] = useState<CageGuess | ''>(''); const [r, setR] = useState(4); const [seen, setSeen] = useState<number[]>([]);
  const n = feet(r); const go = (v: number) => { setSeen((s) => join(s, passed(TRIED, r, v))); setR(v); };
  return (
    <Sim name="HeadsAndLegs" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.7, 6.7]} y={[-0.75, 4.55]} aspect={0.72} axes={false} grid={false} label={`${r} ארנבים ו ${HEADS - r} פסיונים, ${n} רגליים`}>
          {Array.from({ length: HEADS }, (_, i) => { const x = i % 7; const y = 4 - Math.floor(i / 7); const rabbit = i < r; const c = rabbit ? C.b : C.a;
            return <g key={i}>{(rabbit ? [-0.27, -0.09, 0.09, 0.27] : [-0.09, 0.09]).map((d) => <Seg key={d} a={p(x + d * 0.7, y)} b={p(x + d, y - 0.45)} stroke={c} width={2.5} />)}<Dot at={p(x, y)} r={9} fill={c} /></g>; })}
        </Plot></>}>
      <Controls><Slider label="כמה ארנבים" value={r} min={0} max={35} onChange={go} /></Controls>
      <Live items={[{ text: `ארנבים: $${r}$`, tone: C.b }, { text: `פסיונים: $${HEADS - r}$`, tone: C.a }, { text: n === FEET ? `$${n}$ רגליים, כמו בכלוב` : `$${n}$ רגליים`, strong: true }]} />
      <Reply {...cageReply(guess, seen.includes(12))} />
      <Found caption={wording.caption} head={wording.headers} rows={TRIED.map((q) => ({ key: String(q), seen: seen.includes(q), now: q === r, cells: [`$${q}$`, `$${HEADS - q}$`, `$${feet(q)}$`] }))} />
    </Sim>
  );
}
