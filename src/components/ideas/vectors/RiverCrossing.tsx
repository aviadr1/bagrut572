import { useState } from 'react';
import { Arrow, C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, lerp, p, rad } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from './moment';
import { AIMS, CURRENT, crossing, riverReply, type RiverGuess } from './01-geometric-vectors.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/RiverCrossing.json';

const wording = bindMoment(wordingData, 'vectors/RiverCrossing', ['straight', 'against', 'with'], 3);

const aimText = (a: number) => (a === 0 ? 'ישר' : `$${Math.abs(a)}^\\circ$ ${a > 0 ? 'נגד הזרם' : 'עם הזרם'}`);
const landText = (m: number) => (Math.abs(m) < 0.5 ? 'בדיוק ממול' : `$${fmt(Math.abs(m), 0)}$ מ׳ ${m > 0 ? 'במורד' : 'במעלה'}`);
/** The swim for the whole time, and then the current for the same time: head to tail they end where the swimmer lands. */
export default function RiverCrossing() {
  const [guess, setGuess] = useState<RiverGuess | ''>(''); const { v: aim, move, seen, has } = useStops(0, AIMS); const { time, land } = crossing(aim);
  const O = p(0, 0); const swum = p(-Math.tan(rad(aim)) * 100, 100); const end = p(land, 100);
  return (
    <Sim name="RiverCrossing" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-95, 130]} y={[-24, 124]} aspect={0.66} axes={false} grid={false} label={`שחיין שמכוון ${aim} מעלות נגד הזרם נוחת ${fmt(land, 0)} מטר במורד`}>
          <Poly pts={[p(-95, 0), p(130, 0), p(130, 100), p(-95, 100)]} close stroke="none" width={0} fill={C.c} fillOpacity={0.12} />
          <Seg a={p(-95, 0)} b={p(130, 0)} stroke={C.muted} /><Seg a={p(-95, 100)} b={p(130, 100)} stroke={C.muted} />
          <Seg a={O} b={p(0, 100)} stroke={C.muted} width={1.25} dash="4 5" />
          <Arrow a={O} b={swum} stroke={C.a} width={3} /><Arrow a={swum} b={end} stroke={C.c} width={4} /><Arrow a={O} b={end} stroke={C.b} width={4} />
          <Dot at={O} r={5} fill={C.fg} />
          <Label at={p(-88, 22)} text="שחייה" fill={C.a} size={16} dx={0} dy={0} /><Label at={lerp(swum, end, 0.5)} text="זרם" anchor="middle" dx={0} dy={-12} fill={C.c} size={16} /><Label at={p(126, 22)} text="בפועל" anchor="end" fill={C.b} size={16} dx={0} dy={0} />
        </Plot></>}>
      <Controls><Slider label={aim < 0 ? 'הטיה עם הזרם' : 'הטיה נגד הזרם'} value={aim} min={-30} max={40} step={5} show={`${Math.abs(aim)}^\\circ`} onChange={move} /></Controls>
      <Live items={[{ text: `זמן חצייה $${fmt(time, 1)}$ שניות`, strong: true }, { text: `נחיתה: ${landText(land)}`, tone: C.b }, { text: `הזרם הזיז $${fmt(CURRENT * time, 0)}$ מ׳`, tone: C.c }]} />
      <Reply {...riverReply(guess, has(30, -30))} />
      <Found caption={wording.caption} head={wording.headers} rows={AIMS.map((a) => ({ key: String(a), seen: seen.includes(a), now: a === aim, cells: [aimText(a), `$${fmt(crossing(a).time, 1)}$`, landText(crossing(a).land)] }))} />
    </Sim>
  );
}
