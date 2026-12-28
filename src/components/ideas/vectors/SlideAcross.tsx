import { useState } from 'react';
import { Arrow, C, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from './moment';
import { HEIGHTS, slide, slideReply, type SlideGuess } from './02-dot-product.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/SlideAcross.json';

const wording = bindMoment(wordingData, 'vectors/SlideAcross', ['up', 'same', 'down'], 3);

/** The head of u slides on a line perpendicular to v: the product stays 6. */
export default function SlideAcross() {
  const [guess, setGuess] = useState<SlideGuess | ''>(''); const { v: y, move, seen, has } = useStops(1, HEIGHTS); const { len, deg, dot } = slide(y); const go = (v: number) => move(snap(clamp(v, 0, 4), 0.5)); const O = p(0, 0);
  return (
    <Sim name="SlideAcross" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.9, 4.6]} y={[-0.9, 4.6]} aspect={0.95} label={`u מסתיים בנקודה (2,${fmt(y)}), המכפלה ${dot}`}>
          <Seg a={p(2, -0.9)} b={p(2, 4.6)} stroke={C.muted} width={1.75} dash="6 6" />
          <Arrow a={O} b={p(3, 0)} stroke={C.c} width={3.5} /><Seg a={O} b={p(2, 0)} stroke={C.b} width={9} opacity={0.75} />
          <Arrow a={O} b={p(2, y)} stroke={C.a} width={3.5} />
          <Label at={p(3, 0)} text="\u{v}" anchor="middle" dx={8} dy={-12} fill={C.c} size={19} /><Label at={p(1, 0)} text="צל" anchor="middle" dx={0} dy={26} fill={C.b} size={16} />
          <Handle at={p(2, y)} name="הקצה של u" label="\u{u}" color={C.a} valueText={`אורך ${fmt(len)}, זווית ${fmt(deg, 0)}, מכפלה ${dot}`} onMove={(q) => go(q.y)} onArrow={(dx, dy) => go(y + (dx + dy) * 0.5)} />
        </Plot></>}>
      <Controls><Slider label="גובה הקצה של $\underline u$" value={y} min={0} max={4} step={0.5} show={fmt(y)} onChange={move} /></Controls>
      <Live items={[{ text: `$|\\underline u|=${fmt(len)}$`, tone: C.a }, { text: `זווית $${fmt(deg, 0)}^\\circ$` }, { text: `צל $${fmt(len * Math.cos((deg * Math.PI) / 180))}$`, tone: C.b }, { text: `המכפלה $${dot}$`, strong: true }]} />
      <Reply {...slideReply(guess, has(4))} />
      <Found caption={wording.caption} head={wording.headers} rows={HEIGHTS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === y, cells: [`$${fmt(slide(s).len)}$`, `$${fmt(slide(s).deg, 0)}^\\circ$`, `$${slide(s).dot}$`] }))} />
    </Sim>
  );
}
