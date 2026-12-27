import { guided, polar, type XY } from '../../types';
import { angle, arrow, dot, miss, near, no, ok, param, plane, sub, tile, why, wrong } from '../kit';
const r = String.raw;
const B: XY = polar(3, 20), c: XY = [1, 1];

export default guided({
  goal: 'לסובב בכל זווית סביב כל נקודה, ולמצוא את שני המשולשים שווי הצלעות על קטע נתון',
  minutes: 7,
  steps: [
    {
      kind: 'manipulate', title: 'משולש שווה צלעות', text: r`$B=3\,\text{cis}\,20^\circ$. גררו את $C$ כך שהמשולש $0,B,C$ יהיה **שווה צלעות**.`,
      widget: {
        ...plane(4.2, 'משולש שקודקודיו הראשית, B קבוע ו־C שאפשר לגרור'),
        params: [param('m', r`$|C|$`, 0.5, 4, 0.5, 2), angle('t', r`$\arg C$`, 0, 350, 10, 110)],
        drag: [{ name: 'C', label: 'C', r: 'm', deg: 't' }],
        draw: ({ m, t }) => [{ m: 'poly', pts: [[0, 0], B, polar(m, t)], close: true, fill: true, color: 'a' }, dot(B, 'a', 'B')],
      },
      goal: ({ m, t }) => m === 3 && (t === 80 || t === 320), solution: { m: 3, t: 80 },
      near: [near(({ m, t }) => m !== 3 && (t === 80 || t === 320), r`הזווית בראשית $60^\circ$. עכשיו האורך: כמו $OB$.`), near(({ t }) => t === 60, r`$60^\circ$ נמדדת מ־$B$, לא מהציר הממשי. $B$ כבר בזווית $20^\circ$.`), near(({ m, t }) => m === 3 && (t === 110 || t === 290), r`זו זווית ישרה בראשית. צריך פחות.`), near(({ m }) => m === 3, r`$OC=OB$, ולכן המשולש שווה שוקיים. חסרה הזווית הנכונה.`)],
      help: { nudge: r`איזו זווית יש בין שתי צלעות במשולש שווה צלעות?`, sub: sub(r`$B$ בזווית $20^\circ$. באיזו זווית נמצא חץ שמסובב ממנו ב־$60^\circ$ נגד השעון?`, ok(r`$80^\circ$`, r`והצד השני: $20^\circ-60^\circ=-40^\circ$.`), no(r`$60^\circ$`, r`הסיבוב מתחיל מ־$B$, לא מהציר.`)), explain: r`$C=3\,\text{cis}(20^\circ\pm60^\circ)$: $\ 3\,\text{cis}\,80^\circ$ או $3\,\text{cis}\,320^\circ$.` },
      done: r`החץ $OC$ הוא $OB$ אחרי סיבוב של $60^\circ$: $C=B\cdot\text{cis}\,60^\circ$. לצד השני: $\text{cis}(-60^\circ)$. יש **שני** פתרונות.`,
    },
    {
      kind: 'blanks', title: 'אותו סיבוב באלגברה', text: r`הפעם $B=4i$. מצאו את $C$ שמתקבל בסיבוב של $60^\circ$ נגד כיוון השעון.`,
      lines: [r`$\text{cis}\,60^\circ=[[1]]$`, r`$4i\cdot\frac12=[[2]]$`, r`$C=4i\cdot\text{cis}\,60^\circ=[[3]]$`],
      blanks: [
        tile(r`\frac12+\frac{\sqrt3}2i`, [r`\frac{\sqrt3}2+\frac12i`, r`זה $\text{cis}\,30^\circ$. $\cos60^\circ=\frac12$.`], [r`\frac12-\frac{\sqrt3}2i`, r`זה $\text{cis}(-60^\circ)$, סיבוב עם השעון.`]),
        tile('2i', ['2', r`ה־$i$ לא נעלם. $\frac12$ רק מקצר.`]),
        tile(r`-2\sqrt3+2i`, [r`2\sqrt3+2i`, r`$4i\cdot\frac{\sqrt3}2i=2\sqrt3\,i^2$. מה הסימן?`], [r`-2+2\sqrt3\,i`, r`החלק המדומה הגיע מ־$4i\cdot\frac12$.`]),
      ],
      help: { nudge: r`$B$ פונה למעלה. אחרי $60^\circ$ נגד השעון החץ צריך לפנות שמאלה.`, explain: r`$4i\left(\frac12+\frac{\sqrt3}2i\right)=2i-2\sqrt3$.` },
      done: r`$|C|=\sqrt{12+4}=4$. האורך נשמר, כי $|\text{cis}\,60^\circ|=1$.`,
    },
    {
      kind: 'input', title: 'והקודקוד השני', text: r`עדיין $B=4i$. מצאו את הקודקוד האפשרי השני של משולש שווה צלעות $0,B,C$.`,
      before: 'C_2=', answer: { kind: 'complex', re: 2 * Math.sqrt(3), im: 2, display: '2sqrt(3)+2i' },
      wrong: [miss([-2 * Math.sqrt(3), 2], r`זה הראשון. עכשיו סובבו עם כיוון השעון.`), miss([-2 * Math.sqrt(3), -2], r`זה הנגדי של התשובה, מתחת לציר. הקודקודים סימטריים ביחס לישר $OB$.`), miss([2 * Math.sqrt(3), -2], r`שיקפתם את הראשון דרך הראשית. הקודקוד השני הוא שיקוף ביחס לישר $OB$.`)],
      help: { nudge: r`כפלו ב־$\text{cis}(-60^\circ)$.`, sub: sub(r`מהו $\text{cis}(-60^\circ)$?`, ok(r`$\frac12-\frac{\sqrt3}2i$`, r`הצמוד של $\text{cis}\,60^\circ$.`), no(r`$-\frac12-\frac{\sqrt3}2i$`, r`זה $\text{cis}\,240^\circ$, חצי סיבוב מ־$60^\circ$.`)), explain: r`$4i\left(\frac12-\frac{\sqrt3}2i\right)=2\sqrt3+2i$.` },
      done: r`$\pm2\sqrt3+2i$: שני הקודקודים סימטריים ביחס לישר $OB$, שכאן הוא הציר המדומה.`,
    },
    {
      kind: 'manipulate', title: 'מרכז אחר', text: r`$z$ מסתובב סביב $c=1+i$. סובבו אותו מהמקום ההתחלתי, הנקודה הבהירה, ב־$120^\circ$ **נגד** כיוון השעון.`,
      widget: {
        ...plane(4, 'מעגל סביב c, נקודת ההתחלה בזווית 30 ביחס ל־c, ונקודה z שנעה על המעגל'),
        params: [angle('t', r`הזווית של החץ $cz$`, 0, 350, 10, 30)],
        drag: [{ name: 'z', label: 'z', r: 2, deg: 't', around: c }],
        draw: ({ t }) => { const at = (d: number): XY => { const p = polar(2, d); return [c[0] + p[0], c[1] + p[1]]; }; return [{ m: 'ring', at: c, r: 2, dash: true }, dot(c, 'fg', 'c'), arrow(c, at(30), 'muted', true), dot(at(30), 'muted'), arrow(c, at(t), 'b')]; },
      },
      goal: ({ t }) => t === 150, solution: { t: 150 },
      near: [near(({ t }) => t === 120, r`$120^\circ$ הוא גודל הסיבוב. החץ התחיל ב־$30^\circ$.`), near(({ t }) => t === 270, r`סיבוב של $120^\circ$, אבל עם כיוון השעון.`), near(({ t }) => t === 90, r`חיסרתם $30^\circ$ מ־$120^\circ$. החץ התחיל ב־$30^\circ$ והסתובב עוד, ולכן מוסיפים.`)],
      help: { nudge: r`החץ מתחיל בזווית $30^\circ$ ביחס ל־$c$.`, sub: sub(r`$30^\circ$ ועוד סיבוב של $120^\circ$:`, ok(r`$150^\circ$`, r`זו הזווית החדשה של החץ.`), no(r`$120^\circ$`, r`זו רק התוספת.`)), explain: r`$30^\circ+120^\circ=150^\circ$.` },
      done: r`מסתובב רק החץ $z-c$. לכן $z'=c+(z-c)\,\text{cis}\,120^\circ$.`,
    },
    {
      kind: 'order', title: 'קטע שלא יוצא מהראשית', text: r`$A=-1$, $B=5$. מצאו $C$ כך ש־$ABC$ שווה צלעות ו־$\text{Im}(C)<0$.`,
      lines: [
        why(r`$B-A=6$`, 'מסובבים חץ, ולכן קודם רושמים אותו.'), why(r`$\begin{aligned}&6\,\text{cis}(\pm60^\circ)\\&=3\pm3\sqrt3\,i\end{aligned}$`, r`החץ $AC$ הוא החץ $AB$ אחרי סיבוב.`),
        why(r`מוסיפים את $A$: $\ C=2\pm3\sqrt3\,i$`, r`חץ הופך לנקודה רק אחרי שמוסיפים את $A$.`), why(r`$\text{Im}(C)<0$, ולכן $C=2-3\sqrt3\,i$`, 'פוסלים רק אחרי ששני הפתרונות רשומים.'),
      ],
      help: { nudge: r`חץ, סיבוב, חזרה ל־$A$, בחירה.`, explain: r`החץ $6$ הופך ל־$3\pm3\sqrt3\,i$. מוסיפים $A=-1$ ומקבלים $2\pm3\sqrt3\,i$, והנתון בוחר $2-3\sqrt3\,i$.` },
      done: r`בדיקה: $\text{Re}(C)=2$ הוא האמצע של $A$ ו־$B$, כמו שצריך במשולש שווה צלעות.`,
    },
    {
      kind: 'choice', title: 'המרכז בראשית', text: r`משולש שווה צלעות, **שמרכזו בראשית**. אחד מקודקודיו הוא $2\,\text{cis}\,10^\circ$. מהם השניים האחרים?`,
      options: [ok(r`$2\,\text{cis}\,130^\circ$, $\ 2\,\text{cis}\,250^\circ$`, r`סיבוב שלם מחולק לשלושה.`), no(r`$2\,\text{cis}\,70^\circ$, $\ 2\,\text{cis}\,130^\circ$`, r`$60^\circ$ היא זווית של המשולש. מהמרכז רואים כל צלע בזווית אחרת.`), no(r`$2\,\text{cis}\,100^\circ$, $\ 2\,\text{cis}\,190^\circ$`, r`קפיצות של $90^\circ$ מתאימות לריבוע.`), no(r`$2\,\text{cis}\,70^\circ$, $\ 2\,\text{cis}\,310^\circ$`, r`אלה הקודקודים של שני משולשים שהראשית היא **קודקוד** שלהם.`)],
      help: { nudge: r`שלושה קודקודים מחלקים את $360^\circ$ סביב המרכז.`, explain: r`$360^\circ:3=120^\circ$: $\ 10^\circ,130^\circ,250^\circ$.` },
      done: r`הראשית כקודקוד: $60^\circ$. הראשית כמרכז: $120^\circ$. קראו בשאלה מה מהשניים.`,
    },
    {
      kind: 'find', title: 'מה סובבנו?', text: r`$A=1$, $B=3$, ומחפשים $C$ מעל הציר כך ש־$ABC$ שווה צלעות:`,
      lines: [no(r`כופלים ב־$\text{cis}\,60^\circ=\frac12+\frac{\sqrt3}2i$`, r`מעל הציר, כלומר נגד כיוון השעון. תקין.`), wrong(r`$C=B\cdot\text{cis}\,60^\circ$`, r`כך $B$ מסתובב סביב הראשית. צריך לסובב את החץ $B-A$.`), no(r`$C=\frac32+\frac{3\sqrt3}2i$`, 'ההצבה והכפל נכונים.')],
      help: { nudge: r`חשבו את $|C-A|$ ואת $|B-A|$. האם הם שווים?`, explain: r`$$\begin{aligned}C&=A+(B-A)\,\text{cis}\,60^\circ\\&=1+2\left(\frac12+\frac{\sqrt3}2i\right)\\&=2+\sqrt3\,i\end{aligned}$$` },
      done: r`$C=2+\sqrt3\,i$. סימן מוקדם לטעות: $\text{Re}(C)$ חייב להיות $2$, באמצע בין $1$ ל־$3$.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`נתונות שתי נקודות $A$ ו־$B$. איך מוצאים $C$ שישלים אותן למשולש שווה צלעות, וכמה תשובות יש?`,
      points: [r`מסובבים את החץ $B-A$ ב־$60^\circ$ וב־$-60^\circ$`, r`מוסיפים את $A$`, 'שתי תשובות, אלא אם נתון נוסף פוסל'],
      model: r`לוקחים את החץ $B-A$ וכופלים ב־$\text{cis}\,60^\circ$ וגם ב־$\text{cis}(-60^\circ)$. האורך לא משתנה, ולכן שלוש הצלעות שוות. מוסיפים את $A$ כדי לחזור לנקודה. יש משולש אחד בכל צד של הקטע, ורק נתון נוסף בוחר ביניהם.`,
    },
  ],
  takeaways: [r`$z'=c+(z-c)\,\text{cis}\,\alpha$`, r`משולש שווה צלעות על $AB$: $\ C=A+(B-A)\,\text{cis}(\pm60^\circ)$.`],
});
