import { useState } from 'react';
import { C, Dot, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { usePlay } from '../../../lib/plot/hooks';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { EARTH, germReply, HOURS, log10g, PERSON, weight, type GermGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/growth/GermWeight.json';

const wording = bindMoment(wordingData, 'growth/GermWeight', ['kilo', 'ton', 'earth'], 2);

const MARKS = [['גרגר חול', 1e-3], ['אדם', PERSON], ['כדור הארץ', EARTH]] as const;
/** The weight of the offspring, on a scale where every tenfold step has the same height. */
export default function GermWeight() {
  const [guess, setGuess] = useState<GermGuess | ''>(''); const [h, setH] = useState(0); const [seen, see] = useSeen<number>([]);
  const go = (v: number) => { const s = Math.round(v); setH(s); see(s); }; const { play } = usePlay(go); const y = log10g(h);
  return (
    <Sim name="GermWeight" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-2, 52]} y={[-15.5, 34]} aspect={0.78} axes={false} grid={false} label={`אחרי ${h} שעות: ${weight(h).replace(/\$/g, '')}`}>
          {Array.from({ length: 16 }, (_, i) => -12 + 3 * i).map((v) => <Seg key={v} a={p(0, v)} b={p(50, v)} stroke={C.grid} width={1} />)}
          {MARKS.map(([t, g]) => <Seg key={t} a={p(0, Math.log10(g))} b={p(50, Math.log10(g))} stroke={C.c} width={1.5} dash="6 5" />)}
          {MARKS.map(([t, g]) => <Label key={`l${t}`} at={p(g < 1 ? 50 : 0, Math.log10(g))} text={t} anchor={g < 1 ? 'end' : 'start'} dx={g < 1 ? -2 : 4} dy={-6} fill={C.c} size={15} />)}
          <Seg a={p(0, log10g(0))} b={p(h, y)} stroke={C.a} width={3.5} /><Dot at={p(h, y)} r={7} fill={C.b} />
          {[0, 12, 24, 36, 48].map((v) => <Label key={v} at={p(v, -12)} text={String(v)} anchor="middle" dx={0} dy={22} fill={C.muted} size={15} />)}
        </Plot></>}>
      <Controls>
        <Slider label="שעות" value={h} min={0} max={48} onChange={go} />
        <Row><Btn primary onClick={() => play(0, 48, 5000)}>הריצו יומיים</Btn></Row>
      </Controls>
      <Live items={[{ text: `$${3 * h}$ הכפלות` }, { text: weight(h), tone: C.b, strong: true }]} />
      <Reply {...germReply(guess, seen.includes(48))} />
      <Found caption={wording.caption} head={wording.headers} rows={HOURS.map((v) => ({ key: String(v), cells: [`$${v}$`, weight(v)], seen: seen.includes(v), now: v === h }))} />
    </Sim>
  );
}
