import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { join, passed } from '../answer';
import { Found, Guess, Live, Reply } from '../Story';
import { rect, short } from './shapes';
import { cornerReply, shape, SIDES, TARGET, whole, type CornerGuess } from './03-equations.story';

/** Moment 1: the corner is always 25, whatever x is. */
export default function MissingCorner() {
  const [guess, setGuess] = useState<CornerGuess | ''>(''); const [x, setX] = useState(4); const [full, setFull] = useState(false); const [seen, setSeen] = useState<number[]>([]);
  const go = (v: number) => { if (full) setSeen((s) => join(s, passed(SIDES, x, v))); setX(v); };
  return (
    <Sim name="MissingCorner" title="ריבוע, שתי רצועות ופינה" ask="ריבוע שצלעו x, ורצועה ברוחב 10 שנחתכה לשתיים."
      stage={<>
        <Guess ask="שטח הריבוע והרצועות יחד הוא $x^2+10x$. כמה שטח חסר כדי להשלים לריבוע גדול?" value={guess} onChange={setGuess} options={[['ten', '$10$'], ['twentyfive', '$25$'], ['hundred', '$100$']]} />
        <Plot x={[-1.6, 11]} y={[-1.2, 11]} aspect={0.95} axes={false} grid={false} label={`ריבוע שצלעו ${x} ושתי רצועות ברוחב 5${full ? ', עם פינה של 25' : ''}`}>
          <Poly pts={rect(0, 5, x, x)} close stroke={C.a} fill={C.a} fillOpacity={0.25} width={2.5} />
          <Poly pts={rect(x, 5, 5, x)} close stroke={C.c} fill={C.c} fillOpacity={0.22} width={2.5} />
          <Poly pts={rect(0, 0, x, 5)} close stroke={C.c} fill={C.c} fillOpacity={0.22} width={2.5} />
          <Poly pts={rect(x, 0, 5, 5)} close stroke={full ? C.b : C.muted} dash={full ? undefined : '6 5'} fill={full ? C.b : 'none'} fillOpacity={0.35} width={2.5} />
          <Label at={p(x + 2.5, 2.5)} text={full ? '25' : '?'} dx={0} dy={7} anchor="middle" fill={full ? C.b : C.muted} size={22} />
          <Label at={p(x / 2, x + 5)} text="x" dx={0} dy={-8} anchor="middle" size={18} /><Label at={p(x + 2.5, x + 5)} text="5" dx={0} dy={-8} anchor="middle" size={18} />
          <Label at={p(0, 5 + x / 2)} text="x" dx={-8} dy={5} anchor="end" size={18} /><Label at={p(0, 2.5)} text="5" dx={-8} dy={5} anchor="end" size={18} />
        </Plot></>}>
      <Controls>
        <Row><Btn primary onClick={() => { setFull(!full); if (!full) setSeen((s) => join(s, passed(SIDES, x, x))); }}>{full ? 'להוציא את הפינה' : 'להשלים את הפינה'}</Btn></Row>
        <Slider label="$x$" value={x} min={1} max={5} step={0.5} onChange={go} />
      </Controls>
      <Live items={[{ text: `בלי הפינה: $${short(shape(x))}$`, tone: shape(x) === TARGET ? C.b : C.c }, { text: full ? `הריבוע השלם: $${short(whole(x))}$` : 'הריבוע השלם: עוד לא', strong: true }]} />
      <Reply {...cornerReply(guess, full && seen.includes(3))} />
      <Found caption="השטח בלי הפינה ועם הפינה" head={['$x$', 'בלי פינה', 'שלם']} rows={SIDES.map((q) => ({ key: String(q), seen: seen.includes(q), now: full && q === x, cells: [`$${q}$`, `$${shape(q)}$`, `$${whole(q)}$`] }))} />
    </Sim>
  );
}
