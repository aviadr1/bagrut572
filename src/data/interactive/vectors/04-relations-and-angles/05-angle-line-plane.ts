import { guided, polar, type Mark, type XY } from '../../types';
import { BOX_BACK, BOX_FRONT, box, figure, r, scene } from '../scene';

const O: XY = [0, 0];
const tilt = (g: number): Mark[] => {
  const p = polar(2.8, 90 - g);
  return [{ m: 'poly', pts: [[-2.6, -0.7], [2.2, -0.7], [3.2, 0.7], [-1.6, 0.7]], close: true, fill: true, color: 'muted' }, { m: 'arrow', a: O, b: [0, 2.6], color: 'd', width: 2.6 }, { m: 'text', at: [-0.3, 2.3], text: '\\u{n}', color: 'd' },
    ...(g > 0 ? [{ m: 'seg', a: O, b: [p[0], 0], color: 'c', width: 2.2, dash: true } as Mark, { m: 'arc', at: O, rpx: 38, from: 90 - g, to: 90, color: 'd' } as Mark] : []),
    ...(g < 90 && g > 0 ? [{ m: 'seg', a: p, b: [p[0], 0], color: 'muted', width: 1.2, dash: true } as Mark] : []), { m: 'arrow', a: O, b: p, color: 'a', width: 3 }, { m: 'dot', at: O, color: 'fg', r: 4 }];
};
const P = box(3, 4, 5), S = scene(P, 28, 16);
const solid = figure(S.frame("תיבה עם האלכסון AC' והצל שלו AC על הבסיס"), S.edges(BOX_BACK, { color: 'muted', dash: true, width: 1.2 }), S.edges(BOX_FRONT), S.face(['A', 'C', "C'"], 'c'), S.seg('A', "C'", { color: 'a' }), S.seg('A', 'C', { color: 'c' }), S.names("A B C D A' B' C' D'", "A-C A-C'"));

