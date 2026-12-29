import { useState } from 'react';
import { C, Handle, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { Bars } from './bars';
import { PlayTones } from './play-tones';
import { earReply, HIGH, isMiddle, LOW, type EarGuess } from './01-basics.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/sequences/EarMiddle.json';

const wording = bindMoment(wordingData, 'sequences/EarMiddle', ['low', 'mid', 'high'], 0);

/** Moment 1: the middle of the ear is where both multiplications are equal. */
export default function EarMiddle() {
  const [guess, setGuess] = useState<EarGuess | ''>(''); const [f, setF] = useState(520); const [found, setFound] = useState(false);
  const move = (v: number) => { const t = Math.round(clamp(v, 480, 840)); setF(t); if (isMiddle(t)) setFound(true); };
  const up = f / LOW; const on = HIGH / f; const ok = isMiddle(f);
  return (
    <Sim name="EarMiddle" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.6, 2.6]} y={[-150, 990]} aspect={0.8} axes={false} grid={false} label={`שלושה צלילים: 440, ${f} ו 880 הרץ`}>
          <Bars bars={[{ v: LOW, top: '440' }, { v: f, top: String(f), fill: C.b }, { v: HIGH, top: '880' }]} gaps={[`×${fmt(up, 3)}`, `×${fmt(on, 3)}`]} gapFill={ok ? C.b : C.fg} />
          <Handle at={p(1, f - 42)} name="הצליל האמצעי" color={C.b} valueText={`${f} הרץ`} onMove={(q) => move(q.y + 42)} onArrow={(dx, dy) => move(f + (dx + dy) * 5)} />
        </Plot></>}>
      <Controls>
        <Slider label="הצליל האמצעי" value={f} min={480} max={840} onChange={move} />
        <Row label="כיוון עדין">{[-5, -1, 1, 5].map((d) => <Btn key={d} onClick={() => move(f + d)}>{`$${d > 0 ? '+' : '-'}${Math.abs(d)}$`}</Btn>)}</Row>
        <Row><PlayTones hz={[LOW, f, HIGH]}>השמיעו את השלושה</PlayTones></Row>
      </Controls>
      <Live items={[{ text: `הפרשים: $${f - LOW}$ ואז $${HIGH - f}$` }, { text: `יחסים: $${fmt(up, 3)}$ ואז $${fmt(on, 3)}$`, tone: C.b, strong: true }]} />
      <Reply {...earReply(guess, found)} />
    </Sim>
  );
}
