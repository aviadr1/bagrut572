import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { area, noteReply, type NoteGuess } from './02-graphs.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-statistics/BigNote.json';

const wording = bindMoment(wordingData, 'g10-statistics/BigNote', ['two', 'three', 'four'], 2);

const W = 2, H = 1;
const box = (x: number, y: number, k: number) => [p(x, y), p(x + W * k, y), p(x + W * k, y + H * k), p(x, y + H * k)];
/** A banknote made k times wider and k times higher holds k squared small ones. */
export default function BigNote() {
  const [guess, setGuess] = useState<NoteGuess | ''>(''); const [k, setK] = useState(1); const [seen, see] = useSeen<number>([1]);
  const go = (v: number) => { setK(v); see(v); };
  return (
    <Sim name="BigNote" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.4, 9.4]} y={[-0.85, 3.3]} aspect={0.44} axes={false} grid={false} label={`שטר מקורי, ולידו שטר רחב וגבוה פי ${k}. נכנסים בו ${area(k)} שטרות מקוריים`}>
          <Poly close pts={box(0, 0, 1)} stroke={C.a} fill={C.a} fillOpacity={0.3} /><Label at={p(1, 0.5)} text="₪" anchor="middle" dx={0} dy={6} fill={C.a} size={18} />
          <Poly close pts={box(3, 0, k)} stroke={C.b} fill={C.b} fillOpacity={0.3} />
          {Array.from({ length: k - 1 }, (_, i) => <g key={i}><Seg a={p(3, (i + 1) * H)} b={p(3 + W * k, (i + 1) * H)} stroke={C.b} width={1.25} dash="4 4" /><Seg a={p(3 + (i + 1) * W, 0)} b={p(3 + (i + 1) * W, H * k)} stroke={C.b} width={1.25} dash="4 4" /></g>)}
          <Label at={p(1, 0)} text="לפני" anchor="middle" dx={0} dy={20} fill={C.muted} size={15} /><Label at={p(3 + W * k / 2, 0)} text="אחרי" anchor="middle" dx={0} dy={20} fill={C.muted} size={15} />
        </Plot></>}>
      <Controls><Slider label="פי כמה הוגדלו הרוחב והגובה" value={k} min={1} max={3} onChange={go} /></Controls>
      <Live items={[{ text: `ההכנסה: פי $${k}$`, tone: C.a }, { text: `השטח: פי $${area(k)}$`, tone: C.b, strong: true }]} />
      <Reply {...noteReply(guess, seen.includes(2))} />
      <Found caption={wording.caption} head={wording.headers} rows={[1, 2, 3].map((v) => ({ key: String(v), cells: [`פי $${v}$`, `פי $${area(v)}$`], seen: seen.includes(v), now: v === k }))} />
    </Sim>
  );
}
