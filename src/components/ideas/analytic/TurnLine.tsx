import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { add, angDiff, argDeg, clamp, fmt, p, scale, snap, sub, toP } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { lineDistance, RADIUS, turnReply, type TurnGuess } from './01-line-and-circle.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/TurnLine.json';

const wording = bindMoment(wordingData, 'analytic/TurnLine', ['one', 'two', 'none'], 3);

const T = p(4, 3); const O = p(0, 0); const BASE = argDeg(T)!; const TURNS = [0, 20, 40];
/** Moment 2, the reason: a line through T that is not perpendicular to the radius has a point closer to the centre than T. */
export default function TurnLine() {
  const [guess, setGuess] = useState<TurnGuess>(''); const [deg, setDeg] = useState(90); const [most, setMost] = useState(0);
  const move = (v: number) => { const d = snap(clamp(v, 40, 140), 1); setDeg(d); setMost((m) => Math.max(m, Math.abs(d - 90))); };
  const u = toP({ r: 1, deg: BASE + deg }); const d = lineDistance(deg); const foot = add(T, scale(u, -(T.x * u.x + T.y * u.y))); const other = add(T, scale(sub(foot, T), 2)); const one = deg === 90; const out = scale(foot, 1 / d);
  return (
    <Sim name="TurnLine" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-6.6, 8.6]} y={[-6, 8.4]} aspect={0.947} axes={false} label={`ישר דרך T, בזווית ${deg} מעלות לרדיוס`}>
          <Ring at={O} r={RADIUS} stroke={C.a} width={2.75} />
          <Seg a={add(T, scale(u, -20))} b={add(T, scale(u, 20))} stroke={C.b} width={2.75} />
          <Seg a={O} b={T} stroke={C.muted} width={2} />{!one && <Seg a={O} b={foot} stroke={C.c} width={4} />}
          <Dot at={O} r={4} fill={C.muted} /><Dot at={T} r={6} fill={C.b} />{!one && <><Dot at={other} r={6} fill={C.b} /><Dot at={foot} r={4} fill={C.c} /></>}
          <Label at={O} text="O" anchor="end" dx={-8} dy={16} fill={C.muted} /><Label at={T} text="T" anchor="middle" dx={20 * out.x} dy={6 - 20 * out.y} fill={C.b} size={18} />
          <Label at={scale(T, 0.5)} text="5" anchor={deg < 90 ? 'end' : 'start'} dx={deg < 90 ? -4 : 2} dy={deg < 90 ? -8 : 22} fill={C.muted} />
          {!one && <Label at={scale(foot, 0.5)} text={fmt(d)} anchor={deg < 90 ? 'middle' : 'end'} dx={deg < 90 ? 6 : -9} dy={deg < 90 ? 24 : -4} fill={C.c} />}
          <Handle at={add(T, scale(u, 5.2))} name="כיוון הישר" color={C.b} valueText={`זווית ${deg} מעלות, מרחק מהמרכז ${fmt(d)}`} onMove={(q) => { const a = argDeg(sub(q, T)); if (a !== null) move(90 + angDiff(a, BASE + 90)); }} onArrow={(dx, dy) => move(deg - (dx + dy) * 2)} />
        </Plot></>}>
      <Controls><Slider label="הזווית בין הישר לרדיוס" value={deg} min={40} max={140} step={1} show={`${deg}^\\circ`} onChange={move} /></Controls>
      <Live items={[{ text: `נקודות משותפות: $${one ? 1 : 2}$`, tone: C.b }, { text: `מרחק הישר מהמרכז $${fmt(d)}$`, tone: C.c, strong: true }]} />
      <Reply {...turnReply(guess, most >= 20)} />
      <Found caption={wording.caption} head={wording.headers} rows={TURNS.map((t) => ({ key: String(t), seen: most >= t, now: Math.abs(deg - 90) === t, cells: [t ? `$${90 - t}^\\circ$` : '$90^\\circ$', `$${fmt(lineDistance(90 - t))}$`, t ? '$2$' : '$1$'] }))} />
    </Sim>
  );
}
