import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { usePlay } from '../../../lib/plot/hooks';
import { clamp, fmt, p, rad, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { foot, head, LADDER, lowReply, midReply, slid, step, STEPS, type LowGuess, type MidGuess } from './05-loci.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/LadderMid.json';
import otherWordingData from '../../../data/moments/analytic/LadderLow.json';

const wording = bindMoment(wordingData, 'analytic/LadderMid', ['in', 'out', 'line'], 0);
const otherWording = bindMoment(otherWordingData, 'analytic/LadderLow', ['circle', 'flat', 'tall'], 3);

/** Moments 1 and 2. part="mid": who stands in the middle. part="low": who stands lower, and where the clock t disappears. */
export default function LadderSlide({ part = 'mid' }: { part?: 'mid' | 'low' }) {
  const mid = part === 'mid'; const [g1, setG1] = useState<MidGuess>(''); const [g2, setG2] = useState<LowGuess>('');
  const [k, setK] = useState(mid ? 2 : 1); const [t, setT] = useState(75); const [span, setSpan] = useState<[number, number]>([75, 75]); const [seen, setSeen] = useState<number[]>([]); const { play, stop } = usePlay((v) => move(v));
  const move = (v: number) => { const n = clamp(v, 0, 90); setT(n); setSpan(([a, b]) => { const s: [number, number] = [Math.min(a, n), Math.max(b, n)]; if (slid(...s)) setSeen((l) => (l.includes(k) ? l : [...l, k])); return s; }); };
  const choose = (n: number) => { stop(); setK(n); setSpan([t, t]); };
  const q = step(k, t); const c = Math.cos(rad(t)), s = Math.sin(rad(t)); const trail = Array.from({ length: 61 }, (_, i) => step(k, span[0] + ((span[1] - span[0]) * i) / 60));
  return (
    <Sim name={mid ? 'LadderMid' : 'LadderLow'} title={mid ? wording.title : otherWording.title} ask={mid ? wording.instructions : otherWording.instructions}
      stage={<>
        {mid ? <Guess ask={wording.question} value={g1} onChange={setG1} options={wording.options} />
          : <Guess ask={otherWording.question} value={g2} onChange={setG2} options={otherWording.options} />}
        <Plot x={[-0.6, 4.7]} y={[-0.6, 4.5]} aspect={0.962} axes={false} grid={false} label={`סולם בזווית ${fmt(t, 0)} מעלות לרצפה`}>
          <Seg a={p(0, 0)} b={p(6, 0)} stroke={C.fg} width={3} /><Seg a={p(0, 0)} b={p(0, 6)} stroke={C.fg} width={3} />
          {[15, 30, 45, 60, 75].filter((d) => d > span[0] && d < span[1]).map((d) => <Seg key={d} a={foot(d)} b={head(d)} stroke={C.muted} width={1.25} opacity={0.6} />)}
          <Poly pts={trail} stroke={C.b} width={4} />
          <Seg a={foot(t)} b={head(t)} stroke={C.a} width={4} />
          {mid ? <Seg a={p(0, 0)} b={q} stroke={C.c} width={2.5} dash="5 5" /> : <><Seg a={p(0, q.y)} b={q} stroke={C.c} width={2.5} /><Seg a={p(q.x, 0)} b={q} stroke={C.d} width={2.5} /></>}
          <Dot at={head(t)} r={5} fill={C.a} /><Dot at={q} r={7} fill={C.b} />
          {mid ? <Label at={p(q.x / 2, q.y / 2)} text={fmt(Math.hypot(q.x, q.y))} anchor="middle" dx={t < 45 ? -14 * s : 14 * s} dy={t < 45 ? 5 - 16 * c : 5 + 14 * c} fill={C.c} />
            : <>{q.x > 0.4 && <Label at={p(q.x / 2, q.y)} text="x" anchor="middle" dx={0} dy={q.y > 0.45 ? 19 : -9} fill={C.c} size={18} />}{q.y > 0.4 && <Label at={p(q.x, q.y / 2)} text="y" anchor="end" dx={-8} dy={5} fill={C.d} size={18} />}</>}
          <Handle at={foot(t)} name="הקצה התחתון" color={C.a} valueText={`זווית ${fmt(t, 0)} מעלות`} onMove={(z) => { stop(); move(snap((Math.acos(clamp(z.x / LADDER, 0, 1)) * 180) / Math.PI, 1)); }} onArrow={(dx, dy) => { stop(); move(Math.round(t) - (dx - dy) * 3); }} />
        </Plot></>}>
      <Controls>
        {!mid && <Row label="המרחק מהקצה התחתון">{STEPS.map((n) => <Btn key={n} on={n === k} onClick={() => choose(n)}>{`$${n}$`}</Btn>)}</Row>}
        <Slider label="הזווית עם הרצפה" value={Math.round(t)} min={0} max={90} step={1} show={`${fmt(t, 0)}^\\circ`} onChange={(v) => { stop(); move(v); }} />
        <Row><Btn primary onClick={() => play(88, 2, 2600)}>לתת לו להחליק</Btn></Row>
      </Controls>
      {mid ? <Live items={[{ text: `אורך הסולם $${LADDER}$`, tone: C.a }, { text: `מהפינה לאמצע $${fmt(Math.hypot(q.x, q.y))}$`, tone: C.c, strong: true }]} />
        : <Live items={[{ text: `$x=${fmt(q.x)}$`, tone: C.c }, { text: `$y=${fmt(q.y)}$`, tone: C.d }, { text: `$\\left(\\frac{x}{${LADDER - k}}\\right)^2+\\left(\\frac{y}{${k}}\\right)^2=${fmt((q.x / (LADDER - k)) ** 2 + (q.y / k) ** 2)}$`, strong: true }]} />}
      <Reply {...(mid ? midReply(g1, seen.includes(2)) : lowReply(g2, seen.includes(1)))} />
      {!mid && <Found caption={otherWording.caption} head={otherWording.headers} rows={STEPS.map((n) => ({ key: String(n), seen: seen.includes(n), now: n === k, cells: [`$${n}$`, `$${LADDER - n}$`, `$${n}$`] }))} />}
    </Sim>
  );
}
