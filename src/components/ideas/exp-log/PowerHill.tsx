import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { powerReply, quotient, type PowerGuess } from './03-investigation.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/PowerHill.json';

const wording = bindMoment(wordingData, 'exp-log/PowerHill', ['epi', 'pie', 'same'], 2);

const STOPS = [['2', 2], ['e', Math.E], ['\\pi', Math.PI], ['4', 4]] as const;
/** e^pi against pi^e, read as two heights on y = ln x / x. */
export default function PowerHill() {
  const [guess, setGuess] = useState<PowerGuess | ''>(''); const [x, setX] = useState(1.5); const [seen, see] = useSeen<number>([]);
  const go = (v: number) => { const stop = STOPS.find(([, s]) => Math.abs(s - v) < 0.05)?.[1]; const t = stop ?? clamp(snap(v, 0.1), 1, 8); setX(t); if (stop) see(stop); };
  const y = quotient(x); const name = STOPS.find(([, s]) => s === x)?.[0]; const both = seen.includes(Math.E) && seen.includes(Math.PI);
  return (
    <Sim name="PowerHill" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.85, 8.6]} y={[-0.08, 0.5]} aspect={0.75} label={`הגרף של ln x חלקי x. הגובה ב־x=${fmt(x)} הוא ${fmt(y, 4)}`}>
          <Seg a={p(0, y)} b={p(8.6, y)} stroke={C.muted} width={1.5} dash="5 5" />
          <Fn f={(t) => (t > 0 ? quotient(t) : NaN)} stroke={C.a} />
          {STOPS.filter(([, s]) => seen.includes(s)).map(([n, s]) => <Dot key={n} at={p(s, quotient(s))} r={4.5} fill={C.c} />)}
          <Seg a={p(x, 0)} b={p(x, y)} stroke={C.b} width={3} />
          <Label at={p(x, y / 2)} text={fmt(y, 4)} dx={9} dy={5} fill={C.b} />
          <Handle at={p(x, y)} name="נקודה על הגרף" color={C.a} valueText={`x שווה ${fmt(x)}, גובה ${fmt(y, 4)}`} onMove={(q) => go(q.x)} onArrow={(dx, dy) => go(snap(x, 0.1) + (dx + dy) * 0.1)} />
        </Plot></>}>
      <Controls>
        <Slider label="המקום $x$" value={x} min={1} max={8} step={0.01} show={name ?? fmt(x)} onChange={go} />
        <Row label="עברו אל">{STOPS.map(([n, s]) => <Btn key={n} on={s === x} onClick={() => go(s)}>{`$${n}$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `הגובה ב־$x=${name ?? fmt(x)}$ הוא $${fmt(y, 4)}$`, strong: true, tone: C.b }]} />
      <Reply {...powerReply(guess, both)} />
      <Found caption={wording.caption} head={wording.headers} rows={STOPS.map(([n, s]) => ({ key: n, cells: [`$${n}$`, `$${fmt(quotient(s), 4)}$`], seen: seen.includes(s), now: s === x }))} />
    </Sim>
  );
}
