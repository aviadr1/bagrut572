import { useState } from 'react';
import { Arrow, C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { argDeg, clamp, fmt, lerp, p, rad, snap, sub } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from './moment';
import { away, TURNS, walkReply, type WalkGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/TwoWalks.json';

const wording = bindMoment(wordingData, 'vectors/TwoWalks', ['seven', 'five', 'range'], 2);

const O = p(0, 0); const K = p(3, 0); const at = (deg: number) => p(3 + 4 * Math.cos(rad(deg)), 4 * Math.sin(rad(deg)));
/** 3 km, a turn, 4 km more: how far from the start? */
export default function TwoWalks() {
  const [guess, setGuess] = useState<WalkGuess | ''>(''); const { v: turn, move, seen, has } = useStops(60, TURNS); const end = at(turn); const d = away(turn);
  const drag = (x: number, y: number) => { const a = argDeg(sub(p(x, y), K)) ?? 0; move(snap(clamp(a > 270 ? 0 : a, 0, 180), 5)); };
  return (
    <Sim name="TwoWalks" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.8, 7.8]} y={[-1, 5]} aspect={0.625} axes={false} grid={false} label={`שתי הליכות עם פנייה של ${turn} מעלות ביניהן`}>
          <Poly pts={Array.from({ length: 61 }, (_, i) => at(i * 3))} stroke={C.muted} width={1.5} dash="5 5" />
          <Seg a={O} b={end} stroke={C.c} width={3} dash="7 5" />
          <Arrow a={O} b={K} stroke={C.a} width={3.5} /><Arrow a={K} b={end} stroke={C.b} width={3.5} />
          <Dot at={O} r={5} fill={C.fg} /><Label at={O} text="התחלה" anchor="middle" dx={0} dy={22} fill={C.fg} size={15} />
          <Label at={p(1.5, 0)} text="3" anchor="middle" dx={0} dy={20} fill={C.a} size={18} /><Label at={lerp(K, end, 0.5)} text="4" dx={9} dy={14} fill={C.b} size={18} />
          {d > 1.6 && <Label at={lerp(O, end, 0.55)} text={fmt(d)} anchor="end" dx={-6} dy={-9} fill={C.c} size={18} />}
          <Handle at={end} name="סוף ההליכה השנייה" color={C.b} valueText={`פנייה ${turn} מעלות, מרחק ${fmt(d)}`} onMove={(q) => drag(q.x, q.y)} onArrow={(dx, dy) => move(clamp(turn + 5 * (dy - dx), 0, 180))} />
        </Plot></>}>
      <Controls><Slider label="הפנייה" value={turn} min={0} max={180} step={5} show={`${turn}^\\circ`} onChange={move} /></Controls>
      <Live items={[{ text: `הליכות $3$ ו $4$` }, { text: `מרחק מההתחלה $${fmt(d)}$`, tone: C.c, strong: true }]} />
      <Reply {...walkReply(guess, has(0, 180))} />
      <Found caption={wording.caption} head={wording.headers} rows={TURNS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === turn, cells: [`$${s}^\\circ$`, `$${fmt(away(s))}$`] }))} />
    </Sim>
  );
}
