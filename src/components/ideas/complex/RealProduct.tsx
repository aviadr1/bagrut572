import { useState } from 'react';
import { Arrow, C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, cTex, p, type P } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { isHit, realReply, timesZ, Z, type RealGuess } from './01-algebraic-form.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/RealProduct.json';

const wording = bindMoment(wordingData, 'complex/RealProduct', ['same', 'conj', 'i'], 0);

/** Look for numbers w that make (2+i)w real. */
export default function RealProduct() {
  const [guess, setGuess] = useState<RealGuess | ''>(''); const [w, setW] = useState<P>(p(1, 1)); const [hits, setHits] = useState<P[]>([]);
  const q = timesZ(w); const real = isHit(w); const move = (x: number, y: number) => { const v = p(clamp(Math.round(x), -4, 4) || 0, clamp(Math.round(y), -2, 2) || 0); setW(v); if (isHit(v)) setHits((h) => (h.some((o) => o.x === v.x && o.y === v.y) ? h : [...h, v])); };
  return (
    <Sim name="RealProduct" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-11.2, 11.2]} aspect={0.86} xName="Re" yName="Im" label={`w הוא ${cTex(w)} והמכפלה ${cTex(q)}`}>
          <Arrow a={p(0, 0)} b={Z} stroke={C.muted} width={2.5} />
          {hits.length > 1 && <Seg a={p(-12, 6)} b={p(12, -6)} stroke={C.a} width={1.5} dash="5 5" />}
          {hits.map((h) => <Dot key={`${h.x},${h.y}`} at={h} r={5} fill={C.a} hollow />)}
          <Arrow a={p(0, 0)} b={q} stroke={real ? C.b : C.c} width={3} /><Dot at={q} r={6} fill={real ? C.b : C.c} />
          {(q.x !== 0 || q.y !== 0) && <Label at={q} text={cTex(q).replaceAll('-', '−')} dx={6} dy={-13} fill={real ? C.b : C.c} size={18} />}
          <Handle at={w} name="המספר w" label="w" ldy={w.y < 0 ? 24 : -12} color={C.a} valueText={`${cTex(w)}, המכפלה ${cTex(q)}`} onMove={(z) => move(z.x, z.y)} onArrow={(dx, dy) => move(w.x + dx, w.y + dy)} />
        </Plot></>}>
      <Controls>
        <Slider label="החלק הממשי של $w$" value={w.x} min={-4} max={4} onChange={(v) => move(v, w.y)} />
        <Slider label="החלק המדומה של $w$" value={w.y} min={-2} max={2} onChange={(v) => move(w.x, v)} />
      </Controls>
      <Live items={[{ text: `$w=${cTex(w)}$`, tone: C.a }, { text: `$(2+i)w=${cTex(q)}$`, tone: real ? C.b : C.c, strong: true }]} />
      <Reply {...realReply(guess, hits.length > 0)} />
    </Sim>
  );
}
