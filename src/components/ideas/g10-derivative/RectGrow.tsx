import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Live, Reply, useSeen } from '../Story';
import { H, sideReply, W, type SideGuess } from './02-rules.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/RectGrow.json';

const wording = bindMoment(wordingData, 'g10-derivative/RectGrow', ['width', 'height', 'same'], 0);

const box = (x: number, y: number, w: number, h: number) => [p(x, y), p(x + w, y), p(x + w, y + h), p(x, y + h)];
/** A long rectangle; each side can be made longer by itself. */
export default function RectGrow() {
  const [guess, setGuess] = useState<SideGuess | ''>(''); const [a, setA] = useState(0); const [b, setB] = useState(0); const [seen, see] = useSeen<string>([]);
  const move = (na: number, nb: number) => { setA(na); setB(nb); if (na === 1 && nb === 0) see('w'); if (na === 0 && nb === 1) see('h'); };
  return (
    <Sim name="RectGrow" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.2, 10.2]} y={[-1.1, 5.2]} aspect={0.56} axes={false} grid={false} label={`מלבן 8 על 3, מוארך ב ${fmt(a)} לרוחב וב ${fmt(b)} לגובה`}>
          <Poly pts={box(0, 0, W, H)} close stroke={C.a} fill={C.a} fillOpacity={0.14} />
          {a > 0 && <Poly pts={box(W, 0, a, H)} close stroke={C.c} fill={C.c} fillOpacity={0.4} width={1.5} />}
          {b > 0 && <Poly pts={box(0, H, W, b)} close stroke={C.b} fill={C.b} fillOpacity={0.35} width={1.5} />}
          {a > 0 && b > 0 && <Poly pts={box(W, H, a, b)} close stroke={C.d} fill={C.d} fillOpacity={0.6} width={1.5} />}
          <Label at={p(W / 2, H / 2)} text="24" anchor="middle" dx={0} dy={5} /><Label at={p(W / 2, 0)} text="8" anchor="middle" dx={0} dy={20} /><Label at={p(0, H / 2)} text="3" anchor="end" dx={-8} dy={5} />
        </Plot></>}>
      <Controls><Slider label="תוספת לרוחב" value={a} min={0} max={1.5} step={0.1} show={fmt(a)} onChange={(v) => move(snap(v, 0.1), b)} /><Slider label="תוספת לגובה" value={b} min={0} max={1.5} step={0.1} show={fmt(b)} onChange={(v) => move(a, snap(v, 0.1))} /></Controls>
      <Live items={[{ text: `מימין $3\\cdot${fmt(a)}=${fmt(H * a)}$`, tone: C.c, strong: true }, { text: `למעלה $8\\cdot${fmt(b)}=${fmt(W * b)}$`, tone: C.b, strong: true }, { text: `פינה $${fmt(a * b)}$` }]} />
      <Reply {...sideReply(guess, seen.includes('w') && seen.includes('h'))} />
    </Sim>
  );
}
