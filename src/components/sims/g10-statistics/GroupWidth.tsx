import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Check, Controls, Pick, Readout, Sim, Tasks } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import type { Embed } from '../../../lib/plot/embed';

/** Minutes on the way to school of 30 students (invented). */
export const WAY = [3, 5, 6, 8, 9, 11, 12, 12, 13, 14, 14, 15, 16, 17, 18, 21, 24, 28, 31, 33, 34, 36, 36, 37, 38, 39, 41, 43, 46, 52];
export const group = (values: number[], width: number, to: number) => Array.from({ length: to / width }, (_, i) => values.filter((v) => v >= i * width && v < (i + 1) * width).length);
const WIDTHS = [['5', '$5$'], ['10', '$10$'], ['20', '$20$'], ['30', '$30$']] as const;
type W = (typeof WIDTHS)[number][0];
/** The same 30 numbers in groups of different width. */
export default function GroupWidth({ initialWidth = 20, showValues = false, ...embed }: { initialWidth?: number; showValues?: boolean } & Embed) {
  const [w, setW] = useState(String(initialWidth) as W); const [raw, setRaw] = useState(showValues);
  const k = Number(w), f = group(WAY, k, 60), top = Math.max(...f), big = f.indexOf(top), holes = f.filter((v, i) => i > 0 && i < f.length - 1 && v < f[i - 1] && v < f[i + 1]).length;
  const h = Math.max(top, 6) * 1.18, low = -h * 0.17;
  return (
    <Sim name="GroupWidth" title="אותם נתונים, רוחב קבוצה אחר" embed={embed} ask="זמן הדרך לבית הספר של $30$ תלמידים, בדקות. מה מסתתר בקבוצות הרחבות?"
      stage={<Plot x={[-4, 64]} y={[low, h]} aspect={0.62} axes={false} grid={false} label={`היסטוגרמה ברוחב ${k} דקות. שכיחויות משמאל לימין: ${f.join(', ')}`}>
        {f.map((v, i) => (v > 0 ? <Poly key={i} close pts={[p(i * k, 0), p((i + 1) * k, 0), p((i + 1) * k, v), p(i * k, v)]} stroke={C.a} fill={C.a} fillOpacity={0.28} /> : null))}
        <Seg a={p(-1, 0)} b={p(61, 0)} stroke={C.axis} width={1.5} />
        {raw && WAY.map((v, i) => <Seg key={i} a={p(v, 0)} b={p(v, h * 0.05)} stroke={C.b} width={2} />)}
        {f.map((v, i) => <Label key={`n${i}`} at={p((i + 0.5) * k, v)} text={String(v)} anchor="middle" dx={0} dy={-7} size={15} fill={C.a} />)}
        {Array.from({ length: 7 }, (_, i) => <Label key={`t${i}`} at={p(i * 10, low * 0.75)} text={String(i * 10)} anchor="middle" dx={0} dy={0} size={15} fill={C.muted} />)}
      </Plot>}>
      <Controls>
        <Pick k="width" label="רוחב קבוצה בדקות" options={WIDTHS} value={w} onChange={setW} />
        <Check k="raw" label="לסמן כל תלמיד בקו קטן" on={raw} set={setRaw} />
      </Controls>
      <Readout lines={[
        `$${f.length}$ קבוצות, סכום השכיחויות $${f.length > 6 ? '' : `${f.join('+')}=`}${WAY.length}$`,
        `הקבוצה עם הכי הרבה תלמידים: מ־$${big * k}$ עד $${(big + 1) * k}$ דקות`,
      ]} />
      <Tasks items={[
        { ask: 'מצאו רוחב שבו רואים שיש שתי קבוצות של תלמידים: גרים קרוב וגרים רחוק.', ok: holes === 1 && k <= 10, why: 'ברוחב $10$ רואים שתי גבעות: מ־$10$ עד $20$ ומ־$30$ עד $40$ דקות, ועמק ביניהן. ברוחב $30$ נשארות רק שתי עמודות, והעמק נעלם.' },
        { ask: 'מצאו רוחב שמסתיר לגמרי את ההבדל בין התלמידים.', ok: k === 30, why: 'נשארו שתי עמודות. נשארה גם רק שאלה אחת שאפשר לענות עליה: כמה תלמידים צריכים פחות מחצי שעה.' },
      ]} />
    </Sim>
  );
}
