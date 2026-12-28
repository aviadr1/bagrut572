import { useState } from 'react';
import { C, Dot, Fn, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { usePlay } from '../../../lib/plot/hooks';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { blood, enters, peakReply, type PeakGuess } from './03-investigation.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/InAndOut.json';

const wording = bindMoment(wordingData, 'exp-log/InAndOut', ['start', 'equal', 'end'], 3);

const ROWS = [0, 0.5, 1, 2, 3];
/** te^{-t} as a balance: the amount rises while more comes in than goes out. */
export default function InAndOut() {
  const [guess, setGuess] = useState<PeakGuess | ''>(''); const [t, setT] = useState(0); const [seen, see] = useSeen<number>([0]);
  const go = (v: number) => { const s = snap(v, 0.1); setT(s); see(s); }; const { play } = usePlay(go); const y = blood(t); const inn = enters(t); const gap = inn - y;
  return (
    <Sim name="InAndOut" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.62, 6]} y={[-0.12, 1.08]} aspect={0.75} xName="t" yName="" label={`הכמות בדם עד זמן ${fmt(t)}: ${fmt(y)}. קצב הכניסה ${fmt(inn)}`}>
          <Fn f={enters} from={0} to={Math.max(t, 0.02)} stroke={C.c} dash="7 6" width={2.25} />
          <Fn f={blood} from={0} to={Math.max(t, 0.02)} stroke={C.a} />
          <Seg a={p(t, y)} b={p(t, inn)} stroke={gap >= 0 ? C.c : C.b} width={4} />
          <Dot at={p(t, y)} r={6} fill={C.a} />
          <Dot at={p(t, inn)} r={4.5} fill={C.c} />
          <Label key={`in${t}`} at={p(t, inn)} text="כניסה" anchor="start" dx={10} dy={gap >= 0 ? -6 : 20} fill={C.c} size={15} />
          {t > 0 && <Label key={`y${t}`} at={p(t, y)} text="כמות" anchor="start" dx={10} dy={gap >= 0 ? 20 : -10} fill={C.a} size={15} />}
        </Plot></>}>
      <Controls>
        <Slider label="הזמן $t$" value={t} min={0} max={4} step={0.1} show={fmt(t)} onChange={go} />
        <Row><Btn primary onClick={() => play(0, 4, 5000)}>הריצו את הזמן</Btn></Row>
      </Controls>
      <Live items={[{ text: `נכנס בקצב $${fmt(inn)}$`, tone: C.c }, { text: `יוצא בקצב $${fmt(y)}$`, tone: C.a }, { text: Math.abs(gap) < 1e-9 ? 'הקצבים שווים' : gap > 0 ? 'נכנס יותר, הכמות עולה' : 'יוצא יותר, הכמות יורדת', strong: true }]} />
      <Reply {...peakReply(guess, seen.some((s) => s >= 3))} />
      <Found caption={wording.caption} head={wording.headers} rows={ROWS.map((r) => ({ key: String(r), cells: [`$${r}$`, `$${fmt(enters(r))}$`, `$${fmt(blood(r))}$`], seen: seen.includes(r), now: r === t }))} />
    </Sim>
  );
}
