import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { dist, fmt, p, rad } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { GAPS, halfHeight, pinReply, STRING, type PinGuess } from './03-ellipse.story';

const A = STRING / 2;
/** Moment 2: a string on two pins. Drag the pencil, then bring the pins together. */
export default function TwoPins() {
  const [guess, setGuess] = useState<PinGuess>(''); const [gap, setGap] = useState(8); const [seen, setSeen] = useState<number[]>([8]); const [deg, setDeg] = useState(50);
  const b = halfHeight(gap); const P = p(A * Math.cos(rad(deg)), b * Math.sin(rad(deg))); const F1 = p(-gap / 2, 0), F2 = p(gap / 2, 0); const d1 = dist(P, F1), d2 = dist(P, F2);
  const move = (v: number) => { setGap(v); setSeen((s) => [...new Set([...s, ...GAPS.filter((k) => k >= Math.min(v, gap) && k <= Math.max(v, gap))])]); };
  return (
    <Sim name="TwoPins" title="חוט על שני נעצים" ask="חוט באורך $10$ קשור לשני נעצים, ועיפרון מותח אותו. גררו את העיפרון, ואז קרבו את הנעצים."
      stage={<>
        <Guess ask="החוט נשאר באותו אורך. מה יקרה לצורה כשנקרב את הנעצים?" value={guess} onChange={setGuess} options={[['round', 'תהיה עגולה יותר'], ['long', 'תהיה מוארכת יותר'], ['small', 'אותה צורה, קטנה יותר']]} />
        <Plot x={[-6, 6]} y={[-5.7, 5.7]} aspect={0.95} axes={false} label={`שני נעצים במרחק ${fmt(gap)} ועיפרון שמותח חוט באורך 10`}>
          <Poly pts={Array.from({ length: 120 }, (_, i) => p(A * Math.cos((i * Math.PI) / 60), b * Math.sin((i * Math.PI) / 60)))} close stroke={C.a} width={2.5} />
          <Seg a={F1} b={P} stroke={C.b} width={3} /><Seg a={P} b={F2} stroke={C.c} width={3} />
          <Dot at={F1} r={6} fill={C.b} /><Dot at={F2} r={6} fill={C.c} />
          {gap > 1.5 ? <><Label at={F1} text="F_1" anchor="start" dx={4} dy={22} fill={C.b} /><Label at={F2} text="F_2" anchor="end" dx={-4} dy={22} fill={C.c} /></> : null}
          <Handle at={P} name="העיפרון" label="P" color={C.a} valueText={`מרחקים ${fmt(d1)} ו-${fmt(d2)}, ביחד ${fmt(d1 + d2)}`} onMove={(q) => setDeg(Math.round((Math.atan2(q.y / b, q.x / A) * 180) / Math.PI))} onArrow={(dx, dy) => setDeg(deg - (dx - dy) * 5)} />
        </Plot></>}>
      <Controls><Slider label="המרחק בין הנעצים" value={gap} min={0} max={9} step={1} show={fmt(gap)} onChange={move} />
        <Row label="להביא את העיפרון"><Btn onClick={() => setDeg(0)}>לקצה הימני</Btn><Btn onClick={() => setDeg(90)}>לראש הצורה</Btn></Row></Controls>
      <Live items={[{ text: `$PF_1$: $${fmt(d1)}$`, tone: C.b }, { text: `$PF_2$: $${fmt(d2)}$`, tone: C.c }, { text: `ביחד $${fmt(d1 + d2)}$`, strong: true }]} />
      <Reply {...pinReply(guess, seen)} />
      <Found caption="מידות הצורה לפי המרחק בין הנעצים" head={['בין הנעצים', 'חצי הרוחב', 'חצי הגובה']} rows={GAPS.map((g) => ({ key: String(g), seen: seen.includes(g), now: g === gap, cells: [`$${g}$`, `$${A}$`, `$${fmt(halfHeight(g))}$`] }))} />
    </Sim>
  );
}
