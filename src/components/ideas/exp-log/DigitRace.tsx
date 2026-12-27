import { useState } from 'react';
import { C, Dot, Fn, Label, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { digitsExp, digitsPow, raceReply, type RaceGuess } from './03-investigation.story';

const ROWS = [2, 100, 400, 650, 1000];
/** x^100 against e^x, by the number of digits. */
export default function DigitRace() {
  const [guess, setGuess] = useState<RaceGuess | ''>(''); const [x, setX] = useState(2); const [seen, see] = useSeen<number>([2]); const go = (v: number) => { setX(v); see(v); };
  const a = digitsExp(x); const b = digitsPow(x);
  return (
    <Sim name="DigitRace" title="חזקה מול מעריכית" ask="הגובה הוא מספר הספרות, בקירוב. הגדילו את $x$."
      stage={<>
        <Guess ask="ב־$x=2$ המספר $x^{100}$ גדול בהרבה מ־$e^x$. מה יקרה בהמשך?" options={[['power', '$x^{100}$ תמיד מוביל'], ['early', '$e^x$ עוברת ליד $100$'], ['exp', '$e^x$ עוברת ליד $650$']]} value={guess} onChange={setGuess} />
        <Plot x={[-170, 1190]} y={[-35, 480]} aspect={0.75} yName="" label={`ב־x=${x}: למעריכית ${fmt(a, 0)} ספרות ולחזקה ${fmt(b, 0)}`}>
          <Fn f={(t) => (t >= 1 ? digitsPow(t) : NaN)} from={1} to={x} stroke={C.b} />
          <Fn f={digitsExp} from={0} to={x} stroke={C.a} />
          <Dot at={p(x, b)} r={5.5} fill={C.b} /><Dot at={p(x, a)} r={5.5} fill={C.a} />
          <Label at={p(x, b)} text="x^{100}" dx={9} dy={b >= a ? -8 : 20} fill={C.b} />
          <Label at={p(x, a)} text="e^x" dx={9} dy={b >= a ? 18 : -8} fill={C.a} />
        </Plot></>}>
      <Controls>
        <Slider label="$x$" value={x} min={2} max={1000} onChange={go} />
        <Row label="קפצו אל">{ROWS.map((r) => <Btn key={r} on={r === x} onClick={() => go(r)}>{`$${r}$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: a > b ? 'מובילה המעריכית $e^x$' : 'מובילה החזקה $x^{100}$', tone: a > b ? C.a : C.b, strong: true }]} />
      <Reply {...raceReply(guess, seen.includes(1000))} />
      <Found caption="מספר הספרות בקירוב" head={['$x$', '$x^{100}$', '$e^x$']} rows={ROWS.map((r) => ({ key: String(r), cells: [`$${r}$`, `$${fmt(digitsPow(r), 0)}$`, `$${fmt(digitsExp(r), 0)}$`], seen: seen.includes(r), now: r === x }))} />
    </Sim>
  );
}
