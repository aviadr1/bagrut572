import { useState } from 'react';
import { Arc, C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { useGlide } from '../../../lib/plot/hooks';
import { fmt, p, rad, scale } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { A, B, bearing, DIFF, FAR, farPlace, farReply, LIMIT, toA, toB, type FarGuess } from './04-hyperbola.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/FarClap.json';

const wording = bindMoment(wordingData, 'analytic/FarClap', ['up', 'stop', 'back'], 2);

/** Moment 2: walk far along the branch. The direction settles, and that is the asymptote. */
export default function FarClap() {
  const [guess, setGuess] = useState<FarGuess>(''); const [i, setI] = useState(0); const [seen, setSeen] = useState<number[]>([0]); const r = Math.exp(useGlide(Math.log(FAR[i]!))); const reply = farReply(guess, seen);
  const q = farPlace(r); const s = Math.max(60, r); const end = p(Math.cos(rad(LIMIT)), Math.sin(rad(LIMIT))); const go = (j: number) => { setI(j); setSeen((l) => (l.includes(j) ? l : [...l, j])); };
  const pts = Array.from({ length: 90 }, (_, k) => farPlace(DIFF / 2 + (1.4 * s - DIFF / 2) * (k / 89) ** 2));
  return (
    <Sim name="FarClap" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-s * 0.95, s * 1.05]} y={[-s * 0.25, s * 1.2]} aspect={0.725} axes={false} grid={false} label={`מוחא הכף במרחק ${fmt(FAR[i]!)} מטר, בזווית ${fmt(bearing(FAR[i]!), 1)} מעלות`}>
          <Seg a={p(-2 * s, 0)} b={p(2 * s, 0)} stroke={C.muted} width={1.25} />
          {reply.done && <Seg a={p(0, 0)} b={scale(end, 2 * s)} stroke={C.fg} width={2} dash="7 6" />}
          <Poly pts={pts} stroke={C.d} width={3} />
          <Seg a={p(0, 0)} b={q} stroke={C.c} width={2.25} /><Arc at={p(0, 0)} rpx={34} a={0} b={bearing(r)} stroke={C.c} fill={C.c} />
          <Dot at={A} r={5} fill={C.a} /><Dot at={B} r={5} fill={C.b} /><Dot at={q} r={7} fill={C.d} />
          {s < 200 && <><Label at={A} text="A" anchor="middle" dx={0} dy={24} fill={C.a} size={18} /><Label at={B} text="B" anchor="middle" dx={0} dy={24} fill={C.b} size={18} /></>}
          <Label at={p(0, 0)} text={`${fmt(bearing(FAR[i]!), 1)}°`} anchor="end" dx={-10} dy={-14} fill={C.c} size={17} />
        </Plot></>}>
      <Controls><Row label="מטרים מהאמצע">{FAR.map((f, j) => <Btn key={f} on={j === i} onClick={() => go(j)}>{`$${f}$`}</Btn>)}</Row></Controls>
      <Live items={[{ text: `ההפרש $${fmt(toA(farPlace(FAR[i]!)) - toB(farPlace(FAR[i]!)))}$`, tone: C.d }, { text: `הזווית $${fmt(bearing(FAR[i]!), 1)}^\\circ$`, tone: C.c, strong: true }]} />
      <Reply {...reply} />
      <Found caption={wording.caption} head={wording.headers} rows={FAR.map((f, j) => ({ key: String(f), seen: seen.includes(j), now: j === i, cells: [`$${f}$`, `$${fmt(bearing(f), 2)}^\\circ$`] }))} />
    </Sim>
  );
}
