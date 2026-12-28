import { useState } from 'react';
import { C, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { card, COUNTS, leftSide, pile, pushReply, SIDE, TALL, TRUE, type PushGuess } from './02-areas-and-volumes.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/space/CardPile.json';

const wording = bindMoment(wordingData, 'space/CardPile', ['up', 'same', 'down'], 3);

/** A pyramid of cards seen from the side. Pushing it moves cards, it does not add any. */
export default function CardPile() {
  const [guess, setGuess] = useState<PushGuess | ''>(''); const [push, setPush] = useState(0); const [n, setN] = useState<number>(12); const [seen, setSeen] = useState<number[]>([12]); const [done, setDone] = useState(false); const t = TALL / n;
  return (
    <Sim name="CardPile" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-2.8, 7]} y={[-0.6, 6.7]} aspect={0.745} axes={false} grid={false} label={`ערמה של ${n} קלפים, הקודקוד זז ב־${fmt(push)}`}>
          <Poly pts={[p(-SIDE / 2, 0), p(SIDE / 2, 0), p(0, TALL)]} close stroke={C.muted} width={1.5} dash="5 5" />
          {Array.from({ length: n }, (_, i) => { const x = (push * (i + 0.5)) / n; const w = card(n, i) / 2; return <Poly key={i} pts={[p(x - w, i * t), p(x + w, i * t), p(x + w, (i + 1) * t), p(x - w, (i + 1) * t)]} close stroke={C.a} width={n > 20 ? 0.75 : 1.5} fill={C.a} fillOpacity={0.35} />; })}
          <Seg a={p(-SIDE / 2, 0)} b={p(push, TALL)} stroke={C.b} width={3} />
        </Plot></>}>
      <Controls><Slider label="כמה דחפנו את הקודקוד" value={push} min={0} max={6} step={0.5} show={fmt(push)} onChange={(v) => { setPush(v); if (v >= 5) setDone(true); }} />
        <Row label="קלפים">{COUNTS.map((c) => <Btn key={c} on={c === n} onClick={() => { setN(c); setSeen((s) => (s.includes(c) ? s : [...s, c])); }}>{`$${c}$`}</Btn>)}</Row></Controls>
      <Live items={[{ text: `הצלע השמאלית $${fmt(leftSide(push), 1)}$`, tone: C.b }, { text: `גובה $${TALL}$` }, { text: `נפח הקלפים $${fmt(pile(n), 3)}$`, tone: C.a, strong: true }]} />
      <Reply {...pushReply(guess, done)} />
      <Found caption={wording.caption} head={wording.headers.map(h => h.replace('{{value}}', () => String(TRUE)))} rows={COUNTS.map((c) => ({ key: String(c), seen: seen.includes(c), now: c === n, cells: [`$${c}$`, `$${fmt(pile(c), 3)}$`, `$${fmt(TRUE - pile(c), 3)}$`] }))} />
    </Sim>
  );
}
