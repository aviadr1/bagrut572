import { useState } from 'react';
import { C, Handle, Label, Plot, Poly, Seg, px, usePlot } from '../../../lib/plot/Plot';
import { Btn, Check, Controls, Readout, Row, Sim, Tasks, type Task } from '../../../lib/plot/ui';
import { clamp, eq, fmt, p, snap } from '../../../lib/plot/math';
import type { Embed } from '../../../lib/plot/embed';
import { mean, median, sd } from '../../../data/topics/g10-statistics/marks';

/** A balance point under the line: a small triangle with its tip on the line. */
function Tip({ x, color }: { x: number; color: string }) {
  const { X, Y } = usePlot(); const a = px(X(x)), b = px(Y(0));
  return <polygon points={`${a},${b + 2} ${a - 8},${b + 16} ${a + 8},${b + 16}`} fill={color} />;
}
/** Data points on a number line. Drag one and watch the measures. show="center": mean and median. show="spread": mean, range and standard deviation. */
export default function DataLine({ initial = [2, 4, 5, 6, 8], from = 0, to = 10, show = 'all', ...embed }: { initial?: number[]; from?: number; to?: number; show?: 'center' | 'spread' | 'all' } & Embed) {
  const [v, setV] = useState(initial); const [marks, setMarks] = useState(true);
  const m = mean(v), md = median(v), s = sd(v), r = Math.max(...v) - Math.min(...v), sorted = [...v].sort((a, b) => a - b), mid = show !== 'spread', wide = show !== 'center', L = to - from;
  const put = (i: number, x: number) => setV(v.map((q, k) => (k === i ? snap(clamp(x, from, to), 1) : q)));
  const height = v.map((q, i) => v.slice(0, i).filter((o) => o === q).length); // equal values stand on each other
  const tasks: Task[] = [
    ...(mid ? [
      { ask: 'הזיזו נקודה אחת כך שהממוצע ישתנה והחציון יישאר במקומו.', ok: Math.abs(m - mean(initial)) > 1e-9 && md === median(initial), why: 'החציון תלוי רק במי שעומד באמצע. הממוצע משתנה בכל תזוזה של נקודה אחת, כי הסכום משתנה.' },
      { ask: 'סדרו את הנקודות כך שהממוצע יהיה גדול מהחציון ב־$1$ לפחות.', ok: m - md >= 1 - 1e-9, why: 'ערך רחוק מימין מושך אליו את הממוצע, ולא את החציון.' }] : []),
    ...(wide ? [
      { ask: 'הביאו את סטיית התקן ל־$0$.', ok: s < 1e-9, why: 'סטיית תקן $0$ פירושה שכל הערכים שווים. אין דרך אחרת.' },
      { ask: 'הגיעו לסטיית תקן של $4$ לפחות.', ok: s >= 4, why: 'רק כשהנקודות נחלקות בין שני הקצוות הן רחוקות מהממוצע, כולן יחד.' }] : []),
  ];
  return (
    <Sim name="DataLine" title="נתונים על ציר, ומה שהמדדים אומרים עליהם" embed={embed}
      ask={show === 'spread' ? 'גררו נקודות. מתי הפס סביב הממוצע מתרחב?' : 'גררו נקודה אחת רחוק. מי זז איתה, הממוצע או החציון?'}
      stage={<Plot x={[from - L * 0.09, to + L * 0.09]} y={[-3, 4.9]} aspect={0.64} axes={false} grid={false} label={`${v.length} נתונים: ${sorted.join(', ')}. ממוצע ${fmt(m)}, חציון ${fmt(md)}, סטיית תקן ${fmt(s)}`}>
        {marks && wide && <Poly close pts={[p(m - s, 0), p(m + s, 0), p(m + s, 4.4), p(m - s, 4.4)]} stroke={C.c} fill={C.c} fillOpacity={0.12} width={1.25} />}
        <Seg a={p(from - L * 0.05, 0)} b={p(to + L * 0.05, 0)} stroke={C.axis} width={1.5} />
        {Array.from({ length: L + 1 }, (_, i) => from + i).filter((k) => L <= 12 || k % 2 === 0).map((k) => <g key={k}><Seg a={p(k, 0)} b={p(k, 0.12)} stroke={C.axis} width={1.25} /><Label at={p(k, -1.15)} text={String(k)} anchor="middle" dx={0} dy={0} size={15} fill={C.muted} /></g>)}
        {marks && <Tip x={m} color={C.b} />}
        {marks && <Label at={p(m, -1.95)} text="ממוצע" anchor="middle" dx={0} dy={0} size={15} fill={C.b} />}
        {marks && mid && <><Seg a={p(md, 0)} b={p(md, 4.2)} stroke={C.d} width={2} dash="5 4" /><Label at={p(md, -2.75)} text="חציון" anchor="middle" dx={0} dy={0} size={15} fill={C.d} /></>}
        {v.map((q, i) => <Handle key={i} k="point" name={`נתון ${i + 1}`} at={p(q, 0.55 + height[i] * 0.72)} color={C.a} r={7} step={1} valueText={String(q)} onMove={(z) => put(i, z.x)} onArrow={(dx, dy) => put(i, q + dx + dy)} />)}
      </Plot>}>
      <Controls>
        <Row k="n"><Btn onClick={() => v.length < 9 && setV([...v, Math.round((from + to) / 2)])}>עוד נתון</Btn><Btn onClick={() => v.length > 3 && setV(v.slice(0, -1))}>פחות נתון</Btn><Btn onClick={() => setV(initial)}>מההתחלה</Btn></Row>
        <Check k="marks" label="להראות את המדדים בציור" on={marks} set={setMarks} />
      </Controls>
      <Readout lines={[
        `לפי הסדר: $${sorted.join(',\\ ')}$`,
        `ממוצע: $\\bar x${eq(m)}$`,
        mid && `חציון: $${fmt(md)}$`,
        wide && `טווח: $${fmt(r)}$`,
        wide && `סטיית תקן: $S${eq(s)}$`,
      ]} />
      <Tasks items={tasks} />
    </Sim>
  );
}
