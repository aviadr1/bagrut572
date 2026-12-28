import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { argDeg, fmt, mod, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { AXIS, ECC, MONTHS, orbitAngle, seasonReply, SUN_ROWS, sunDistance, type SeasonGuess } from './03-ellipse.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/SunDistance.json';

const wording = bindMoment(wordingData, 'analytic/SunDistance', ['near', 'far', 'same'], 2);

const B = AXIS * Math.sqrt(1 - ECC * ECC); const SUN = p(AXIS * ECC, 0); const at = (E: number) => p(AXIS * Math.cos(E), B * Math.sin(E));
/** Moment 1: Earth's orbit at its true shape, with the distance to the sun through the year. */
export default function SunDistance() {
  const [guess, setGuess] = useState<SeasonGuess>(''); const [m, setM] = useState(3); const [seen, setSeen] = useState<number[]>([3]); const E = at(orbitAngle(m)); const r = sunDistance(m);
  const move = (v: number) => { setM(v); setSeen((s) => (s.includes(v) ? s : [...s, v])); };
  return (
    <Sim name="SunDistance" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-190, 190]} y={[-178, 178]} aspect={0.937} axes={false} grid={false} label={`כדור הארץ בחודש ${MONTHS[m]}, במרחק ${fmt(r, 1)} מיליון קילומטר מהשמש`}>
          <Poly pts={Array.from({ length: 120 }, (_, i) => at((i * Math.PI) / 60))} close stroke={C.a} width={2.5} />
          {MONTHS.map((_, i) => <Dot key={i} at={at(orbitAngle(i))} r={3} fill={C.a} />)}
          <Seg a={SUN} b={E} stroke={C.b} width={2.5} /><Dot at={SUN} r={9} fill={C.b} />
          <Label at={SUN} text="השמש" anchor="middle" dx={0} dy={m > 6 ? -18 : 30} fill={C.b} />
          <Label at={p(105 * Math.cos(orbitAngle(m) + 0.36), 105 * Math.sin(orbitAngle(m) + 0.36))} text={MONTHS[m]!} anchor="middle" dx={0} dy={5} />
          <Handle at={E} name="כדור הארץ" color={C.a} valueText={`${MONTHS[m]}, ${fmt(r, 1)} מיליון קילומטר`} onMove={(q) => { const a = argDeg(q); if (a !== null) move(mod(Math.round(a / 30), 12)); }} onArrow={(dx, dy) => move(mod(m + dx + dy, 12))} />
        </Plot></>}>
      <Controls><Slider label="חודשים אחרי ינואר" value={m} min={0} max={11} step={1} onChange={move} /></Controls>
      <Live items={[{ text: MONTHS[m]! }, { text: `$${fmt(r, 1)}$ מיליון ק״מ מהשמש`, tone: C.b, strong: true }]} />
      <Reply {...seasonReply(guess, seen)} />
      <Found caption={wording.caption} head={wording.headers} rows={SUN_ROWS.map((k) => ({ key: String(k), seen: seen.includes(k), now: k === m, cells: [MONTHS[k]!, `$${fmt(sunDistance(k), 1)}$`] }))} />
    </Sim>
  );
}
