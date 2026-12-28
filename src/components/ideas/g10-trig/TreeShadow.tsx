import { useState } from 'react';
import { C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { STICK, SUNS, TREE, shadow, shadowReply, type ShadowGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-trig/TreeShadow.json';

const wording = bindMoment(wordingData, 'g10-trig/TreeShadow', ['stick', 'same', 'tree'], 4);

const X = 5; // where the tree stands
/** A stick of 2 m and a tree of 8 m in the same sunlight: different shadows, one ratio. */
export default function TreeShadow() {
  const [guess, setGuess] = useState<ShadowGuess | ''>(''); const [t, setT] = useState(60); const [seen, see] = useSeen<number>([60]);
  const go = (v: number) => { const n = clamp(Math.round(v), 30, 70); SUNS.filter((s) => s >= Math.min(t, n) && s <= Math.max(t, n)).forEach(see); setT(n); };
  const a = shadow(STICK, t), b = shadow(TREE, t); const ratio = Math.tan((t * Math.PI) / 180).toFixed(2);
  return (
    <Sim name="TreeShadow" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.8, 20]} y={[-1.8, 10]} aspect={0.567} axes={false} grid={false} label={`השמש בגובה ${t} מעלות. צל המקל ${a.toFixed(2)} מטר, צל העץ ${b.toFixed(2)} מטר`}>
          <Poly pts={[p(0, 0), p(a, 0), p(0, STICK)]} close stroke="none" fill={C.a} fillOpacity={0.16} /><Poly pts={[p(X, 0), p(X + b, 0), p(X, TREE)]} close stroke="none" fill={C.a} fillOpacity={0.16} />
          <Seg a={p(0, STICK)} b={p(a, 0)} stroke={C.muted} width={1.5} dash="6 5" /><Seg a={p(X, TREE)} b={p(X + b, 0)} stroke={C.muted} width={1.5} dash="6 5" />
          <Seg a={p(-0.8, 0)} b={p(20, 0)} stroke={C.muted} width={1} />
          <Seg a={p(0, 0)} b={p(a, 0)} stroke={C.b} width={4} /><Seg a={p(X, 0)} b={p(X + b, 0)} stroke={C.b} width={4} />
          <Seg a={p(0, 0)} b={p(0, STICK)} stroke={C.c} width={4} /><Seg a={p(X, 0)} b={p(X, TREE)} stroke={C.c} width={6} />
          <Label at={p(0, STICK)} text="2" anchor="middle" dx={0} dy={-7} fill={C.c} /><Label at={p(X, TREE)} text="8" anchor="middle" dx={0} dy={-7} fill={C.c} />
          <Label at={p(a / 2, 0)} text={a.toFixed(2)} anchor="middle" dx={4} dy={20} fill={C.b} /><Label at={p(X + b / 2, 0)} text={b.toFixed(2)} anchor="middle" dx={0} dy={20} fill={C.b} />
          <Handle at={p(X + b, 0)} name="קצה הצל של העץ" color={C.b} valueText={`צל של ${b.toFixed(2)} מטר`} onMove={(q) => go((Math.atan2(TREE, Math.max(0.1, q.x - X)) * 180) / Math.PI)} onArrow={(dx, dy) => go(t - dx + dy)} />
        </Plot></>}>
      <Controls><Slider label="גובה השמש" value={t} min={30} max={70} show={`${t}°`} onChange={go} /></Controls>
      <Live items={[{ text: `אצל המקל $\\frac{2}{${a.toFixed(2)}}\\approx${ratio}$` }, { text: `אצל העץ $\\frac{8}{${b.toFixed(2)}}\\approx${ratio}$`, strong: true }]} />
      <Reply {...shadowReply(guess, seen.includes(30))} />
      <Found caption={wording.caption} head={wording.headers} rows={SUNS.map((s) => ({ key: String(s), cells: [`$${s}^\\circ$`, `$${shadow(STICK, s).toFixed(2)}$`, `$${shadow(TREE, s).toFixed(2)}$`, `$${Math.tan((s * Math.PI) / 180).toFixed(2)}$`], seen: seen.includes(s), now: s === t }))} />
    </Sim>
  );
}
