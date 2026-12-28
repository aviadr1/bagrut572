import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { added, GROW, SIDE as S, squareReply, type SquareGuess } from './01-rate-of-change.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/SquareGrow.json';

const wording = bindMoment(wordingData, 'g10-derivative/SquareGrow', ['corner', 'one', 'two'], 3);

const box = (x: number, y: number, w: number, h: number) => [p(x, y), p(x + w, y), p(x + w, y + h), p(x, y + h)];
/** A square whose side grows by h: two strips and a corner. */
export default function SquareGrow() {
  const [guess, setGuess] = useState<SquareGuess | ''>(''); const [h, setH] = useState(3); const [low, setLow] = useState(3);
  return (
    <Sim name="SquareGrow" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.6, 15]} y={[-1.8, 14]} aspect={0.95} axes={false} grid={false} label={`ריבוע שצלעו 10, עם שתי רצועות ברוחב ${fmt(h)} ופינה`}>
          <Poly pts={box(0, 0, S, S)} close stroke={C.a} fill={C.a} fillOpacity={0.14} />
          <Poly pts={box(S, 0, h, S)} close stroke={C.c} fill={C.c} fillOpacity={0.35} width={1.5} />
          <Poly pts={box(0, S, S, h)} close stroke={C.c} fill={C.c} fillOpacity={0.35} width={1.5} />
          <Poly pts={box(S, S, h, h)} close stroke={C.d} fill={C.d} fillOpacity={0.6} width={1.5} />
          <Label at={p(S / 2, S / 2)} text="100" anchor="middle" dx={0} dy={5} />
          <Label at={p(S / 2, 0)} text="10" anchor="middle" dx={0} dy={20} />
          {h >= 1.5 && <Label at={p(S / 2, S + h / 2)} text={`10·${fmt(h)}`} anchor="middle" dx={0} dy={5} fill={C.fg} />}
        </Plot></>}>
      <Controls><Slider label="התוספת לצלע $h$" value={h} min={0.1} max={3} step={0.1} show={fmt(h)} onChange={(v) => { const s = snap(v, 0.1); setH(s); setLow((l) => Math.min(l, s)); }} /></Controls>
      <Live items={[{ text: `שתי רצועות $${fmt(2 * S * h)}$`, tone: C.c }, { text: `פינה $${fmt(h * h)}$`, tone: C.d }, { text: `תוספת חלקי $h$: $${fmt(added(h) / h)}$`, strong: true }]} />
      <Reply {...squareReply(guess, low <= 0.1)} />
      <Found caption={wording.caption} head={wording.headers} rows={GROW.map((s) => ({ key: String(s), seen: low <= s, now: h === s, cells: [`$${s}$`, `$${fmt(added(s))}$`, `$${fmt(added(s) / s)}$`] }))} />
    </Sim>
  );
}
