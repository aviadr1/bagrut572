import { useState } from 'react';
import { Arrow, C, Dot, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { usePlay } from '../../../lib/plot/hooks';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, lerp, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join, passed } from '../sequences/talk';
import { far, farReply, STOPS, walk, type FarGuess } from './02-sums.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/TurningWalk.json';

const wording = bindMoment(wordingData, 'complex-sequences/TurningWalk', ['36', '11', '0'], 2);

const O = p(0, 0);
/** Moment 1: 36 equal steps, each turned 10 degrees from the last. */
export default function TurningWalk() {
  const [guess, setGuess] = useState<FarGuess | ''>(''); const [n, setN] = useState(3); const [seen, setSeen] = useState<number[]>([]); const pts = walk(10, n); const end = pts[n]!; const d = far(n);
  const go = (v: number) => { setN(v); setSeen((s) => join(s, passed(STOPS, 1, v))); }; const { play, stop } = usePlay((v) => go(Math.round(v)));
  return (
    <Sim name="TurningWalk" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-7.5, 8.5]} y={[-1.8, 12.8]} aspect={14.6 / 16} xName="" yName="" label={`${n} צעדים, מרחק ${fmt(d, 1)} מההתחלה`}>
          {d > 0.01 && <Seg a={O} b={end} stroke={C.b} width={2.5} dash="6 5" />}
          {pts.slice(1).map((q, i) => <Arrow key={i} a={pts[i]!} b={q} stroke={i % 2 ? C.d : C.a} width={2.5} head={8} />)}
          <Dot at={O} r={6} fill={C.fg} />{d > 0.01 && <Dot at={end} r={6} fill={C.b} />}
          {d > 5 && <Label at={lerp(O, end, 0.55)} text={fmt(d, 1)} dx={end.x < 0 ? 12 : -12} anchor={end.x < 0 ? 'start' : 'end'} dy={0} fill={C.b} size={17} />}
        </Plot></>}>
      <Controls>
        <Slider label="צעדים" value={n} min={1} max={36} onChange={(v) => { stop(); go(v); }} />
        <Row><Btn primary onClick={() => play(1, 36, 5000)}>לכו עד הסוף</Btn></Row>
      </Controls>
      <Live items={[{ text: `סך הפניות $${10 * n}^\\circ$`, tone: C.a }, { text: `המרחק $${fmt(d, 1)}$`, tone: C.b, strong: true }]} />
      <Reply {...farReply(guess, seen.includes(36))} />
      <Found caption={wording.caption} head={wording.headers} rows={STOPS.map((k) => ({ key: String(k), seen: seen.includes(k), now: k === n, cells: [`$${k}$`, `$${fmt(far(k), 1)}$`] }))} />
    </Sim>
  );
}
