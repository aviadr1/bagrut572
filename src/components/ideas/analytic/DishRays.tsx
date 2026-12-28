import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { usePlay } from '../../../lib/plot/hooks';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { after, before, curve, F, rayAt, RAYS, rayReply, TOTAL, type RayGuess } from './02-parabola.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/DishRays.json';

const wording = bindMoment(wordingData, 'analytic/DishRays', ['inner', 'outer', 'both'], 4);

const TONE = [C.b, C.c, C.d];
/** Moment 3: parallel rays leave together, bounce off the dish and meet at F at the same moment. */
export default function DishRays() {
  const [guess, setGuess] = useState<RayGuess>(''); const [t, setT] = useState(0); const [arrived, setArrived] = useState(false); const { play, stop } = usePlay((v) => set(v));
  const set = (v: number) => { setT(v); if (v >= TOTAL - 1e-9) setArrived(true); };
  return (
    <Sim name="DishRays" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.7, 6.9]} y={[-4.5, 4.5]} aspect={1.1} axes={false} grid={false} label={`קרניים אחרי דרך באורך ${fmt(t)}`}>
          <Seg a={p(-2, 0)} b={p(8, 0)} stroke={C.muted} width={1.25} dash="6 6" />
          <Poly pts={Array.from({ length: 85 }, (_, i) => curve(-4.2 + i * 0.1))} stroke={C.a} width={4} />
          {RAYS.flatMap((y, i) => [y, -y].map((v) => { const pts = rayAt(v, t); return <g key={v}><Seg a={pts[0]!} b={curve(v)} stroke={TONE[i]} width={1.25} dash="2 6" /><Poly pts={pts} stroke={TONE[i]} width={2.75} /><Dot at={pts[pts.length - 1]!} r={5} fill={TONE[i]} /></g>; }))}
          <Dot at={F} r={6} fill={C.fg} /><Label at={F} text="F" anchor="middle" dx={14} dy={24} size={18} />
        </Plot></>}>
      <Controls>
        <Slider label="הדרך שעברה כל קרן" value={snap(t, 0.05)} min={0} max={TOTAL} step={0.05} show={fmt(t)} onChange={(v) => { stop(); set(v); }} />
        <Row><Btn primary onClick={() => play(0, TOTAL, 3500)}>לשלוח</Btn><Btn onClick={() => { stop(); setT(0); }}>להתחלה</Btn></Row>
      </Controls>
      <Live items={RAYS.map((y, i) => ({ text: `גובה $${y}$: ${t < before(y) - 1e-9 ? 'לפני הצלחת' : t < TOTAL - 1e-9 ? 'אחרי הצלחת' : 'הגיעה'}`, tone: TONE[i] }))} />
      <Reply {...rayReply(guess, arrived)} />
      <Found caption={wording.caption} head={wording.headers} rows={RAYS.map((y) => ({ key: String(y), seen: arrived, cells: [`$${y}$`, `$${fmt(before(y))}$`, `$${fmt(after(y))}$`, `$${fmt(before(y) + after(y))}$`] }))} />
    </Sim>
  );
}
