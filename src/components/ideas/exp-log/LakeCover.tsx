import { useState } from 'react';
import { C, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { corner, LAKE_DAYS, lakeReply, percent, type LakeGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/LakeCover.json';

const wording = bindMoment(wordingData, 'exp-log/LakeCover', ['d15', 'd25', 'd29'], 2);

const box = (w: number, h: number) => [p(0, 0), p(w, 0), p(w, h), p(0, h)];
/** A plant that doubles its area every day: almost nothing for weeks, then everything. */
export default function LakeCover() {
  const [guess, setGuess] = useState<LakeGuess | ''>(''); const [day, setDay] = useState(5); const [seen, see] = useSeen<number>([]);
  const go = (d: number) => { const v = clamp(d, 0, 30); setDay(v); see(v); }; const { w, h } = corner(day);
  return (
    <Sim name="LakeCover" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.4, 10.4]} y={[-0.4, 10.4]} aspect={0.72} axes={false} grid={false} label={`האגם ביום ${day}: מכוסים ${percent(day)} אחוזים`}>
          <Poly pts={box(10, 10)} close stroke={C.muted} width={2} fill={C.muted} fillOpacity={0.12} />
          <Poly pts={box(w, h)} close stroke={C.c} width={2} fill={C.c} fillOpacity={0.6} />
        </Plot></>}>
      <Controls>
        <Slider label="יום" value={day} min={0} max={30} onChange={go} />
        <Row><Btn primary onClick={() => go(day + 1)}>היום הבא</Btn><Btn onClick={() => go(day - 1)}>יום אחורה</Btn></Row>
      </Controls>
      <Live items={[{ text: `יום $${day}$` }, { text: `מכוסים $${percent(day)}\\%$`, tone: C.c, strong: true }]} />
      <Reply {...lakeReply(guess, seen.includes(30))} />
      <Found caption={wording.caption} head={wording.headers} rows={LAKE_DAYS.map((d) => ({ key: String(d), cells: [`$${d}$`, `$${percent(d)}\\%$`], seen: seen.includes(d), now: d === day }))} />
    </Sim>
  );
}
