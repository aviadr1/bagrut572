import { useState } from 'react';
import { C, Handle, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Pick, Readout, Row, Sim, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, p } from '../../../lib/plot/math';
import { FACTS, XS, type FactSet } from './facts';

/** Draw a graph by hand: five corners move up and down until every fact on the list holds. */
export default function FactGraph({ initial = 'one', initialY, ...embed }: { initial?: FactSet; initialY?: number[] } & Embed) {
  const [set, setSet] = useState<FactSet>(initial); const [ys, setYs] = useState<number[]>(initialY ?? [0, 0, 0, 0, 0]); const F = FACTS[set]; const res = F.list.map((q) => q.ok(ys));
  const move = (i: number, y: number) => setYs((s) => s.map((v, n) => (n === i ? clamp(Math.round(y), -4, 4) : v)));
  return (
    <Sim embed={embed} name="FactGraph" title="מציירים גרף לפי תכונות" ask="גררו את חמש הנקודות למעלה ולמטה, עד שכל התכונות ברשימה מתקיימות."
      stage={
        <Plot x={[-5, 5]} label={`קו שבור דרך הנקודות ${XS.map((x, i) => `(${x},${ys[i]})`).join(' ')}`}>
          <Poly pts={XS.map((x, i) => p(x, ys[i]!))} stroke={C.a} width={3} />
          {XS.map((x, i) => <Handle key={x} at={p(x, ys[i]!)} name={`נקודה ב־x=${x}`} k={`p${i}`} color={C.a} valueText={`גובה ${ys[i]}`} onMove={(q) => move(i, q.y)} onArrow={(_, dy) => move(i, ys[i]! + dy)} />)}
        </Plot>
      }>
      <Pick k="set" label="רשימה:" value={set} onChange={(v) => { setSet(v); setYs([0, 0, 0, 0, 0]); }} options={[['one', 'ראשונה'], ['two', 'שנייה'], ['three', 'שלישית']]} />
      <Readout lines={F.list.map((q, i) => `${res[i] ? '✓' : '○'} ${q.text}`)} />
      <Controls><Row k="reset"><Btn onClick={() => setYs([0, 0, 0, 0, 0])}>מההתחלה</Btn></Row></Controls>
      <Tasks key={set} items={[{ ask: 'סמנו קודם את הנקודות שחייבות להיות על הגרף, ורק אחר כך כוונו עלייה וירידה.', ok: res.every(Boolean), why: F.why }]} />
    </Sim>
  );
}
