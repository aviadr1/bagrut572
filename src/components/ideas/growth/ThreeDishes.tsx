import { useState } from 'react';
import { C, Dot, Fn, Label, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { usePlay } from '../../../lib/plot/hooks';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { count, DISH_HOURS, DISHES, dishReply, type DishGuess } from './topic.story';

const TONE = [C.c, C.a, C.b];
/** Three dishes that look the same for hours and end far apart: early data does not show the ceiling. */
export default function ThreeDishes() {
  const [guess, setGuess] = useState<DishGuess | ''>(''); const [t, setT] = useState(3); const [seen, see] = useSeen<number>([3]);
  const go = (v: number) => { const s = Math.round(v * 10) / 10; setT(s); DISH_HOURS.forEach((h) => { if (Math.abs(h - s) < 0.05) see(h); }); }; const { play, stop } = usePlay(go);
  const now = DISHES.map((d) => count(d.food, t)); const top = Math.max(60, now[2]! * 1.13); const apart = now[2]! - now[1]! > 0.09 * top && now[1]! - now[0]! > 0.09 * top;
  return (
    <Sim name="ThreeDishes" title="שלוש צלוחיות עם כמות מזון שונה" ask="בכל צלוחית התחילו $10$ אלף חיידקים, ובהתחלה מספרם כמעט מוכפל בכל שעה. קדמו את הזמן. קנה המידה משתנה יחד איתם."
      stage={<>
        <Guess ask="אחרי $3$ שעות יש בצלוחיות $75$, $79$ ו־$80$ אלף. פי כמה תהיה הגדולה מהקטנה אחרי $10$ שעות?" options={[['same', 'כמעט אותו דבר'], ['two', 'בערך פי $2$'], ['ten', 'פי $10$ ויותר']]} value={guess} onChange={setGuess} />
        <Plot x={[-0.9, 13.2]} y={[-0.11 * top, top]} aspect={0.78} xName="" yName="" label={`אחרי ${t} שעות, באלפים: ${now.map((v) => fmt(v, 0)).join(', ')}`}>
          {DISHES.map((d, i) => <Fn key={d.id} f={(x) => count(d.food, x)} from={0} to={t} stroke={TONE[i]} width={3} />)}
          {DISHES.map((d, i) => <Dot key={d.id} at={p(t, now[i]!)} r={6} fill={TONE[i]} />)}
          {apart ? DISHES.map((d, i) => <Label key={d.id} at={p(t, now[i]!)} text={fmt(now[i]!, 0)} dx={11} dy={i === 2 ? 4 : -6} fill={TONE[i]} />) : <Label at={p(t, now[2]!)} text="שלושתן" anchor="middle" dx={0} dy={-16} />}
          <Label at={p(13.2, 0)} text="שעות" anchor="end" dx={-4} dy={17} fill={C.muted} size={15} />
        </Plot></>}>
      <Controls>
        <Slider label="שעות" value={t} min={0} max={10} step={0.5} onChange={(v) => { stop(); go(v); }} />
        <Row><Btn primary onClick={() => play(3, 10, 3500)}>הריצו עד $10$ שעות</Btn></Row>
      </Controls>
      <Live items={DISHES.map((d, i) => ({ text: `${d.name}: $${fmt(now[i]!, 0)}$`, tone: TONE[i], strong: i === 2 }))} />
      <Reply {...dishReply(guess, seen.includes(10))} />
      <Found caption="אלפי חיידקים בכל צלוחית" head={['שעה', ...DISHES.map((d) => d.name)]} rows={DISH_HOURS.map((h) => ({ key: String(h), cells: [`$${h}$`, ...DISHES.map((d) => `$${fmt(count(d.food, h), 0)}$`)], seen: seen.includes(h), now: h === t }))} />
    </Sim>
  );
}
