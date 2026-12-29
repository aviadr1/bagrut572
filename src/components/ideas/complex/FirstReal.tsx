import { useState } from 'react';
import { Arc, Arrow, C, Dot, Label, Plot, Poly, Ring } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { fmt, p, rad, toP } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { firstReply, onAxis, RADII, STEP, type FirstGuess } from './04-de-moivre.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/FirstReal.json';

const wording = bindMoment(wordingData, 'complex/FirstReal', ['five', 'ten', 'depends'], 3);

/** Powers of r cis 36: which is the first one on the real axis, and does r matter? */
export default function FirstReal() {
  const [guess, setGuess] = useState<FirstGuess | ''>(''); const [r, setR] = useState<number>(1.1); const [n, setN] = useState(1); const [best, setBest] = useState<Record<string, number>>({});
  const pts = Array.from({ length: n }, (_, k) => toP({ r: r ** (k + 1), deg: STEP * (k + 1) })); const at = pts[n - 1]!; const axis = onAxis(n); const deg = STEP * n;
  const go = (k: number, q = r) => { setN(k); setR(q); setBest((b) => ({ ...b, [q]: Math.max(b[q] ?? 0, k) })); };
  const done = RADII.filter((q) => (best[q] ?? 0) >= 5).length > 1;
  return (
    <Sim name="FirstReal" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-2.95, 2.95]} aspect={0.9} xName="Re" yName="Im" label={`החזקה ה ${n} של z, בזווית ${deg} מעלות`}>
          <Ring at={p(0, 0)} r={1} dash="4 5" /><Poly pts={pts} stroke={C.muted} width={1.5} dash="4 4" />
          <Arc at={p(0, 0)} rpx={26} a={0} b={Math.min(deg, 360)} stroke={C.c} width={3} />
          {pts.map((q, k) => <Dot key={k} at={q} r={4.5} fill={C.a} />)}
          <Arrow a={p(0, 0)} b={at} stroke={axis ? C.b : C.a} width={3.5} /><Dot at={at} r={7} fill={axis ? C.b : C.a} />
          <Label at={at} text={n === 1 ? 'z' : `z^{${n}}`} fill={axis ? C.b : C.a} anchor="middle" dx={24 * Math.cos(rad(deg))} dy={6 - 22 * Math.sin(rad(deg)) - (axis ? 20 : 0)} size={19} />
        </Plot></>}>
      <Controls>
        <Row><Btn primary onClick={() => go(n < 10 ? n + 1 : 1)}>{n < 10 ? 'כפלו שוב' : 'מההתחלה'}</Btn></Row>
        <Row label="המרחק $r$">{RADII.map((q) => <Btn key={q} on={q === r} onClick={() => go(1, q)}>{`$${q}$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `הזווית $${n}\\cdot36^\\circ=${deg}^\\circ$`, tone: C.c, strong: true }, { text: `המרחק $${fmt(r ** n)}$`, tone: C.a }, ...(axis ? [{ text: axis === 'neg' ? 'ממשי ושלילי' : 'ממשי וחיובי', tone: C.b, strong: true }] : [])]} />
      <Reply {...firstReply(guess, done)} />
      <Found caption={wording.caption} head={wording.headers} rows={RADII.map((q) => ({ key: String(q), seen: (best[q] ?? 0) >= 5, now: q === r, cells: [`$${q}$`, '$z^5$', (best[q] ?? 0) >= 10 ? '$z^{10}$' : '?'] }))} />
    </Sim>
  );
}
