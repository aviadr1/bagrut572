import { useState } from 'react';
import { C, Dot, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { usePlay } from '../../../lib/plot/hooks';
import { Btn, Check, Controls, Row, Sim } from '../../../lib/plot/ui';
import { p, toP } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join } from '../sequences/talk';
import { looksText, SPEEDS, SPOKES, turned, wheelReply, type WheelGuess } from './03-roots-as-sequence.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/FilmWheel.json';

const wording = bindMoment(wordingData, 'complex-sequences/FilmWheel', ['fast', 'still', 'back'], 3);

const O = p(0, 0); const BASE = 90;
/** Moment 1: a wheel seen only in still pictures. The film runs slowly, one picture at a time. */
export default function FilmWheel() {
  const [guess, setGuess] = useState<WheelGuess | ''>(''); const [v, setV] = useState(1); const [f, setF] = useState(1); const [mark, setMark] = useState(false); const [seen, setSeen] = useState<number[]>([1]);
  const { play, stop } = usePlay((t) => setF(Math.max(1, Math.floor(t)))); const now = BASE - f * turned(v); const was = now + turned(v);
  const spokes = (deg: number) => Array.from({ length: SPOKES }, (_, k) => toP({ r: 1, deg: deg + (k * 360) / SPOKES }));
  return (
    <Sim name="FilmWheel" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.2, 1.2]} aspect={0.85} axes={false} grid={false} label={`גלגל עם 8 חישורים, תמונה ${f}`}>
          <Ring at={O} r={1} stroke={C.fg} width={4} />
          {spokes(was).map((q, i) => <Seg key={i} a={O} b={q} stroke={C.muted} width={2} dash="5 5" opacity={0.8} />)}
          {spokes(now).map((q, i) => <Seg key={i} a={O} b={q} stroke={C.a} width={4} />)}
          <Dot at={O} r={8} fill={C.fg} />{mark && <Dot at={toP({ r: 0.8, deg: now })} r={8} fill={C.b} />}
        </Plot></>}>
      <Controls>
        <Row label="סיבובים בשנייה">{SPEEDS.map((s) => <Btn key={s} on={s === v} onClick={() => { stop(); setV(s); setF(1); setSeen((l) => join(l, [s])); }}>{`$${s}$`}</Btn>)}</Row>
        <Row><Btn primary onClick={() => play(1, 25, 5000)}>הפעילו בהילוך איטי</Btn><Btn onClick={() => { stop(); setF(f + 1); }}>עוד תמונה</Btn></Row>
        <Check label="סמנו חישור אחד" on={mark} set={setMark} />
      </Controls>
      <Live items={[{ text: `בין תמונות: $${turned(v)}^\\circ$`, tone: C.a }, { text: `לעין: ${looksText(v)}`, strong: true }]} />
      <Reply {...wheelReply(guess, seen.includes(2.9))} />
      <Found caption={wording.caption} head={wording.headers} rows={SPEEDS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === v, cells: [`$${s}$`, `$${turned(s)}^\\circ$`, looksText(s)] }))} />
    </Sim>
  );
}
