import { useState } from 'react';
import { Arrow, C, Dot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, rad, type V3 } from '../../../lib/plot/math';
import { arc3, Scene, useView } from '../../../lib/plot/Scene';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from '../vectors/moment';
import { gain, HILL, roadReply, slope, TURNS, type RoadGuess } from './01-angles-in-solids.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/space/SlopeRoad.json';

const wording = bindMoment(wordingData, 'space/SlopeRoad', ['same', 'half', 'third'], 3);

const c = Math.cos(rad(HILL)); const s = Math.sin(rad(HILL)); const on = (x: number, up: number): V3 => [x, up * c, up * s]; const L = 4;
/** A road of fixed length on a slope of 30 degrees: the more it turns from the steepest direction, the less it climbs. */
export default function SlopeRoad() {
  const [guess, setGuess] = useState<RoadGuess | ''>(''); const { v: off, move, seen, has } = useStops(0, TURNS); const [view, setView] = useView(38, 20);
  const o: V3 = [0, 0, 0]; const end = on(L * Math.sin(rad(off)), L * Math.cos(rad(off))); const foot: V3 = [end[0], end[1], 0]; const a = slope(off);
  return (
    <Sim name="SlopeRoad" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Scene half={4.4} view={view} setView={setView} centre={[1.8, 2, 0.8]} label={`דרך על מדרון, סטייה ${off} מעלות, שיפוע ${fmt(a, 1)} מעלות`} aspect={0.72}>{(pr) => <>
          <Poly pts={[on(-1.2, 0), on(5, 0), [5, 4.6 * c, 0] as V3, [-1.2, 4.6 * c, 0] as V3].map(pr)} close stroke={C.muted} width={1} dash="5 5" />
          <Poly pts={[on(-1.2, 0), on(5, 0), on(5, 4.6), on(-1.2, 4.6)].map(pr)} close stroke={C.a} width={2} fill={C.a} fillOpacity={0.16} />
          {off > 0 && <Seg a={pr(o)} b={pr(on(0, L))} stroke={C.muted} width={2} dash="5 5" />}
          {end[2] > 0.05 && <><Seg a={pr(o)} b={pr(foot)} stroke={C.fg} width={1.75} dash="4 4" /><Seg a={pr(foot)} b={pr(end)} stroke={C.c} width={5} /><Poly pts={[pr(o), ...arc3(o, foot, end, 1.1).map(pr)]} close stroke={C.d} width={2} fill={C.d} fillOpacity={0.3} /></>}
          <Arrow a={pr(o)} b={pr(end)} stroke={C.b} width={5} head={12} /><Dot at={pr(o)} r={5} fill={C.fg} />
        </>}</Scene></>}>
      <Controls><Slider label="סטייה מהכיוון התלול" value={off} min={0} max={90} step={5} show={`${off}^\\circ`} onChange={move} /></Controls>
      <Live items={[{ text: `בכל מטר עולים $${fmt(gain(off))}$ מטר`, tone: C.c }, { text: `שיפוע הדרך $${fmt(a, 1)}^\\circ$`, tone: C.d, strong: true }]} />
      <Reply {...roadReply(guess, has(60))} />
      <Found caption={wording.caption} head={wording.headers} rows={TURNS.map((t) => ({ key: String(t), seen: seen.includes(t), now: t === off, cells: [`$${t}^\\circ$`, `$${fmt(gain(t))}$`, `$${fmt(slope(t), 1)}^\\circ$`] }))} />
    </Sim>
  );
}
