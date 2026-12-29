import { useState } from 'react';
import { C, Handle, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap, type P } from '../../../lib/plot/math';
import { Guess, Live, Reply, useSeen } from '../Story';
import { len, Shape } from './draw';
import { areaOf, convex, middles, shapeReply, START, type Quad, type ShapeGuess } from './02-midsegment.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/CrookedQuad.json';

const wording = bindMoment(wordingData, 'g10-geometry/CrookedQuad', ['any', 'par', 'rect'], 0);

const NAMES = ['A', 'B', 'C', 'D'] as const, OUT = [[-14, -9], [14, -9], [14, 18], [-14, 18]] as const;
const OTHER: Quad[] = [[p(-4, 3), p(0, 1.5), p(4.5, 3), p(1, -2.75)], [p(-1.5, 3), p(4.5, 1), p(1, -2.5), p(-4.5, -1.5)], [p(-4.5, 0.5), p(3, 2.75), p(4, -2.5), p(-1, -2.5)]];
/** Moment 1: any quadrilateral, and the shape of the four midpoints. */
export default function CrookedQuad() {
  const [g, setG] = useState<ShapeGuess | ''>(''); const [q, setQ] = useState<Quad>(START); const [moved, touch] = useSeen<number>([]); const [n, setN] = useState(0);
  const set = (i: number, z: P) => { const next = q.map((o, k) => (k === i ? p(clamp(snap(z.x, 0.25), -4.75, 4.75), clamp(snap(z.y, 0.25), -2.75, 3)) : o)) as Quad; if (convex(next)) { setQ(next); touch(i); } };
  const m = middles(q);
  return (
    <Sim name="CrookedQuad" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={[-5.6, 5.6]} y={[-3.6, 3.7]} aspect={0.652} axes={false} grid={false} label="מרובע שאפשר לגרור את פינותיו, ובתוכו המרובע שיוצרים אמצעי הצלעות">
          <Shape pts={q} /><Shape pts={m} color={C.b} fill={0.25} />
          {q.map((a, i) => <Handle key={i} at={a} name={`הפינה ${NAMES[i]}`} label={NAMES[i]} color={C.a} step={0.25} ldx={OUT[i]![0]} ldy={OUT[i]![1]} onMove={(z) => set(i, z)} />)}
        </Plot></>}>
      <Controls><Row><Btn onClick={() => { setQ(OTHER[n % OTHER.length]!); setN(n + 1); touch(n % 4); }}>מרובע אחר</Btn></Row></Controls>
      <Live items={[{ text: `צלעות נגדיות: $${fmt(len(m[0], m[1]), 2)}$ ו $${fmt(len(m[2], m[3]), 2)}$`, tone: C.b, strong: true }, { text: `ועוד זוג: $${fmt(len(m[1], m[2]), 2)}$ ו $${fmt(len(m[3], m[0]), 2)}$`, tone: C.b, strong: true }, { text: `השטח הפנימי הוא $${fmt((100 * areaOf(m)) / areaOf(q), 0)}\\%$ מהחיצוני` }]} />
      <Reply {...shapeReply(g, moved.length >= 3)} />
    </Sim>
  );
}
