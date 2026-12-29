import { useState } from 'react';
import { C, Dot, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join } from '../sequences/talk';
import { ANGLES, back, ratioTex, swing, swingReply, type SwingGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/SwingRatio.json';

const wording = bindMoment(wordingData, 'complex-sequences/SwingRatio', ['plus', 'minus', 'none'], 2);

/** Real ratios stay on one side or jump; a small rotation swings. */
export default function SwingRatio() {
  const [guess, setGuess] = useState<SwingGuess | ''>(''); const [deg, setDeg] = useState(0); const [seen, setSeen] = useState<number[]>([0]);
  const pts = Array.from({ length: 25 }, (_, n) => p(n, swing(deg, n)));
  return (
    <Sim name="SwingRatio" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-3, 26]} y={[-12.5, 13.5]} aspect={0.75} xName="n" yName="" label={`מקום הנדנדה ב 25 תמונות, סיבוב ${deg} מעלות בכל צעד`}>
          <Poly pts={pts} stroke={C.a} width={1.5} opacity={0.55} />{pts.map((q) => <Dot key={q.x} at={q} r={4.5} fill={C.a} />)}
          <Label at={p(26, 13.5)} text="צד אחד" anchor="end" dx={-6} dy={18} fill={C.muted} size={15} /><Label at={p(26, -12.5)} text="הצד השני" anchor="end" dx={-6} dy={-8} fill={C.muted} size={15} />
        </Plot></>}>
      <Controls><Row label="סיבוב בכל צעד">{ANGLES.map((a) => <Btn key={a} on={a === deg} onClick={() => { setDeg(a); setSeen((s) => join(s, [a])); }}>{`$${a}^\\circ$`}</Btn>)}</Row></Controls>
      <Live items={[{ text: `המנה: $q=${ratioTex(deg)}$`, tone: C.a, strong: true }]} />
      <Reply {...swingReply(guess, [0, 30, 180].every((a) => seen.includes(a)))} />
      <Found caption={wording.caption} head={wording.headers} rows={ANGLES.map((a) => ({ key: String(a), seen: seen.includes(a), now: a === deg, cells: [`$${a}^\\circ$`, back(a) ? `$${back(a)}$ צעדים` : 'לא עוזבת אותו'] }))} />
    </Sim>
  );
}
