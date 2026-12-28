import { useState } from 'react';
import { C, Dot, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { p, rad, type P } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { Line, Shape } from './draw';
import { need, sixReply, type SixGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/BracedPolygon.json';

const wording = bindMoment(wordingData, 'g10-geometry/BracedPolygon', ['two', 'three', 'six'], 3);

const COUNTS = [4, 5, 6, 7] as const;
const corner = (n: number, i: number): P => { const a = rad(90 + 180 / n + (360 * i) / n); return p(5 * Math.cos(a), 5 * Math.sin(a)); };
/** Moment 2: bars from one corner. Every bar closes one triangle; the rest still moves. */
export default function BracedPolygon() {
  const [g, setG] = useState<SixGuess | ''>(''); const [n, setN] = useState(5); const [k, setK] = useState(0); const [seen, see] = useSeen<number>([]);
  const pts = Array.from({ length: n }, (_, i) => corner(n, i)), done = k === need(n), closed = done ? n - 2 : k;
  const say = done ? 'המסגרת לא זזה' : 'החלק הלא צבוע עוד מתנדנד';
  return (
    <Sim name="BracedPolygon" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={[-6, 6]} y={[-5.8, 5.8]} aspect={0.967} axes={false} grid={false} label={`מסגרת עם ${n} פינות ו־${k} מוטות נוספים. ${say}`}>
          <Shape pts={pts} fill={0} width={5} color={done ? C.c : C.a} />
          {Array.from({ length: closed }, (_, i) => <Shape key={i} pts={[pts[0]!, pts[i + 1]!, pts[i + 2]!]} color={C.c} fill={i % 2 ? 0.14 : 0.28} width={1} />)}
          {Array.from({ length: k }, (_, i) => <Line key={i} a={pts[0]!} b={pts[i + 2]!} color={C.b} />)}
          {pts.map((q, i) => <Dot key={i} at={q} r={i ? 5.5 : 8} fill={i ? C.fg : C.b} />)}
        </Plot></>}>
      <Controls><Slider label="מספר הפינות" value={n} min={4} max={7} step={1} show={String(n)} onChange={(v) => { setN(v); setK(0); }} /></Controls>
      <Row><Btn primary onClick={() => { if (done) return; const v = k + 1; setK(v); if (v === need(n)) see(n); }}>להוסיף מוט</Btn><Btn onClick={() => setK(0)}>להתחיל שוב</Btn></Row>
      <Live items={[{ text: `מוטות שהוספתם: $${k}$`, tone: C.b }, { text: `משולשים סגורים: $${closed}$`, tone: C.c }, { text: say, strong: true }]} />
      <Reply {...sixReply(g, seen.includes(6))} />
      <Found caption={wording.caption} head={wording.headers} rows={COUNTS.map((c) => ({ key: String(c), cells: [`$${c}$`, `$${need(c)}$`, `$${c - 2}$`], seen: seen.includes(c), now: c === n }))} />
    </Sim>
  );
}
