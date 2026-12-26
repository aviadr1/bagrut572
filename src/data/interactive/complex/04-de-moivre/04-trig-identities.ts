import { guided, polar } from '../../types';
import { angle, arrow, circle, dot, line, miss, near, no, ok, plane, sub, tile, why, wrong } from '../kit';
const r = String.raw;
const two = (v: number) => Math.round(v * 100) / 100 || 0;

export default guided({
  goal: 'לפתח זהות טריגונומטרית מחזקה, ולחשב בעזרת הסכום של מספר והופכי שלו',
  minutes: 8,
  steps: [
    {
      kind: 'manipulate', title: 'מחברים להופכי', text: r`$z$ על מעגל היחידה, ו־$\frac1z$ הוא השיקוף שלו. גררו את $z$ בחצי העליון עד ש־$z+\frac1z=1$.`,
      widget: {
        ...plane(2.2, 'z על מעגל היחידה, ההופכי שלו מתחת לציר, והסכום שלהם על הציר הממשי'),
        params: [angle('t', r`$\theta$`, 0, 180, 5, 30)], drag: [{ name: 'z', r: 1, deg: 't', label: 'z' }],
        draw: ({ t }) => { const p = polar(1, t), q = polar(1, -t), s: [number, number] = [2 * p[0], 0]; return [circle(), arrow([0, 0], q, 'a'), dot(q, 'a', '1/z'), line(p, s), line(q, s), dot(s, 'c')]; },
        read: ({ t }) => [r`$z+\frac1z=${two(2 * Math.cos((t * Math.PI) / 180))}$`],
      },
      goal: ({ t }) => t === 60, solution: { t: 60 },
      near: [near(({ t }) => t === 0, r`כאן שני המספרים הם $1$, והסכום $2$.`), near(({ t }) => t === 120, r`הסכום $-1$. צריך את הצד החיובי.`), near(({ t }) => t === 90, r`כאן $i$ ו־$-i$ מתבטלים.`), near(({ t }) => t < 60, 'הסכום עדיין גדול מדי. העלו את הזווית.'), near(() => true, 'הסכום קטן מדי. הורידו את הזווית.')],
      help: { nudge: r`הגבהים מתבטלים. כמה תורם כל אחד לרוחב?`, sub: sub(r`אם $\cos\theta$ נספר פעמיים ויוצא $1$, כמה הוא $\cos\theta$?`, ok(r`$\frac12$`, r`ומכאן $\theta=60^\circ$.`), no('$1$', r`אז הסכום היה $2$.`)), explain: r`$2\cos\theta=1$, ולכן $\theta=60^\circ$.` },
      done: r`הסכום תמיד על הציר הממשי, במרחק $2\cos\theta$ מהראשית.`,
    },
    {
      kind: 'blanks', title: 'אותו דבר לכל חזקה', text: r`$|z|=1$ ו־$z+\frac1z=1$. מצאו את $z^4+\frac1{z^4}$ בלי לחשב את $z^4$.`,
      lines: [r`$z+\frac1z=[[1]]$, ולכן $\theta=\pm60^\circ$`, r`$z^4+\frac1{z^4}=[[2]]$`, r`הערך: $[[3]]$`],
      blanks: [
        tile(r`2\cos\theta`, [r`\cos\theta`, 'הרוחב נספר פעמיים, פעם מכל מספר.'], [r`2i\sin\theta`, r`זה ההפרש $z-\frac1z$.`]),
        tile(r`2\cos4\theta`, [r`(2\cos\theta)^4`, r`זו חזקה של הסכום. אנחנו צריכים סכום של חזקות.`], [r`8\cos\theta`, r`ה־$4$ שייך לזווית, ולא יוצא החוצה.`]),
        tile('-1', ['1', r`$1^4=1$ הוא $\left(z+\frac1z\right)^4$, ולא מה שביקשו.`], ['-2', r`$\cos240^\circ=-\frac12$, ולא $-1$.`]),
      ],
      help: { nudge: r`גם $z^4$ נמצא על מעגל היחידה. מהי הזווית שלו?`, explain: r`$2\cos240^\circ=2\cdot\left(-\frac12\right)=-1$.` },
      done: r`$z^n+\frac1{z^n}=2\cos n\theta$. הסימן של $\theta$ לא חשוב, כי קוסינוס זוגי.`,
    },
    {
      kind: 'input', title: 'סכום אחר', text: r`$|z|=1$ ו־$z+\frac1z=-\sqrt2$. חשבו את $z^4+\frac1{z^4}$.`,
      before: '', answer: { kind: 'number', value: -2, display: '-2' },
      wrong: [miss(4, r`$(-\sqrt2)^4=4$ הוא חזקה של הסכום. ובכל מקרה סכום כזה לא עובר את $2$.`), miss(2, r`$4\cdot135^\circ=540^\circ$. זה סיבוב וחצי.`), miss(-1, r`$\cos540^\circ=-1$, והסכום הוא פעמיים הקוסינוס.`), miss(-4 * Math.sqrt(2), r`כפל ב־$4$ חל על הזווית, לא על הסכום.`)],
      help: { nudge: r`מצאו קודם את $\theta$ מתוך $2\cos\theta=-\sqrt2$.`, sub: sub(r`מהי $\theta$?`, ok(r`$\pm135^\circ$`, r`$\cos135^\circ=-\frac{\sqrt2}2$. עכשיו כפלו ב־$4$.`), no(r`$\pm45^\circ$`, r`שם הקוסינוס חיובי.`)), explain: r`$$\begin{aligned}&2\cos(4\cdot135^\circ)\\&=2\cos540^\circ=-2\end{aligned}$$` },
      done: r`ערך של $-2$ אומר ש־$z^4=-1$: הוא וההופכי שלו באותה נקודה.`,
    },
    {
      kind: 'order', title: 'סינוס של זווית משולשת', text: r`$c=\cos\theta$, $s=\sin\theta$. סדרו את הפיתוח של $\sin3\theta$ בעזרת $s$ בלבד.`,
      lines: [
        why(r`$(c+is)^3=\text{cis}\,3\theta$`, 'הרעיון: לחשב אותו מספר בשתי דרכים.'),
        why(r`$\begin{aligned}=c^3&+3ic^2s\\&-3cs^2-is^3\end{aligned}$`, r`אחרי שבחרנו חזקה פותחים סוגריים. $i^2=-1$, $i^3=-i$.`),
        why(r`מדומה: $\sin3\theta=3c^2s-s^3$`, 'מחפשים סינוס, ולכן משווים חלקים מדומים.'),
        why(r`$=3(1-s^2)s-s^3$`, r`ביקשו רק $s$, אז מחליפים את $c^2$.`),
        why(r`$\sin3\theta=3s-4s^3$`, 'איסוף האיברים בסוף.'),
      ],
      help: { nudge: r`קודם שתי הדרכים, אחר כך השוואה, ורק אז $c^2=1-s^2$.`, explain: 'דה־מואבר, פתיחה, השוואת מדומים, החלפה, איסוף.' },
      done: r`בדיקה ב־$\theta=30^\circ$: $\ 3\cdot\frac12-4\cdot\frac18=1$, ואכן $\sin90^\circ=1$.`,
    },
    {
      kind: 'choice', title: 'חזקה רביעית', text: r`מהו $\cos4\theta$ לפי החלק הממשי של $(c+is)^4$?`,
      options: [ok(r`$c^4-6c^2s^2+s^4$`, r`$i^2=-1$ באמצע, ו־$i^4=1$ בסוף.`), no(r`$c^4-s^4$`, r`חסר האיבר האמצעי, זה עם שני $c$ ושני $s$.`), no(r`$4c^3s-4cs^3$`, r`זה החלק המדומה, כלומר $\sin4\theta$.`), no(r`$c^4+6c^2s^2+s^4$`, r`באיבר האמצעי מופיע $i^2$, והוא $-1$.`)],
      help: { nudge: r`מקדמי הבינום הם $1,4,6,4,1$. לאילו איברים יש $i$ בחזקה זוגית?`, explain: r`$$\begin{aligned}&c^4+6c^2(is)^2+(is)^4\\&=c^4-6c^2s^2+s^4\end{aligned}$$` },
      done: r`בדיקה ב־$45^\circ$: $\ \frac14-\frac64+\frac14=-1$, ואכן $\cos180^\circ=-1$.`,
    },
    {
      kind: 'find', title: 'ריבוע של סכום', text: r`$z=\text{cis}\,\theta$. תלמידה רצתה זהות ל־$\cos^2\theta$:`,
      lines: [no(r`$2\cos\theta=z+\frac1z$`, r`הזהות של הסכום, תקינה.`), wrong(r`$4\cos^2\theta=z^2+\frac1{z^2}$`, r`חסרה המכפלה הכפולה בריבוע של סכום.`), no(r`$z^2+\frac1{z^2}=2\cos2\theta$`, r`הזהות עבור $n=2$.`), no(r`לכן $2\cos^2\theta=\cos2\theta$`, r`חילוק ב־$2$ של מה שנכתב קודם.`)],
      help: { nudge: r`הציבו $\theta=0^\circ$ בשורה האחרונה. $2=1$? חפשו איפה פתחו סוגריים.`, explain: r`$\left(z+\frac1z\right)^2=z^2+2+\frac1{z^2}$, כי $z\cdot\frac1z=1$.` },
      done: r`עם ה־$2$: $\ 4\cos^2\theta=2\cos2\theta+2$, כלומר $\cos2\theta=2\cos^2\theta-1$.`,
    },
    {
      kind: 'input', title: 'משתמשים בזהות', text: r`$\sin\theta=\frac13$. מהו $\sin3\theta$?`,
      before: r`\sin3\theta=`, answer: { kind: 'number', value: 23 / 27, display: '23/27' },
      wrong: [miss(1, r`$3\cdot\frac13$: ה־$3$ שייך לזווית.`), miss(1 / 27, r`זה $\sin^3\theta$.`), miss(31 / 27, r`סינוס לא יכול לעבור את $1$. בדקו סימן בזהות.`), miss(-23 / 27, r`הסדר הוא $3s-4s^3$.`)],
      help: { nudge: r`הזהות שפיתחתם: $3s-4s^3$.`, sub: sub(r`כמה הוא $4s^3$ עבור $s=\frac13$?`, ok(r`$\frac4{27}$`, r`ו־$3s=1$.`), no(r`$\frac49$`, r`$\left(\frac13\right)^3=\frac1{27}$.`)), explain: r`$1-\frac4{27}=\frac{23}{27}$.` },
      done: r`לא היה צורך למצוא את $\theta$, וגם לא לדעת באיזה רביע היא.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`איך חישוב של מספר אחד בשתי דרכים נותן זהות, ומתי עדיף להשתמש ב־$z+\frac1z$?`,
      points: [r`$(c+is)^n$ בפתיחה מול $\text{cis}\,n\theta$`, 'קוסינוס מהממשי, סינוס מהמדומה', r`$z^n+\frac1{z^n}=2\cos n\theta$ כאשר $|z|=1$`],
      model: r`$(c+is)^n$ שווה ל־$\text{cis}\,n\theta$ לפי דה־מואבר, ואפשר גם לפתוח אותו. משווים ממשי לממשי ומקבלים $\cos n\theta$, ומדומה למדומה ומקבלים $\sin n\theta$. כשנתון $z+\frac1z$ ו־$|z|=1$, מוצאים ממנו את הזווית, ואז $z^n+\frac1{z^n}$ הוא פעמיים $\cos n\theta$.`,
    },
  ],
  takeaways: [r`$(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$, ומשווים חלקים.`, r`$|z|=1$: $\ z^n+\frac1{z^n}=2\cos n\theta$`],
});
