import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Check, Controls, Pick, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { p } from '../../../lib/plot/math';

export type Group = 'all' | 'girls' | 'boys' | 'music' | 'none';
type Ask = 'girls' | 'boys' | 'music' | 'none';
const NAME: Record<Ask, string> = { girls: 'בת', boys: 'בן', music: 'מנגנים', none: 'לא מנגנים' };
const OF: Record<Group, string> = { all: 'כל הכיתה', girls: 'הבנות', boys: 'הבנים', music: 'מי שמנגנים', none: 'מי שלא מנגנים' };
const inside = (g: Group, girl: boolean, plays: boolean) => g === 'all' || (g === 'girls' ? girl : g === 'boys' ? !girl : g === 'music' ? plays : !plays);

/** A 2×2 table. Choosing a group covers the rest, and the total of the fraction becomes the total of the group. */
export default function GroupLens({ initialGroup = 'all', initialAsk = 'music', initialCells = [6, 12, 3, 9], ...embed }: { initialGroup?: Group; initialAsk?: Ask; /** girls who play, girls who do not, boys who play, boys who do not */ initialCells?: [number, number, number, number] } & Embed) {
  const [g, setG] = useState<Group>(initialGroup); const [ask, setAsk] = useState<Ask>(initialAsk); const [v, setV] = useState(initialCells); const [sums, setSums] = useState(true);
  const cells = [{ girl: true, plays: true }, { girl: true, plays: false }, { girl: false, plays: true }, { girl: false, plays: false }].map((c, i) => ({ ...c, n: v[i]!, on: inside(g, c.girl, c.plays), hit: inside(ask, c.girl, c.plays) }));
  const total = cells.filter((c) => c.on).reduce((s, c) => s + c.n, 0), hits = cells.filter((c) => c.on && c.hit).reduce((s, c) => s + c.n, 0), N = v.reduce((a, b) => a + b, 0);
  const put = (i: number) => (n: number) => setV((o) => o.map((x, k) => (k === i ? n : x)) as typeof o);
  // girls are the right column, as in the tables of the text
  const X = (girl: boolean) => (girl ? 4.5 : 1.5), Y = (plays: boolean) => (plays ? 3 : 1);
  const sum = (f: (c: (typeof cells)[number]) => boolean) => String(cells.filter(f).reduce((s, c) => s + c.n, 0));
  return (
    <Sim embed={embed} name="GroupLens" title="מסתכלים רק על קבוצה" ask="בחרו קבוצה. שאר הטבלה מתכסה. מה קורה למספר שבו מחלקים?"
      stage={<Plot x={[-1.6, 8.9]} y={[-1.1, 5]} aspect={0.6} axes={false} grid={false} label={`טבלה של ${N} תלמידים. מסתכלים על ${OF[g]}: ${total}. מתוכם ${hits} עונים לשאלה.`}>
        {cells.map((c) => { const x = X(c.girl), y = Y(c.plays); return <g key={`${c.girl}${c.plays}`}><Poly close pts={[p(x - 1.42, y - 0.92), p(x + 1.42, y - 0.92), p(x + 1.42, y + 0.92), p(x - 1.42, y + 0.92)]} stroke={c.on ? (c.hit ? C.b : C.a) : C.grid} fill={c.hit ? C.b : C.a} fillOpacity={c.on ? (c.hit ? 0.3 : 0.1) : 0} width={c.on ? 2.5 : 1.5} dash={c.on ? undefined : '4 4'} />
          <Label at={p(x, y)} text={String(c.n)} anchor="middle" dx={0} dy={7} size={22} fill={c.on ? C.fg : C.muted} /></g>; })}
        {[true, false].map((girl) => <Label key={`h${girl}`} at={p(X(girl), 4.3)} text={girl ? 'בנות' : 'בנים'} anchor="middle" dx={0} dy={5} />)}
        {[true, false].map((plays) => <Label key={`r${plays}`} at={p(7.5, Y(plays))} text={plays ? 'מנגנים' : 'לא מנגנים'} anchor="middle" dx={0} dy={5} />)}
        {sums && [true, false].map((plays) => <Label key={`s${plays}`} at={p(-0.75, Y(plays))} text={sum((c) => c.plays === plays)} anchor="middle" dx={0} dy={6} fill={C.muted} size={18} />)}
        {sums && [true, false].map((girl) => <Label key={`b${girl}`} at={p(X(girl), -0.55)} text={sum((c) => c.girl === girl)} anchor="middle" dx={0} dy={6} fill={C.muted} size={18} />)}
        {sums && <Label at={p(-0.75, -0.55)} text={String(N)} anchor="middle" dx={0} dy={6} fill={C.muted} size={18} />}
      </Plot>}>
      <Readout lines={[
        `מסתכלים על **${OF[g]}**: $${total}$ תלמידים`, `מתוכם ${ask === 'girls' ? 'בנות' : ask === 'boys' ? 'בנים' : NAME[ask]}: $${hits}$`,
        total > 0 ? `ההסתברות: $\\dfrac{${hits}}{${total}}\\approx${(hits / total).toFixed(3)}$` : 'הקבוצה ריקה, ולכן אין במה לחלק.',
      ]} />
      <Controls>
        <Pick k="group" label="ידוע שנבחר מתוך" options={[['all', 'כולם'], ['girls', 'הבנות'], ['boys', 'הבנים'], ['music', 'המנגנים'], ['none', 'הלא מנגנים']] as const} value={g} onChange={setG} />
        <Pick k="ask" label="שואלים על" options={[['music', 'מנגנים'], ['none', 'לא מנגנים'], ['girls', 'בת'], ['boys', 'בן']] as const} value={ask} onChange={setAsk} />
        <Slider k="cells" label="בנות מנגנות" value={v[0]} min={0} max={30} onChange={put(0)} /><Slider k="cells" label="בנות לא מנגנות" value={v[1]} min={0} max={30} onChange={put(1)} />
        <Slider k="cells" label="בנים מנגנים" value={v[2]} min={0} max={30} onChange={put(2)} /><Slider k="cells" label="בנים לא מנגנים" value={v[3]} min={0} max={30} onChange={put(3)} />
        <Check k="sums" label="להראות סכומים" on={sums} set={setSums} />
      </Controls>
      <Tasks items={[
        { ask: 'השאירו את השאלה ״מנגנים״, והסתכלו רק על הבנות.', ok: g === 'girls' && ask === 'music', why: 'המונה הוא תא אחד, והמכנה הוא סכום העמודה של הבנות. הבנים כבר לא נספרים, לא למעלה ולא למטה.' },
        { ask: 'עכשיו להפך: ידוע שנבחר תלמיד **מנגן**. מה ההסתברות שזו בת?', ok: g === 'music' && ask === 'girls', why: 'אותו תא במונה, מכנה אחר. לכן שתי ההסתברויות שונות, אף על פי ששתיהן מדברות על בנות מנגנות.' },
        { ask: 'שנו את שני מספרי **הבנים** כך שהסיכוי לנגן יהיה **שווה** אצל בנות ואצל בנים.', ok: v[0] + v[1] > 0 && v[2] + v[3] > 0 && v[0] > 0 && v[0] * v[3] === v[1] * v[2], why: 'היחס בין מנגנים ללא מנגנים זהה בשתי העמודות. במצב כזה המידע ״זו בת״ לא משנה את הסיכוי.' },
      ]} />
    </Sim>
  );
}
