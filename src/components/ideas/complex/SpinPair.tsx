import { useState } from 'react';
import { Arrow, C, Label, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { usePlay } from '../../../lib/plot/hooks';
import { add, fmt, lerp, p, rad, toP } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { BETWEEN, spinReply, sumLen, type SpinGuess } from './03-polar-form.story';
import { join } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/SpinPair.json';

const wording = bindMoment(wordingData, 'complex/SpinPair', ['change', 'same', 'zero'], 2);

/** Place of a label next to the middle of an arrow, on its outer side. */
const beside = (deg: number) => ({ anchor: 'middle' as const, dx: 15 * Math.sin(rad(deg)), dy: 6 + 15 * Math.cos(rad(deg)) });
/** Two arrows that turn together: the height is the wave, the length does not change. */
export default function SpinPair() {
  const [guess, setGuess] = useState<SpinGuess | ''>(''); const [t, setT] = useState(20); const [gap, setGap] = useState<number>(90); const [far, setFar] = useState(20); const [seen, setSeen] = useState<number[]>([]); const { play, stop, playing } = usePlay((v) => { setT(v); setFar((f) => Math.max(f, v)); });
  const u = toP({ r: 3, deg: t }); const v = toP({ r: 4, deg: t + gap }); const s = add(u, v); const L = sumLen(3, 4, gap); const reached = far >= 180;
  return (
    <Sim name="SpinPair" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-7.8, 7.8]} aspect={0.98} xName="" yName="" label={`חצים באורך 3 ו־4 בזווית ${gap} מעלות, וסכום באורך ${fmt(L)}`}>
          <Ring at={p(0, 0)} r={L} stroke={C.b} dash="4 5" />
          <Seg a={s} b={p(0, s.y)} stroke={C.muted} width={1.5} dash="4 4" /><Seg a={p(0, 0)} b={p(0, s.y)} stroke={C.d} width={6} opacity={0.75} />
          <Arrow a={p(0, 0)} b={u} stroke={C.a} width={3} /><Arrow a={u} b={s} stroke={C.c} width={3} /><Arrow a={p(0, 0)} b={s} stroke={C.b} width={4} />
          <Label at={lerp(p(0, 0), u, 0.55)} text="3" {...beside(t)} fill={C.a} /><Label at={lerp(u, s, 0.5)} text="4" {...beside(t + gap)} fill={C.c} />
          <Label at={s} text={fmt(L)} dx={s.x < 0 ? -9 : 9} dy={s.y < 0 ? 20 : -9} anchor={s.x < 0 ? 'end' : 'start'} fill={C.b} size={18} />
        </Plot></>}>
      <Controls>
        <Row><Btn primary onClick={() => (playing ? stop() : play(0, 360, 5000))}>{playing ? 'עצרו' : 'סיבוב שלם'}</Btn></Row>
        <Slider label="הזמן, במעלות סיבוב" value={Math.round(t)} min={0} max={360} step={5} show={`${Math.round(t)}^\\circ`} onChange={(x) => { stop(); setT(x); setFar((f) => Math.max(f, x)); }} />
        <Row label="הזווית ביניהם">{BETWEEN.map((g) => <Btn key={g} on={g === gap} onClick={() => { setGap(g); setSeen((o) => join(o, [90, g])); }}>{`$${g}^\\circ$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `הגובה עכשיו $${fmt(s.y, 1)}$`, tone: C.d }, { text: `אורך הסכום $${fmt(L)}$`, tone: C.b, strong: true }]} />
      <Reply {...spinReply(guess, reached)} />
      <Found caption={wording.caption} head={wording.headers} rows={BETWEEN.map((g) => ({ key: String(g), seen: seen.includes(g) || (g === 90 && gap === 90), now: g === gap, cells: [`$${g}^\\circ$`, `$${fmt(sumLen(3, 4, g))}$`] }))} />
    </Sim>
  );
}
