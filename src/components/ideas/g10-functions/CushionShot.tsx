import { useState } from 'react';
import { C, Dot, Fn, Handle, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Check, Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { aimReply, GOAL, path, START, straight, type AimGuess } from './05-absolute-value.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-functions/CushionShot.json';

const wording = bindMoment(wordingData, 'g10-functions/CushionShot', ['four', 'six', 'seven'], 0);

const [gx, gy] = GOAL;
/** Moment 2: a ball that bounces off the cushion runs along |straight line|. */
export default function CushionShot() {
  const [guess, setGuess] = useState<AimGuess | ''>(''); const [a, setA] = useState(3); const [ghost, setGhost] = useState(false); const [met, setMet] = useState(false);
  const go = (v: number) => { const n = clamp(snap(v, 0.5), 2, 8); setA(n); if (n === 6) setMet(true); }; const end = Math.min(10, (a * 7) / START); const at = path(a)(gx); const reply = aimReply(guess, met);
  return (
    <Sim name="CushionShot" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.8, 10.4]} y={[-4.6, 4.8]} aspect={0.84} yName="" label={`הכדור פוגע בדופן ב ${fmt(a)}, ומעל 8 הוא בגובה ${fmt(at)}`}>
          <Poly pts={[p(-0.6, 0), p(10, 0), p(10, 4.4), p(-0.6, 4.4)]} close stroke={C.muted} width={1} fill={C.c} fillOpacity={0.1} /><Seg a={p(-0.6, 0)} b={p(10, 0)} stroke={C.fg} width={4} />
          {ghost && <><Poly pts={[p(-0.6, 0), p(10, 0), p(10, -4.4), p(-0.6, -4.4)]} close stroke={C.muted} width={1} dash="3 5" /><Fn f={straight(a)} from={a} to={end} stroke={C.a} width={2} dash="5 5" /><Dot at={p(gx, -gy)} r={8} fill={C.muted} /></>}
          <Fn f={path(a)} from={0} to={end} stroke={C.a} width={3} /><Dot at={p(gx, gy)} r={9} fill={C.c} /><Dot at={p(0, START)} r={8} fill={C.fg} />
          <Handle at={p(a, 0)} name="נקודת הפגיעה" color={C.b} onMove={(q) => go(q.x)} onArrow={(dx) => go(a + dx * 0.5)} />
        </Plot></>}>
      <Controls><Slider label="נקודת הפגיעה בדופן" value={a} min={2} max={8} step={0.5} show={fmt(a)} onChange={go} /><Check label="להראות את השולחן שמעבר לדופן" on={ghost} set={setGhost} /></Controls>
      <Live items={[{ text: `מעל $8$ הכדור בגובה $${fmt(at)}$, והמטרה בגובה $1$`, tone: C.a, strong: true }]} />
      <Reply {...reply} />
    </Sim>
  );
}
