import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { bend, half, ZOOMS, zoomReply, type ZoomGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/MicroZoom.json';

const wording = bindMoment(wordingData, 'g10-derivative/MicroZoom', ['more', 'same', 'straight'], 3);

/** A graph under a magnifying glass: the smooth one straightens, the corner never does. */
export default function MicroZoom() {
  const [guess, setGuess] = useState<ZoomGuess | ''>(''); const [z, setZ] = useState(0); const [top, setTop] = useState(0); const [kind, setKind] = useState<'smooth' | 'corner'>('smooth');
  const zoom = 10 ** z, w = half(zoom), smooth = kind === 'smooth'; const shown = Math.round(zoom);
  return (
    <Sim name="MicroZoom" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[1 - w, 1 + w]} y={[1 - w, 1 + w]} aspect={0.85} axes={false} label={`${smooth ? 'פרבולה' : 'גרף עם פינה'} בהגדלה פי ${shown}`}>
          <Seg a={p(1 - w, 1 - (smooth ? 2 * w : 0))} b={p(1 + w, 1 + (smooth ? 2 * w : 0))} stroke={C.muted} width={1.75} dash="6 5" />
          <Fn f={smooth ? (x) => x * x : (x) => 1 + 0.8 * Math.abs(x - 1)} stroke={C.a} width={3.25} />
          <Dot at={p(1, 1)} r={6} fill={C.b} />
        </Plot></>}>
      <Pick label="הגרף:" value={kind} onChange={setKind} options={[['smooth', 'פרבולה'], ['corner', 'גרף עם פינה']]} />
      <Controls><Slider label="הגדלה" value={z} min={0} max={3} step={0.25} show={`\\times ${shown}`} onChange={(v) => { setZ(v); if (smooth) setTop((t) => Math.max(t, v)); }} /></Controls>
      <Live items={smooth ? [{ text: `רוחב המסך $${fmt(2 * w, 3)}$` }, { text: `העיקול שנשאר $${fmt(bend(zoom), 1)}\\%$`, tone: C.a, strong: true }] : [{ text: `רוחב המסך $${fmt(2 * w, 3)}$` }, { text: 'הפינה נשארת פינה', strong: true }]} />
      <Reply {...zoomReply(guess, top >= 3)} />
      <Found caption={wording.caption} head={wording.headers} rows={ZOOMS.map((s) => ({ key: String(s), seen: 10 ** top >= s - 1e-6, now: smooth && Math.abs(zoom - s) < 1e-6, cells: [`$${s}$`, `$${fmt(2 * half(s), 3)}$`, `$${fmt(bend(s), 1)}\\%$`] }))} />
    </Sim>
  );
}
