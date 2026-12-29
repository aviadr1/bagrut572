import { useState } from 'react';
import { C, Plot } from '../../../lib/plot/Plot';
import { Controls, Row, Sim, Slider, Btn } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Guess, Live, Reply, useSeen } from '../Story';
import { Shape } from './draw';
import { A3, A4, BEST, fits, zoomReply, type ZoomGuess } from './03-similarity.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/PageZoom.json';

const wording = bindMoment(wordingData, 'g10-geometry/PageZoom', ['z200', 'z150', 'z141'], 0);

const rect = (w: number, h: number) => [p(0, 0), p(w / 100, 0), p(w / 100, h / 100), p(0, h / 100)];
/** Moment 2: an A4 page is enlarged until it fills an A3 sheet, which has twice the area. */
export default function PageZoom() {
  const [g, setG] = useState<ZoomGuess | ''>(''); const [z, setZ] = useState(100); const [seen, see] = useSeen<number>([]);
  const set = (v: number) => { const x = Math.min(200, Math.max(100, v)); setZ(x); see(x); };
  const w = (A4.w * z) / 100, h = (A4.h * z) / 100, ok = fits(z);
  return (
    <Sim name="PageZoom" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={[-0.5, 5]} y={[-0.4, 6.3]} aspect={1.218} axes={false} grid={false} label={`עמוד מוגדל ל ${z} אחוזים על דף A3. ${ok ? 'הוא נכנס' : 'הוא גולש'}`}>
          <Shape pts={rect(w, h)} color={ok ? C.b : C.d} fill={0.22} /><Shape pts={rect(A3.w, A3.h)} fill={0.05} />
        </Plot></>}>
      <Controls>
        <Slider label="הגדלה באחוזים" value={z} min={100} max={200} step={1} show={`${z}`} onChange={set} />
        <Row label="עוד צעד קטן"><Btn onClick={() => set(z - 1)}>פחות 1</Btn><Btn onClick={() => set(z + 1)}>עוד 1</Btn></Row>
      </Controls>
      <Live items={[{ text: `כל אורך גדל פי $${fmt(z / 100, 2)}$` }, { text: `השטח גדל פי $${fmt((z / 100) ** 2, 2)}$`, tone: C.b }, { text: ok ? (z === BEST ? 'ממלא את הדף' : 'נכנס, ונשאר מקום') : 'גולש מהדף', strong: true }]} />
      <Reply {...zoomReply(g, seen.includes(BEST))} />
    </Sim>
  );
}
