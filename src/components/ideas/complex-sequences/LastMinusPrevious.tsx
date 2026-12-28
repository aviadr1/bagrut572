import { useState } from 'react';
import { C, Dot, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { list, listReply, LONG, type ListGuess } from './04-exam-strategy.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/LastMinusPrevious.json';

const wording = bindMoment(wordingData, 'complex-sequences/LastMinusPrevious', ['grow', 'zero', 'loop'], 0);

/** Moment 1: a list of plain numbers that comes back after six. */
export default function LastMinusPrevious() {
  const [guess, setGuess] = useState<ListGuess | ''>(''); const [a, setA] = useState(3); const [b, setB] = useState(8); const [n, setN] = useState(3); const [done, setDone] = useState(false); const t = list(a, b, n);
  const go = (v: number) => { setN(v); if (v >= LONG) setDone(true); }; const row = (l: number[]) => (l.length ? `$${l.map((v) => fmt(v)).join(',\\ ')}$` : '');
  return (
    <Sim name="LastMinusPrevious" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1, 13]} y={[-21, 22]} aspect={0.75} xName="n" yName="" label={`הרשימה עד עכשיו: ${t.join(', ')}`}>
          <Poly pts={t.map((v, i) => p(i + 1, v))} stroke={C.a} width={1.5} opacity={0.6} />
          {t.map((v, i) => <Dot key={i} at={p(i + 1, v)} r={5.5} fill={i % 6 < 2 ? C.b : C.a} />)}
          <Label at={p(n, t[n - 1]!)} text={fmt(t[n - 1]!).replace('-', '−')} anchor="middle" dx={0} dy={t[n - 1]! < 0 ? 24 : -13} fill={C.fg} size={17} />
        </Plot></>}>
      <Controls>
        <Row><Btn primary onClick={() => go(n < LONG ? n + 1 : 2)}>{n < LONG ? 'עוד מספר' : 'מההתחלה'}</Btn><Btn onClick={() => go(LONG)}>עד $12$ מספרים</Btn></Row>
        <Slider label="המספר הראשון" value={a} min={-9} max={9} onChange={setA} /><Slider label="המספר השני" value={b} min={-9} max={9} onChange={setB} />
      </Controls>
      <Live items={[{ text: row(t.slice(0, 6)), strong: true }]} /><Live items={[{ text: n > 6 ? row(t.slice(6)) : 'השורה השנייה עוד ריקה.', tone: C.a, strong: n > 6 }]} />
      <Reply {...listReply(guess, done)} />
    </Sim>
  );
}
