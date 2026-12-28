import { useState } from 'react';
import { Arrow, C, Handle, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { abs, argDeg, clamp, cTex, fmt, mul, p, snap } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { SQUARE, squareReply, type SquareGuess } from './04-de-moivre.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/SquareTimes.json';

const wording = bindMoment(wordingData, 'complex/SquareTimes', ['rect', 'skew', 'square'], 0);

/** Every point of the unit square times w. */
export default function SquareTimes() {
  const [guess, setGuess] = useState<SquareGuess | ''>(''); const [w, setW] = useState(p(1, 0)); const [seen, setSeen] = useState(false);
  const move = (x: number, y: number) => { const v = p(snap(clamp(x, -2, 2), 0.5), snap(clamp(y, -2, 2), 0.5)); if (!v.x && !v.y) return; setW(v); if (v.x === 1 && v.y === 2) setSeen(true); };
  const img = SQUARE.map((q) => mul(q, w)); const flag = [p(0.2, 0.2), p(0.2, 0.8), p(0.65, 0.65), p(0.2, 0.5)];
  return (
    <Sim name="SquareTimes" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-4.3, 4.3]} aspect={0.96} xName="Re" yName="Im" label={`ריבוע היחידה, ותמונתו אחרי כפל ב־${cTex(w)}`}>
          <Poly pts={SQUARE} close stroke={C.muted} width={2} dash="5 4" /><Poly pts={flag} close stroke={C.muted} fill={C.muted} fillOpacity={0.35} />
          <Poly pts={img} close stroke={C.a} width={2} fill={C.a} fillOpacity={0.14} /><Poly pts={flag.map((q) => mul(q, w))} close stroke={C.a} fill={C.a} fillOpacity={0.45} />
          <Arrow a={img[0]!} b={img[3]!} stroke={C.c} width={3.5} /><Arrow a={img[0]!} b={img[1]!} stroke={C.b} width={3.5} />
          <Handle at={w} name="המספר w" label="w" color={C.b} valueText={cTex(w)} onMove={(z) => move(z.x, z.y)} onArrow={(dx, dy) => { const x = w.x + dx * 0.5, y = w.y + dy * 0.5; if (x || y) move(x, y); else move(x + dx * 0.5, y + dy * 0.5); }} />
        </Plot></>}>
      <Controls>
        <Slider label="החלק הממשי של $w$" value={w.x} min={-2} max={2} step={0.5} show={fmt(w.x)} onChange={(v) => move(v, w.y)} />
        <Slider label="החלק המדומה של $w$" value={w.y} min={-2} max={2} step={0.5} show={fmt(w.y)} onChange={(v) => move(w.x, v)} />
      </Controls>
      <Live items={[{ text: `שתי הצלעות באורך $${fmt(abs(w))}$`, tone: C.b }, { text: `הסתובבו ב־$${fmt(argDeg(w) ?? 0, 1)}^\\circ$`, tone: C.c }, { text: 'הזווית ביניהן $90^\\circ$', strong: true }]} />
      <Reply {...squareReply(guess, seen)} />
    </Sim>
  );
}
