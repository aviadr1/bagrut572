import { useState } from 'react';
import { Arc, C, Handle, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { difference, gapReply, LOWS, OPEN, slope, type GapGuess } from './05-slope-and-angle.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-lines/SameGap.json';

const wording = bindMoment(wordingData, 'g10-lines/SameGap', ['same', 'grow', 'shrink'], 3);

const at = (deg: number, r: number) => p(r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180));
/** Moment 2: two lines 20 degrees apart turn together. The angle stays, the difference of the slopes does not. */
export default function SameGap() {
  const [guess, setGuess] = useState<GapGuess | ''>(''); const [a, setA] = useState(10); const [seen, see] = useSeen<number>([]);
  const move = (n: number) => { const s = clamp(Math.round(n / 5) * 5, 0, 65); setA(s); if ((LOWS as readonly number[]).includes(s)) see(s); };
  return (
    <Sim name="SameGap" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1, 7]} y={[-1, 7]} grid={false} label={`שני ישרים בזוויות ${a} ו ${a + OPEN} מעלות`}>
          <Seg a={p(0, 0)} b={at(a, 12)} stroke={C.a} width={3.5} /><Seg a={p(0, 0)} b={at(a + OPEN, 12)} stroke={C.b} width={3.5} />
          <Arc at={p(0, 0)} rpx={90} a={a} b={a + OPEN} stroke={C.c} width={5} />
          <Handle at={at(a, 5.5)} name="הישר התחתון" color={C.a} step={5} valueText={`${a} מעלות`} onMove={(q) => move((Math.atan2(q.y, Math.max(q.x, 0.01)) * 180) / Math.PI)} onArrow={(dx, dy) => move(a + 5 * Math.sign(dy || -dx))} />
        </Plot></>}>
      <Controls><Slider label="הזווית של הישר התחתון" value={a} min={0} max={65} step={5} onChange={move} /></Controls>
      <Live items={[{ text: `שיפוע $${fmt(slope(a))}$`, tone: C.a }, { text: `שיפוע $${fmt(slope(a + OPEN))}$`, tone: C.b }, { text: `הפרש $${fmt(difference(a))}$`, tone: C.c, strong: true }]} />
      <Reply {...gapReply(guess, seen.length === LOWS.length)} />
      <Found caption={wording.caption} head={wording.headers} rows={LOWS.map((t) => ({ key: `${t}`, seen: seen.includes(t), now: t === a, cells: [`$${t}^\\circ,\\ ${t + OPEN}^\\circ$`, '$20^\\circ$', `$${fmt(difference(t))}$`] }))} />
    </Sim>
  );
}
