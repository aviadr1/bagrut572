import { useState } from 'react';
import { Arrow, C, Dot, Plot, Ring } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { usePlay } from '../../../lib/plot/hooks';
import { abs, add, cTex, p, scale } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { chain, root, sumReply, total, type SumGuess } from './05-roots.story';
import { join } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/RingSum.json';

const wording = bindMoment(wordingData, 'complex/RingSum', ['zero', 'n', 'parity'], 0);

/** The n roots slide from the centre into a chain, head to tail. */
export default function RingSum() {
  const [guess, setGuess] = useState<SumGuess | ''>(''); const [n, setN] = useState(5); const [t, setT] = useState(0); const [cut, setCut] = useState(false); const [seen, setSeen] = useState<number[]>([]);
  const at = (v: number, m = n, c = cut) => { setT(v); if (v >= 1 && !c) setSeen((s) => join(s, [m])); }; const { play, stop } = usePlay(at);
  const list = chain(n, cut ? 0 : -1); const sum = total(n, cut ? 0 : -1); const reached = seen.some((k) => k % 2 === 1) && seen.some((k) => k % 2 === 0);
  return (
    <Sim name="RingSum" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-2.15, 2.35]} y={[-1.35, 3.15]} aspect={1} grid={false} xName="Re" yName="Im" label={`${list.length} חצים, הסכום ${cTex(sum)}`}>
          <Ring at={p(0, 0)} r={1} opacity={1 - t * 0.7} dash="4 5" />
          {list.map(({ v, from, k }) => { const a = scale(from, t); return <Arrow key={k} a={a} b={add(a, v)} stroke={k % 2 ? C.a : C.c} width={3} />; })}
          {cut && <Arrow a={p(0, 0)} b={root(n, 0)} stroke={C.muted} width={2} dash="4 4" />}
          {t === 1 && abs(sum) > 1e-9 && <Arrow a={p(0, 0)} b={sum} stroke={C.b} width={5} />}
          <Dot at={p(0, 0)} r={6} fill={C.b} />
        </Plot></>}>
      <Controls>
        <Row><Btn primary onClick={() => (t < 1 ? play(t, 1, 1500) : at(0))}>{t < 1 ? 'חברו את החצים' : 'חזרה למרכז'}</Btn><Btn on={cut} onClick={() => { setCut(!cut); }}>הסירו את החץ $1$</Btn></Row>
        <Slider label="מספר החצים" value={n} min={3} max={9} onChange={(v) => { stop(); setN(v); if (t >= 1) at(1, v); else setT(0); }} />
      </Controls>
      <Live items={[{ text: `חצים: $${list.length}$`, tone: C.a }, { text: t < 1 ? 'הסכום: עוד לא חיברנו' : `הסכום: $${cTex(sum)}$`, tone: C.b, strong: true }]} />
      <Reply {...sumReply(guess, reached)} />
    </Sim>
  );
}
