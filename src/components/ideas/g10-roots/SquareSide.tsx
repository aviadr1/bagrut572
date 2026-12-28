import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { AREAS, sideReply, type SideGuess } from './01-meet-root.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-roots/SquareSide.json';

const wording = bindMoment(wordingData, 'g10-roots/SquareSide', ['sixteenth', 'eighth', 'half'], 2);

const box = (s: number) => [p(0, 0), p(s, 0), p(s, s), p(0, s)];
/** From the area of a square to its side. The unit square stays for comparison. */
export default function SquareSide() {
  const [guess, setGuess] = useState<SideGuess | ''>(''); const [a, setA] = useState(4); const [seen, see] = useSeen<number>([4]);
  const go = (v: number) => { setA(v); see(v); }; const s = Math.sqrt(a);
  return (
    <Sim name="SquareSide" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.35, 2.5]} y={[-0.3, 2.25]} aspect={0.895} axes={false} label={`ריבוע ששטחו ${fmt(a)} וצלעו ${fmt(s)}`}>
          <Poly pts={box(s)} close stroke={C.a} fill={C.a} fillOpacity={0.2} width={3} />
          <Poly pts={box(1)} close stroke={C.muted} dash="6 5" />
          <Label at={p(s / 2, 0)} text={fmt(s)} anchor="middle" dx={0} dy={20} fill={C.a} />
        </Plot></>}>
      <Controls>
        <Slider label="השטח" value={a} min={0.01} max={4} step={0.01} show={fmt(a)} onChange={go} />
        <Row label="קפצו אל">{AREAS.map((v) => <Btn key={v} on={v === a} onClick={() => go(v)}>{`$${v}$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `שטח $${fmt(a)}$` }, { text: `צלע $${fmt(s)}$`, tone: C.a, strong: true }]} />
      <Reply {...sideReply(guess, seen.includes(0.25))} />
      <Found caption={wording.caption} head={wording.headers} rows={AREAS.map((v) => ({ key: String(v), cells: [`$${v}$`, `$${fmt(Math.sqrt(v))}$`], seen: seen.includes(v), now: v === a }))} />
    </Sim>
  );
}
