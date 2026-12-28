import { useState } from 'react';
import { Arrow, C, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, rad } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from './moment';
import { BEAM, lampReply, light, spot, TILTS, type LampGuess } from './02-dot-product.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/LampSheet.json';

const wording = bindMoment(wordingData, 'vectors/LampSheet', ['a60', 'a45', 'a30'], 3);

/** A beam of fixed width on a sheet that tilts: the spot grows, the light on each cm falls. */
export default function LampSheet() {
  const [guess, setGuess] = useState<LampGuess | ''>(''); const { v: deg, move, seen, has } = useStops(90, TILTS); const t = rad(90 - deg); const on = (s: number) => p(s * Math.cos(t), s * Math.sin(t)); const L = spot(deg);
  return (
    <Sim name="LampSheet" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-17, 17]} y={[-16, 18]} aspect={0.95} axes={false} grid={false} label={`דף בזווית ${deg} מעלות לקרן, כתם באורך ${fmt(L, 1)} סנטימטר`}>
          {[-5, -2.5, 0, 2.5, 5].map((x) => <Arrow key={x} a={p(x, 17.5)} b={p(x, x * Math.tan(t) + 0.3)} stroke={C.a} width={2} />)}
          <Seg a={on(-16)} b={on(16)} stroke={C.muted} width={3} /><Seg a={on(-L / 2)} b={on(L / 2)} stroke={C.b} width={8} />
          <Label at={on(0)} text={fmt(L, 1)} anchor="middle" dx={10} dy={30} fill={C.b} size={19} />
        </Plot></>}>
      <Controls><Slider label="הזווית בין הקרן לדף" value={deg} min={20} max={90} step={5} show={`${deg}^\\circ`} onChange={move} /></Controls>
      <Live items={[{ text: `רוחב האלומה $${BEAM}$ ס״מ`, tone: C.a }, { text: `אורך הכתם $${fmt(L, 1)}$ ס״מ`, tone: C.b, strong: true }, { text: `אור לכל ס״מ $${fmt(light(deg), 0)}\\%$` }]} />
      <Reply {...lampReply(guess, has(30))} />
      <Found caption={wording.caption} head={wording.headers} rows={TILTS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === deg, cells: [`$${s}^\\circ$`, `$${fmt(spot(s), 1)}$`, `$${fmt(light(s), 0)}\\%$`] }))} />
    </Sim>
  );
}