export default guided({
  goal: 'לחשב זווית בין ישר למישור בלי להתבלבל עם הנורמל',
  minutes: 7,
  steps: [
    {
      kind: 'manipulate', title: 'מה הנוסחה באמת מודדת?',
      text: r`הזווית של ישר עם מישור נמדדת אל **הצל** שלו, הקו המקווקו. המחוון קובע דווקא את הזווית עם הנורמל. כוונו כך שהזווית עם המישור תהיה $30^\circ$.`,
      widget: {
        label: 'מישור אופקי, נורמל שעומד עליו, וישר נטוי עם הצל שלו על המישור', x: [-3, 3.5], y: [-1.1, 3.1], aspect: 0.65, axes: false, grid: false,
        params: [{ id: 'g', label: 'זווית עם הנורמל', min: 0, max: 90, step: 10, init: 20, show: (v) => `${v}^\\circ` }],
        draw: ({ g }) => tilt(g),
      },
      goal: ({ g }) => g === 60, solution: { g: 60 },
      near: [
        { when: ({ g }) => g === 30, say: r`$30^\circ$ היא עכשיו הזווית עם הנורמל. כמה נשאר עד המישור?` },
        { when: ({ g }) => g < 60, say: r`הישר עדיין זקוף. ככל שהזווית עם הנורמל גדלה, הוא מתקרב למישור.` },
        { when: () => true, say: r`הישר כבר כמעט שוכב. הזווית עם המישור קטנה מ־$30^\circ$.` },
      ],
      help: { nudge: r`הנורמל והמישור יוצרים $90^\circ$, והישר מחלק אותם לשתי זוויות.`, sub: { ask: r`זווית עם הנורמל ועוד זווית עם המישור שוות ל?`, options: [{ text: r`$90^\circ$`, ok: true, say: r`כן, ולכן $90^\circ-30^\circ$.` }, { text: r`$180^\circ$`, say: r`הנורמל ניצב למישור, אז ביניהם רק $90^\circ$.` }] }, explain: r`$90^\circ-30^\circ=60^\circ$ עם הנורמל.` },
      done: r`המכפלה $~u\cdot~n$ נותנת את **קוסינוס** הזווית עם הנורמל. זה בדיוק **סינוס** הזווית עם המישור: $\sin\beta=\dfrac{|~u\cdot~n|}{|~u||~n|}$.`,
    },
    {
      kind: 'input', title: 'חישוב ראשון',
      text: r`כיוון הישר $(2,1,-2)$, והמישור $x+y+5=0$. מהי הזווית ביניהם, במעלות?`,
      before: r`\beta=`, answer: { kind: 'number', value: 45, display: '45' },
      wrong: [{ value: 13.6, say: r`בנורמל $(1,1,0)$ אין $z$. האורך שלו $\sqrt2$, והמכפלה $3$.` }, { value: 90, say: r`בדקו את החלוקה: $\frac{3}{3\sqrt2}$, לא $\frac33$.` }, { value: 0, say: r`המכפלה אינה אפס: $2+1+0=3$.` }],
      help: { nudge: r`הנורמל הוא $(1,1,0)$. $5$ לא נכנס לחישוב.`, sub: { ask: r`$\frac{3}{3\cdot\sqrt2}=?$`, options: [{ text: r`$\frac1{\sqrt2}$`, ok: true, say: r`כן. לאיזו זווית יש סינוס כזה?` }, { text: r`$\sqrt2$`, say: r`סינוס לא יכול להיות גדול מ־$1$.` }] }, explain: r`$\sin\beta=\frac1{\sqrt2}$, ולכן $\beta=45^\circ$.` },
      done: r`כאן גם הקוסינוס היה נותן $45^\circ$, במקרה. בשאלה הבאה ההבדל ייראה.`,
    },
    {
      kind: 'find', title: 'איפה נפלה הטעות?',
      text: r`כיוון $(1,2,2)$ ומישור $2x+y+2z=0$. תלמידה חישבה:`,
      lines: [
        { text: r`$(1,2,2)\cdot(2,1,2)=8$`, say: r`תקין: $2+2+4$.` },
        { text: r`האורכים: $3$ ו־$3$`, say: r`תקין: $\sqrt{1+4+4}$ בשניהם.` },
        { text: r`$\cos\beta=\frac89$, $\ \beta\approx27.3^\circ$`, wrong: true, say: r`$27.3^\circ$ היא הזווית עם הנורמל. לזווית עם המישור: $\sin\beta=\frac89$.` },
      ],
      help: { nudge: r`המכפלה הגדולה אומרת שהישר כמעט בכיוון הנורמל. אז הוא כמעט שוכב, או כמעט עומד?`, explain: r`$\sin\beta=\frac89$, ולכן $\beta\approx62.7^\circ$.` },
      done: r`$\beta\approx62.7^\circ$, ו־$27.3^\circ+62.7^\circ=90^\circ$. אם התבלבלתם, אפשר פשוט להשלים ל־$90^\circ$.`,
    },
    {
      kind: 'match', title: 'מצבי קיצון',
      text: r`אילו מצבים מתארים הערכים האלה של $\dfrac{|~u\cdot~n|}{|~u||~n|}$?`,
      pairs: [
        { left: '$0$', right: 'מקביל או מוכל', hint: r`הישר מאונך לנורמל. איפה הוא ביחס למישור?` },
        { left: '$1$', right: 'מאונך למישור', hint: r`הישר בכיוון הנורמל.` },
        { left: r`$\frac12$`, right: r`נטוי $30^\circ$ מהמישור`, hint: r`$\sin30^\circ=\frac12$.` },
        { left: r`$\frac{\sqrt3}2$`, right: r`נטוי $60^\circ$ מהמישור`, hint: r`$\sin60^\circ=\frac{\sqrt3}2$.` },
      ],
      help: { nudge: r`זה סינוס הזווית עם המישור.`, explain: r`$\sin0^\circ=0$, $\sin30^\circ=\frac12$, $\sin60^\circ=\frac{\sqrt3}2$, $\sin90^\circ=1$.` },
      done: r`ערך גדול פירושו ישר זקוף. זו בדיקת סבירות לכל תוצאה.`,
    },
    {
      kind: 'blanks', title: 'בגוף: אותו ישר, שני מישורים', figure: solid,
      text: r`תיבה עם $AB=3$, $AD=4$, $AA'=12$ (הציור אינו בקנה מידה). $@AC'=(3,4,12)$ ואורכו $13$.`,
      lines: [r`עם $ABCD$: $~n=(0,0,1)$, $\sin\beta=\frac{[[1]]}{13}$`, r`עם $ABB'A'$: $~n=[[2]]$`, r`$\sin\gamma=\frac{[[3]]}{13}$, $\ \gamma\approx17.9^\circ$`],
      blanks: [
        { answer: '12', others: [{ tex: '5', say: r`$5$ הוא אורך הצל $AC$. הוא מתאים לקוסינוס. המכפלה עם $(0,0,1)$ היא?` }, { tex: '19', say: r`$(3,4,12)\cdot(0,0,1)$: רק הרכיב השלישי נשאר.` }] },
        { answer: '(0,1,0)', others: [{ tex: '(1,0,0)', say: r`זה הכיוון של $AB$, והוא **בתוך** הפאה. מה מאונך לה?` }, { tex: '(1,0,1)', say: r`הפאה מכילה את הכיוונים $x$ ו־$z$. הנורמל מאונך לשניהם.` }] },
        { answer: '4', others: [{ tex: '3', say: r`הנורמל $(0,1,0)$ בוחר את הרכיב השני.` }, { tex: '12', say: r`זה היה במישור הבסיס. כאן הנורמל אחר.` }] },
      ],
      help: { nudge: r`נורמל לפאה הוא המקצוע שמאונך לה.`, explain: r`$AD\perp ABB'A'$, ולכן $~n=(0,1,0)$ והמכפלה $4$.` },
      done: r`עם הבסיס: $\beta\approx67.4^\circ$. אפשר גם דרך הצל: $\tan\beta=\frac{CC'}{AC}=\frac{12}5$, אותה זווית.`,
    },
    {
      kind: 'order', title: 'הדרך של הצל',
      text: r`לפעמים אין צורך בנורמל. סדרו את מציאת הזווית בין $AC'$ לבסיס לפי ההגדרה.`,
      lines: [
        { text: r`מורידים אנך מ־$C'$ לבסיס, אל $C$`, why: 'הצל נקבע לפי האנך, ולכן מתחילים ממנו.' },
        { text: r`הצל של $AC'$ הוא $AC$`, why: r`$A$ כבר במישור, ו־$C$ היא עקב האנך.` },
        { text: r`הזווית היא $\angle C'AC$`, why: 'זו הזווית בין הישר לצל שלו.' },
        { text: r`במשולש ישר זווית: $\tan=\frac{12}5$`, why: 'החישוב בא אחרי שזיהינו את המשולש.' },
      ],
      help: { nudge: 'אנך, צל, זווית, משולש.', explain: r`$C'C\perp$ הבסיס, הצל $AC=5$, ו־$\tan\angle C'AC=\frac{12}5$.` },
      done: 'כשהאנך למישור כבר מצויר בגוף, הדרך הזו קצרה. כשהוא לא, הנורמל בטוח יותר.',
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: 'למה בין ישר למישור מופיע סינוס, ולא קוסינוס?',
      points: [r`$~u\cdot~n$ מודד זווית עם הנורמל`, r`הזווית עם המישור משלימה ל־$90^\circ$`, 'ולכן קוסינוס של אחת הוא סינוס של השנייה'],
      model: r`המכפלה הסקלרית משווה את הישר לנורמל, ולא למישור. הנורמל מאונך למישור, ולכן הזווית עם המישור היא $90^\circ$ פחות הזווית עם הנורמל. קוסינוס של זווית הוא סינוס של המשלימה, ומכאן הסינוס בנוסחה.`,
    },
  ],
  takeaways: [r`$\sin\beta=\dfrac{|~u\cdot~n|}{|~u||~n|}$. קיבלתם את הזווית עם הנורמל? השלימו ל־$90^\circ$.`, 'הזווית נמדדת בין הישר לצל שלו על המישור.'],
});
