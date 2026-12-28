import { useState } from 'react';
import { C, Fill, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { area, areaReply, type AreaGuess } from './04-integrals.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/SameArea.json';

const wording = bindMoment(wordingData, 'exp-log/SameArea', ['less', 'same', 'more'], 2);

/** Slide a window [a, ra] along 1/x: only the ratio of its ends matters. */
export default function SameArea() {
  const [guess, setGuess] = useState<AreaGuess | ''>(''); const [a, setA] = useState(1); const [r, setR] = useState(2); const [seen, see] = useSeen<string>(['r2']); const [moved, setMoved] = useState(false);
  const top = 9 / r; const go = (v: number) => { const t = clamp(snap(v, 0.1), 0.5, Math.min(4, top)); setA(t); if (t >= 3 && r === 2) setMoved(true); };
  const ratio = (k: number) => { setR(k); setA(Math.min(a, snap(Math.floor(90 / k) / 10, 0.1))); see(`r${k}`); }; const b = a * r;
  return (
    <Sim name="SameArea" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot xName="" x={[-0.9, 9.6]} y={[-0.28, 2.15]} aspect={0.7} label={`השטח מתחת לאחד חלקי x בין ${fmt(a)} ל־${fmt(b)} הוא ${fmt(area(r), 3)}`}>
          <Fill f={(x) => 1 / x} a={a} b={b} fill={C.b} opacity={0.45} />
          <Fn f={(x) => (x > 0 ? 1 / x : NaN)} from={0.3} stroke={C.a} />
          <Seg a={p(a, 0)} b={p(a, 1 / a)} stroke={C.b} width={2.5} /><Seg a={p(b, 0)} b={p(b, 1 / b)} stroke={C.b} width={2.5} />
          <Label key={a} at={p(a, 1 / a)} text={fmt(1 / a)} dx={10} dy={-14} fill={C.b} />
          <Handle at={p(a, 0)} name="הקצה השמאלי" color={C.b} valueText={`מ־${fmt(a)} עד ${fmt(b)}, שטח ${fmt(area(r), 3)}`} onMove={(q) => go(q.x)} onArrow={(dx, dy) => go(a + (dx + dy) * 0.1)} />
        </Plot></>}>
      <Controls>
        <Slider label="הקצה השמאלי" value={a} min={0.5} max={Math.min(4, Math.floor(top * 10) / 10)} step={0.1} show={fmt(a)} onChange={go} />
        <Row label="היחס בין הקצוות">{[2, 3, 6].map((k) => <Btn key={k} on={k === r} onClick={() => ratio(k)}>{`$${k}$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `מ־$${fmt(a)}$ עד $${fmt(b)}$` }, { text: `רוחב $${fmt(b - a)}$` }, { text: `שטח $${fmt(area(r), 3)}$`, tone: C.b, strong: true }]} />
      <Reply {...areaReply(guess, moved)} />
      <Found caption={wording.caption} head={wording.headers} rows={[2, 3, 6].map((k) => ({ key: String(k), cells: [`$${k}$`, `$${fmt(area(k), 3)}$`], seen: seen.includes(`r${k}`), now: k === r }))} />
    </Sim>
  );
}
