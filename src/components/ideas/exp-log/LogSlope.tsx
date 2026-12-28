import { useState } from 'react';
import { C, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { logSlopeReply, type LogSlopeGuess } from './02-logarithmic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/LogSlope.json';

const wording = bindMoment(wordingData, 'exp-log/LogSlope', ['quarter', 'same', 'four'], 2);

const ROWS = [0.5, 1, 2, 4, 5];
/** The slope of ln x times x is 1 everywhere. */
export default function LogSlope() {
  const [guess, setGuess] = useState<LogSlopeGuess | ''>(''); const [x, setX] = useState(1); const [seen, see] = useSeen<number>([1]);
  const go = (v: number) => { const t = clamp(snap(v, 0.1), 0.3, 6); setX(t); see(t); }; const y = Math.log(x); const m = 1 / x;
  return (
    <Sim name="LogSlope" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.5, 7.6]} y={[-1.7, 3]} aspect={0.75} label={`הגרף של ln x עם השיפוע בנקודה x=${fmt(x)}`}>
          <Fn f={(t) => (t > 0 ? Math.log(t) : NaN)} stroke={C.a} />
          <Seg a={p(x, y)} b={p(x + 1, y)} stroke={C.fg} width={2} />
          <Seg a={p(x + 1, y)} b={p(x + 1, y + m)} stroke={C.c} width={4} />
          <Seg a={p(x - 1, y - m)} b={p(x + 1.6, y + 1.6 * m)} stroke={C.muted} width={1.25} dash="5 5" />
          <Label at={p(x + 0.5, y)} text="1" anchor="middle" dx={0} dy={20} />
          {x > 1.8 ? <Label key={`low${x}`} at={p(x + 1, y)} text={fmt(m)} dx={8} dy={20} fill={C.c} /> : <Label key="side" at={p(x + 1, y + m / 2)} text={fmt(m)} dx={9} dy={5} fill={C.c} />}
          <Handle at={p(x, y)} name="נקודה על הגרף" color={C.a} valueText={`x שווה ${fmt(x)}, שיפוע ${fmt(m)}`} onMove={(q) => go(q.x)} onArrow={(dx, dy) => go(x + (dx + dy) * 0.1)} />
        </Plot></>}>
      <Controls><Slider label="הכמות $x$" value={x} min={0.3} max={6} step={0.1} show={fmt(x)} onChange={go} /></Controls>
      <Live items={[{ text: `שיפוע $${fmt(m)}$`, tone: C.c }, ...(seen.includes(4) ? [{ text: 'שיפוע כפול $x$ הוא תמיד $1$', strong: true }] : [])]} />
      <Reply {...logSlopeReply(guess, seen.includes(4))} />
      <Found caption={wording.caption} head={wording.headers} rows={ROWS.map((r) => ({ key: String(r), cells: [`$${r}$`, `$${fmt(1 / r)}$`], seen: seen.includes(r), now: r === x }))} />
    </Sim>
  );
}
