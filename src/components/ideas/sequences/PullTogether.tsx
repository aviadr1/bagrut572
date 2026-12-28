import { useState } from 'react';
import { C, Dot, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { eq, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { pull, PULL_STEPS, pullReply, STARTS, type PullGuess } from './04-recursion-and-subsequences.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/sequences/PullTogether.json';

const wording = bindMoment(wordingData, 'sequences/PullTogether', ['apart', 'zero', 'same'], 3);

/** Moment 1: halve and add one, from different starts. */
export default function PullTogether() {
  const [guess, setGuess] = useState<PullGuess | ''>(''); const [s, setS] = useState(10); const [went, setWent] = useState<Record<number, number>>({ 10: 0 });
  const n = went[s] ?? 0; const go = (k: number) => setWent((w) => ({ ...w, [s]: k })); const end = (v: number) => went[v] === PULL_STEPS; const [done, setDone] = useState(false);
  const finish = (k: number) => { go(k); if (k === PULL_STEPS && [10, -6].every((v) => v === s || end(v)) && (s === 10 || s === -6)) setDone(true); };
  return (
    <Sim name="PullTogether" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.6, 11.6]} y={[-7.5, 11.5]} aspect={0.85} xName="n" yName="" label={`${n} צעדים מ־${s}`}>
          {STARTS.filter((v) => went[v] !== undefined).map((v) => { const pts = Array.from({ length: went[v]! + 1 }, (_, i) => p(i, pull(v, i))); const on = v === s; return <g key={v} opacity={on ? 1 : 0.45}><Poly pts={pts} stroke={on ? C.b : C.a} width={2} />{pts.map((q) => <Dot key={q.x} at={q} r={4} fill={on ? C.b : C.a} />)}</g>; })}
          <Dot at={p(n, pull(s, n))} r={6.5} fill={C.b} /><Label at={p(n, pull(s, n))} text={fmt(pull(s, n), 3)} anchor="middle" dx={0} dy={s < 2 ? 25 : -13} fill={C.b} size={17} />
        </Plot></>}>
      <Controls>
        <Row label="מתחילים מ־">{STARTS.map((v) => <Btn key={v} on={v === s} onClick={() => { setS(v); setWent((w) => ({ ...w, [v]: w[v] ?? 0 })); }}>{`$${v}$`}</Btn>)}</Row>
        <Row><Btn primary onClick={() => finish(n < PULL_STEPS ? n + 1 : 0)}>{n < PULL_STEPS ? 'עוד צעד' : 'מההתחלה'}</Btn><Btn onClick={() => finish(PULL_STEPS)}>עשרה צעדים</Btn></Row>
      </Controls>
      <Live items={[{ text: n ? `$\\frac{${fmt(pull(s, n - 1), 3)}}2+1${eq(pull(s, n), 3)}$` : `מתחילים מ־$${s}$`, tone: C.b, strong: true }]} />
      <Reply {...pullReply(guess, done)} />
      <Found caption={wording.caption} head={wording.headers} rows={STARTS.map((v) => ({ key: String(v), seen: end(v), now: v === s, cells: [`$${v}$`, `$${fmt(pull(v, 1), 3)}$`, `$${fmt(pull(v, PULL_STEPS), 3)}$`] }))} />
    </Sim>
  );
}
