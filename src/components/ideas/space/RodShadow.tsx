import { useState } from 'react';
import { C, Dot, Label, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, rad, type V3 } from '../../../lib/plot/math';
import { arc3, Scene, useView } from '../../../lib/plot/Scene';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from '../vectors/moment';
import { between, ROD, rodReply, TURNS, type RodGuess } from './01-angles-in-solids.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/space/RodShadow.json';

const wording = bindMoment(wordingData, 'space/RodShadow', ['shadow', 'across', 'all'], 2);

const O: V3 = [0, 0, 0]; const TIP: V3 = [3.6 * Math.cos(rad(ROD)), 0, 3.6 * Math.sin(rad(ROD))]; const FOOT: V3 = [TIP[0], 0, 0];
/** A rod in the floor and a line that turns under it: the angle is smallest over the shadow. */
export default function RodShadow() {
  const [guess, setGuess] = useState<RodGuess | ''>(''); const { v: off, move, seen, has } = useStops(45, TURNS); const [view, setView] = useView(-30, 28); const dir: V3 = [Math.cos(rad(off)), -Math.sin(rad(off)), 0]; const g = between(off);
  const line = (k: number): V3 => [dir[0] * k, dir[1] * k, 0];
  return (
    <Sim name="RodShadow" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Scene half={3.7} view={view} setView={setView} centre={[0.7, -0.4, 0.6]} label={`ישר ברצפה ${off} מעלות מהצל, הזווית עם המוט ${fmt(g, 1)} מעלות`} aspect={0.76}>{(pr) => <>
          <Poly pts={([[-2, 2.2, 0], [3.4, 2.2, 0], [3.4, -3.2, 0], [-2, -3.2, 0]] as V3[]).map(pr)} close stroke={C.muted} width={1} fill={C.muted} fillOpacity={0.1} />
          <Seg a={pr(TIP)} b={pr(FOOT)} stroke={C.muted} width={2} dash="5 5" /><Seg a={pr(O)} b={pr(FOOT)} stroke={C.c} width={6} opacity={0.8} />
          <Seg a={pr(line(-1.7))} b={pr(line(3))} stroke={C.b} width={3.5} /><Poly pts={[pr(O), ...arc3(O, TIP, dir, 1.15).map(pr)]} close stroke={C.d} width={2.5} fill={C.d} fillOpacity={0.28} />
          <Seg a={pr(O)} b={pr(TIP)} stroke={C.a} width={7} /><Dot at={pr(O)} r={5} fill={C.fg} />
          <Label at={pr(TIP)} text="מוט" anchor="middle" dx={0} dy={-12} fill={C.a} size={16} /><Label at={pr(FOOT)} text="צל" dx={9} dy={6} fill={C.c} size={16} />
        </>}</Scene></>}>
      <Controls><Slider label="סטיית הישר מהצל" value={off} min={0} max={90} step={5} show={`${off}^\\circ`} onChange={move} /></Controls>
      <Live items={[{ text: `המוט עם הצל $${ROD}^\\circ$`, tone: C.c }, { text: `המוט עם הישר $${fmt(g, 1)}^\\circ$`, tone: C.d, strong: true }]} />
      <Reply {...rodReply(guess, has(0, 90))} />
      <Found caption={wording.caption} head={wording.headers} rows={TURNS.map((t) => ({ key: String(t), seen: seen.includes(t), now: t === off, cells: [`$${t}^\\circ$`, `$${fmt(between(t), 1)}^\\circ$`] }))} />
    </Sim>
  );
}
