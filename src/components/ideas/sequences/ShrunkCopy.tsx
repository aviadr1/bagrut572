import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { usePlay } from '../../../lib/plot/hooks';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { bounce, copyReply, LIMIT, Q, time, type CopyGuess } from './03-infinite-sum.story';

/** The whole row of bounces, scaled by k and moved right by `at`. */
function Strip({ y, k = 1, at = 0, drop }: { y: number; k?: number; at?: number; drop?: boolean }) {
  const box = (a: number, b: number) => [p(a, y), p(b, y), p(b, y + 0.8), p(a, y + 0.8)];
  return <>{Array.from({ length: 28 }, (_, i) => { const a = at + k * time(i); const out = drop && i === 0; const col = i % 2 ? C.d : C.a; return <Poly key={i} close pts={box(a, a + k * bounce(i + 1))} fill={out ? C.muted : col} fillOpacity={out ? 0.12 : 0.6} stroke={out ? C.muted : col} width={1} dash={out ? '4 4' : undefined} />; })}</>;
}
/** Moment 2: what is left after the first term is the whole row again, smaller. */
export default function ShrunkCopy() {
  const [guess, setGuess] = useState<CopyGuess | ''>(''); const [t, setT] = useState(0); const [done, setDone] = useState(false);
  const go = (v: number) => { setT(v); if (v >= 100) setDone(true); }; const { play, stop } = usePlay(go); const k = 1 - (1 - Q) * (t / 100); const at = t / 100;
  return (
    <Sim name="ShrunkCopy" title="השורה בלי הקפיצה הראשונה" ask="למעלה כל הקפיצות בשורה, והראשונה נמחקה. למטה עותק של השורה המלאה."
      stage={<>
        <Guess ask="כל הקפיצות יחד נמשכות $5$ שניות. איזה חלק מהזמן נשאר בלי הראשונה?" value={guess} onChange={setGuess} options={[['all', 'הכול, כי נשארו אינסוף'], ['q', '$0.8$ מהזמן'], ['half', 'פחות מחצי']]} />
        <Plot x={[-0.25, 5.25]} y={[-0.75, 2.5]} aspect={0.55} axes={false} grid={false} label={`העותק מכווץ פי ${fmt(k)} ומוזז ${fmt(at)}`}>
          <Strip y={1.35} drop /><Strip y={0.2} k={k} at={at} />
          {[1, LIMIT].map((x) => <Seg key={x} a={p(x, 0)} b={p(x, 2.3)} stroke={C.fg} width={1.5} dash="5 5" />)}
          <Label at={p(1, 0)} text="1" anchor="middle" dx={0} dy={19} /><Label at={p(LIMIT, 0)} text="5" anchor="middle" dx={0} dy={19} />
        </Plot></>}>
      <Controls>
        <Slider label="לכווץ ולהזיז" value={Math.round(t)} min={0} max={100} show={`${Math.round(t)}\\%`} onChange={(v) => { stop(); go(v); }} />
        <Row><Btn primary onClick={() => play(0, 100, 1800)}>כווצו והזיזו</Btn></Row>
      </Controls>
      <Live items={[{ text: `בלי הראשונה נשארו $${fmt(LIMIT - 1)}$ שניות` }, { text: `אורך העותק $${fmt(k * LIMIT)}$`, tone: C.a, strong: true }]} />
      <Reply {...copyReply(guess, done)} />
    </Sim>
  );
}
