import { useState } from 'react';
import { C, Plot, Poly } from '../../../lib/plot/Plot';
import { Pick, Sim } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { areaOf, reach, roundReply, SHAPES, sides, type RoundGuess, type Shape } from './02-geometry.story';

const outline = (s: Shape) => { const n = sides(s), R = reach(s), t0 = -Math.PI / 2 + Math.PI / n; return Array.from({ length: n }, (_, i) => p(R * Math.cos(t0 + (2 * Math.PI * i) / n), R * Math.sin(t0 + (2 * Math.PI * i) / n))); };
/** Regular shapes with one perimeter: more sides, more area. */
export default function MoreSides() {
  const [guess, setGuess] = useState<RoundGuess | ''>(''); const [s, setS] = useState<Shape>('3'); const [seen, see] = useSeen<Shape>(['3']);
  return (
    <Sim name="MoreSides" title="אותו חבל, צורות אחרות" ask="החבל סגור, ואורכו תמיד $20$. בכל צורה כל הצלעות שוות."
      stage={<>
        <Guess ask="עכשיו אין חוף, ומותרת כל צורה סגורה שהיקפה $20$. באיזו צורה השטח הגדול ביותר?" value={guess} onChange={setGuess} options={[['same', 'בכולן אותו שטח'], ['square', 'ריבוע'], ['circle', 'עיגול']]} />
        <Plot x={[-5.2, 5.2]} aspect={0.86} axes={false} grid={false} label={`${s === 'circle' ? 'עיגול' : `מצולע עם ${s} צלעות`}, היקף 20, שטח ${fmt(areaOf(s))}`}>
          <Poly pts={outline(s)} close stroke={C.b} width={3.5} fill={C.c} fillOpacity={0.28} />
        </Plot></>}>
      <Pick label="הצורה:" value={s} onChange={(v) => { setS(v); see(v); }} options={SHAPES} />
      <Live items={[{ text: 'היקף $20$', tone: C.b }, { text: `שטח $${fmt(areaOf(s))}$`, tone: C.c, strong: true }]} />
      <Reply {...roundReply(guess, seen.includes('circle') && seen.includes('4'))} />
      <Found caption="השטח של כל צורה" head={['צורה', 'שטח']} rows={SHAPES.map(([k, name]) => ({ key: k, seen: seen.includes(k), now: k === s, cells: [name, `$${fmt(areaOf(k))}$`] }))} />
    </Sim>
  );
}
