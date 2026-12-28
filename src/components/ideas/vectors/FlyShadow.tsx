import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from './moment';
import { FLY, flyReply, LAMP, shadow, type FlyGuess } from './03-lines-and-planes.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/FlyShadow.json';

const wording = bindMoment(wordingData, 'vectors/FlyShadow', ['stay', 'four', 'six'], 3);

/** Side view: lamp (0,0,3), fly (2,0,z), shadow on z = 0. */
export default function FlyShadow() {
  const [guess, setGuess] = useState<FlyGuess | ''>(''); const { v: z, move, seen, has } = useStops(1, FLY); const s = shadow(z); const go = (v: number) => move(snap(clamp(v, 0, 3), 0.5)); const lamp = p(0, LAMP); const fly = p(2, z);
  return (
    <Sim name="FlyShadow" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.9, 13]} y={[-0.8, 4]} aspect={0.6} xName="x" yName="z" label={`זבוב בגובה ${fmt(z)}, ${s ? `צל ב־${fmt(s.x)}` : 'אין צל'}`}>
          <Seg a={lamp} b={s ? p(s.x, 0) : p(13, LAMP)} stroke={C.a} width={2.5} />
          {s && s.t > 1 && <Seg a={fly} b={p(s.x, 0)} stroke={C.muted} width={2.5} dash="5 5" />}
          <Dot at={lamp} r={8} fill={C.a} /><Label at={lamp} text="מנורה" dx={12} dy={-10} fill={C.a} size={15} />
          {s && <><Dot at={p(s.x, 0)} r={7} fill={C.b} /><Label at={p(s.x, 0)} text="צל" anchor="middle" dx={0} dy={-13} fill={C.b} size={16} /></>}
          <Handle at={fly} name="הזבוב" color={C.c} valueText={`גובה ${fmt(z)}${s ? `, צל ב־${fmt(s.x)}` : ', אין צל'}`} onMove={(q) => go(q.y)} onArrow={(dx, dy) => go(z + (dx + dy) * 0.5)} />
        </Plot></>}>
      <Controls><Slider label="גובה הזבוב $z$" value={z} min={0} max={3} step={0.5} show={fmt(z)} onChange={move} /></Controls>
      <Live items={s ? [{ text: `פוגעים בזבוב ב־$t=1$`, tone: C.c }, { text: `ברצפה ב־$t=${fmt(s.t)}$` }, { text: `הצל ב־$x=${fmt(s.x)}$`, tone: C.b, strong: true }] : [{ text: 'הקרן מקבילה לרצפה' }, { text: 'אין צל', tone: C.b, strong: true }]} />
      <Reply {...flyReply(guess, has(2))} />
      <Found caption={wording.caption} head={wording.headers} rows={FLY.map((v) => { const q = shadow(v); return { key: String(v), seen: seen.includes(v), now: v === z, cells: [`$${v}$`, q ? `$${fmt(q.t)}$` : 'אין', q ? `$${fmt(q.x)}$` : 'אין'] }; })} />
    </Sim>
  );
}
