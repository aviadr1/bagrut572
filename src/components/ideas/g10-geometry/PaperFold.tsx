import { useState } from 'react';
import { C, Label, Plot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { Line, Shape } from './draw';
import { foldReply, folded, keeps, stop, type FoldGuess } from './03-similarity.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/PaperFold.json';

const wording = bindMoment(wordingData, 'g10-geometry/PaperFold', ['any', 'half', 'one'], 2);

const rect = (x: number, w: number, h: number) => [p(x, 0), p(x + w, 0), p(x + w, h), p(x, h)];
type Zone = 'short' | 'same' | 'long' | 'two';
const zone = (r: number): Zone => (keeps(r) ? 'same' : r === 2 ? 'two' : r < 1.41 ? 'short' : 'long');
const ROWS: [Zone, string, string][] = [['short', 'דף קצר', 'מאורך יותר מהדף'], ['same', 'הדף המיוחד', 'אותה צורה, בערך 1.41'], ['long', 'דף ארוך', 'מרובע יותר מהדף'], ['two', 'ארוך פי 2', 'ריבוע']];

/** Moment 1: a sheet is folded in half. Which sheet gives a half of the same shape? The half is drawn turned, next to the sheet. */
export default function PaperFold() {
  const [g, setG] = useState<FoldGuess | ''>(''); const [r, setR] = useState(1.2); const [seen, see] = useSeen<Zone>(['short']);
  const set = (v: number) => { const x = stop(v); setR(x); see(zone(x)); };
  const k = folded(r), W = 4, h = W * r, half = r / 2 <= 1 ? [h / 2, W] as const : [W, h / 2] as const;
  return (
    <Sim name="PaperFold" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={[-0.8, 10]} y={[-1, 8.8]} aspect={0.907} axes={false} grid={false} label={`דף שאורכו פי ${fmt(r, 2)} מרוחבו, וחצי ממנו שאורכו פי ${fmt(k, 2)} מרוחבו`}>
          <Shape pts={rect(0, W, h)} /><Line a={p(0, h / 2)} b={p(W, h / 2)} color={C.muted} dash="6 5" />
          <Shape pts={rect(5.4, half[0], half[1])} color={keeps(r) ? C.c : C.b} fill={0.22} />
          <Label at={p(W / 2, 0)} text="הדף" dy={24} anchor="middle" fill={C.fg} /><Label at={p(5.4 + half[0] / 2, 0)} text="החצי" dy={24} anchor="middle" fill={C.fg} />
        </Plot></>}>
      <Controls><Slider label="אורך חלקי רוחב" value={r} min={1.1} max={2} step={0.01} show={fmt(r, 2)} onChange={set} /></Controls>
      <Live items={[{ text: `בדף: $${fmt(r, 2)}$. בחצי: $${fmt(k, 2)}$`, tone: C.b }, { text: keeps(r) ? 'אותה צורה בשניהם' : 'שתי צורות שונות', strong: true }]} />
      <Reply {...foldReply(g, seen.includes('same'))} />
      <Found caption={wording.caption} head={wording.headers} rows={ROWS.map(([id, a, b]) => ({ key: id, cells: [a, b], seen: seen.includes(id), now: id === zone(r) }))} />
    </Sim>
  );
}
