import { useState } from 'react';
import { C, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, eq, fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { Bars } from './bars';
import { PlayTones } from './play-tones';
import { isOctave, LOW, stepReply, type StepGuess } from './01-basics.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/sequences/TwelveKeys.json';

const wording = bindMoment(wordingData, 'sequences/TwelveKeys', ['less', 'even', 'more'], 0);

/** Moment 2: twelve equal multiplications that make a doubling. */
export default function TwelveKeys() {
  const [guess, setGuess] = useState<StepGuess | ''>(''); const [q, setQ] = useState(1.083); const [found, setFound] = useState(false);
  const set = (v: number) => { const t = snap(clamp(v, 1.03, 1.09), 0.0005); setQ(t); if (isOctave(t)) setFound(true); };
  const keys = Array.from({ length: 13 }, (_, i) => LOW * q ** i); const ok = isOctave(q); const col = ok ? C.b : C.c;
  return (
    <Sim name="TwelveKeys" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.8, 13.6]} y={[-60, 1440]} aspect={0.8} axes={false} grid={false} label={`תדירויות של 13 קלידים כשכל אחד גדול מקודמו פי ${fmt(q, 4)}`}>
          <Bars half={0.36} bars={keys.map((v, i) => ({ v, fill: i === 12 ? col : C.a, top: i === 0 ? '440' : i === 12 ? fmt(v, 0) : undefined }))} />
          <Seg a={p(-0.8, 880)} b={p(13.6, 880)} stroke={C.fg} width={1.75} dash="6 5" /><Label at={p(0, 880)} text="880" anchor="start" dx={-4} dy={-8} />
        </Plot></>}>
      <Controls>
        <Slider label="המנה $q$" value={q} min={1.03} max={1.09} step={0.0005} show={fmt(q, 4)} onChange={set} />
        <Row label="כיוון עדין">{[-0.002, -0.0005, 0.0005, 0.002].map((d) => <Btn key={d} onClick={() => set(q + d)}>{`$${d > 0 ? '+' : '-'}${Math.abs(d)}$`}</Btn>)}</Row>
        <Row><PlayTones hz={[keys[0]!, keys[12]!]}>השמיעו את הראשון והאחרון</PlayTones></Row>
      </Controls>
      <Live items={[{ text: `כל צעד: $+${fmt((q - 1) * 100)}\\%$` }, { text: `$q^{12}${eq(q ** 12)}$`, tone: col, strong: true }]} />
      <Reply {...stepReply(guess, found)} />
    </Sim>
  );
}
