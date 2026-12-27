import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Pick, Readout, Row, Sim, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { p } from '../../../lib/plot/math';

export type RollKind = 'coin' | 'die' | 'sum' | 'secret';
interface Kind { names: string[]; /** what we compare with */ p: number[]; roll: () => number; what: string }
const d6 = () => Math.floor(Math.random() * 6);
/** The secret die shows 6 more often: 0.3 instead of 1/6. */
export const SECRET = [0.14, 0.14, 0.14, 0.14, 0.14, 0.3];
const pickBy = (w: number[]) => { let u = Math.random(); for (let i = 0; i < w.length - 1; i++) { u -= w[i]!; if (u < 0) return i; } return w.length - 1; };
export const KINDS: Record<RollKind, Kind> = {
  coin: { names: ['עץ', 'פלי'], p: [0.5, 0.5], roll: () => (Math.random() < 0.5 ? 0 : 1), what: 'הטלות מטבע' },
  die: { names: ['1', '2', '3', '4', '5', '6'], p: Array(6).fill(1 / 6), roll: d6, what: 'הטלות קובייה' },
  sum: { names: ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], p: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map((n) => n / 36), roll: () => d6() + d6(), what: 'הטלות של שתי קוביות' },
  secret: { names: ['1', '2', '3', '4', '5', '6'], p: Array(6).fill(1 / 6), roll: () => pickBy(SECRET), what: 'הטלות של הקובייה הלא מוכרת' },
};
const pct = (x: number) => `${(100 * x).toFixed(1)}\\%`;

/** Rolls many times and compares the relative frequency of every result with its probability. */
export default function RollLab({ initialKind = 'die', ...embed }: { initialKind?: RollKind } & Embed) {
  const [kind, setKind] = useState<RollKind>(initialKind); const [hits, setHits] = useState<number[]>([]);
  const k = KINDS[kind], m = k.names.length, n = hits.reduce((a, b) => a + b, 0), f = k.names.map((_, i) => (n ? (hits[i] ?? 0) / n : 0));
  const roll = (times: number) => setHits((h) => { const out = k.names.map((_, i) => h[i] ?? 0); for (let i = 0; i < times; i++) out[k.roll()]!++; return out; });
  const gap = Math.max(...f.map((v, i) => Math.abs(v - k.p[i]!))), best = f.indexOf(Math.max(...f));
  const top = Math.max(...k.p, ...f) * 1.22, w = 10 / m;
  return (
    <Sim embed={embed} name="RollLab" title="מעבדת הטלות" ask="הקו המקווקו הוא ההסתברות. העמודה היא מה שקרה בפועל. מה קורה לפער כשמטילים עוד ועוד?"
      stage={<Plot x={[-0.1, 10.1]} y={[-top * 0.13, top]} aspect={0.72} axes={false} grid={false} label={`שכיחות יחסית של כל תוצאה אחרי ${n} הטלות, מול ההסתברות שלה`}>
        {k.names.map((t, i) => { const a = i * w; return <g key={t}>
          {f[i]! > 0 && <Poly close pts={[p(a + w * 0.16, 0), p(a + w * 0.84, 0), p(a + w * 0.84, f[i]!), p(a + w * 0.16, f[i]!)]} stroke={C.a} fill={C.a} fillOpacity={0.3} />}
          <Seg a={p(a + w * 0.05, k.p[i]!)} b={p(a + w * 0.95, k.p[i]!)} stroke={C.b} width={2.5} dash="6 4" />
        </g>; })}
        <Seg a={p(0, 0)} b={p(10, 0)} stroke={C.muted} width={1.5} />
        {k.names.map((t, i) => <Label key={`t${t}`} at={p((i + 0.5) * w, 0)} text={t} anchor="middle" dx={0} dy={20} size={16} />)}
      </Plot>}>
      <Readout lines={[
        n ? `$${n}$ ${k.what}` : 'עדיין לא הטלתם.',
        n > 0 && `התוצאה הנפוצה עד עכשיו: **${k.names[best]}**, $${pct(f[best]!)}$ מההטלות`,
        n > 0 && `הפער הגדול ביותר בין עמודה לקו: $${pct(gap)}$`,
      ]} />
      <Controls>
        <Row k="roll" label="הטילו"><Btn onClick={() => roll(1)}>$1$</Btn><Btn onClick={() => roll(10)}>$10$</Btn><Btn onClick={() => roll(100)}>$100$</Btn><Btn onClick={() => roll(1000)}>$1000$</Btn><Btn onClick={() => setHits([])}>מההתחלה</Btn></Row>
        <Pick k="kind" label="מה מטילים" options={[['coin', 'מטבע'], ['die', 'קובייה'], ['sum', 'סכום של שתיים'], ['secret', 'קובייה לא מוכרת']] as const} value={kind} onChange={(v) => { setKind(v); setHits([]); }} />
      </Controls>
      <Tasks items={[
        { ask: 'הטילו קובייה $10$ פעמים. האם כל תוצאה יצאה אותו מספר פעמים? המשיכו עד $1000$ הטלות לפחות.', ok: kind === 'die' && n >= 1000, why: 'אחרי $10$ הטלות העמודות קופצות. אחרי $1000$ הן כמעט באותו גובה. ההסתברות לא מבטיחה כלום על הטלה אחת, והיא מתארת היטב הרבה הטלות.' },
        { ask: 'הטילו שתי קוביות לפחות $1000$ פעמים וחברו. איזה סכום הכי נפוץ?', ok: kind === 'sum' && n >= 1000, why: 'הסכום $7$. שש תוצאות נותנות אותו: $1+6$, $2+5$, $3+4$, וגם בסדר ההפוך. לסכום $2$ יש רק דרך אחת.' },
        { ask: 'הקובייה הלא מוכרת: כמה הטלות צריך כדי להשתכנע שהיא לא הוגנת? הטילו לפחות $1000$.', ok: kind === 'secret' && n >= 1000, why: 'התוצאה $6$ מתייצבת סביב $30\\%$ במקום $16.7\\%$. עשר הטלות לא מספיקות כדי לדעת. אלף כן.' },
      ]} />
    </Sim>
  );
}
