import { guided, polar } from '../../types';
import { arrow, circle, dot, miss, near, ngon, no, ok, pair, param, plane, sub, text, tile, why, wrong } from '../kit';
const r = String.raw;

export default guided({
  goal: 'לחשב עם שורשי יחידה כחזקות של מספר אחד',
  minutes: 7,
  steps: [
    {
      kind: 'manipulate', title: 'איפה נוחתת החזקה', text: r`$\omega=\text{cis}\,45^\circ$, והחץ מראה את $\omega^m$. מצאו $m$ **גדול מ־**$8$ שעבורו $\omega^m=\omega^3$.`,
      widget: {
        ...plane(1.5, 'שמונת שורשי היחידה מסדר 8, ונקודה שמתקדמת עליהם'),
        params: [param('m', r`$m$`, 1, 16, 1, 1)],
        draw: ({ m }) => [circle(), ...ngon(8, 1, 0), arrow([0, 0], polar(1, 45 * m), 'b'), dot(polar(1, 45 * m), 'b'), text(polar(1.25, 135), '3', 'c')],
      },
      goal: ({ m }) => m === 11, solution: { m: 11 },
      near: [near(({ m }) => m === 3, r`זו $\omega^3$ עצמה. חפשו עוד חזקה באותו מקום.`), near(({ m }) => m < 9, r`עוד לא התחלתם סיבוב שני.`), near(({ m }) => m === 10 || m === 12, 'צעד אחד ליד.'), near(() => true, r`המקום הנכון מסומן ב־$3$.`)],
      help: { nudge: r`אחרי כמה צעדים חוזרים לאותו קודקוד?`, sub: sub(r`למה שווה $\omega^8$?`, ok('$1$', r`סיבוב שלם. לכן $\omega^{3+8}=\omega^3$.`), no(r`$\omega$`, r`זה $\omega^9$.`)), explain: r`$\omega^{11}=\omega^8\cdot\omega^3=\omega^3$.` },
      done: r`רק השארית בחלוקה ב־$8$ חשובה. זה כמו החזקות של $i$, שם מחלקים ב־$4$.`,
    },
    {
      kind: 'match', title: 'מורידים חזקות', text: r`$\omega=\text{cis}\,60^\circ$, ולכן $\omega^6=1$. התאימו.`,
      pairs: [pair(r`$\omega^{20}$`, r`$\omega^2$`, r`$20=3\cdot6+2$.`), pair(r`$\omega^{33}$`, r`$-1$`, r`$33=5\cdot6+3$, ו־$3\cdot60^\circ=180^\circ$.`), pair(r`$\omega^{-1}$`, r`$\overline\omega$`, r`צעד אחד אחורה הוא $-60^\circ$, השיקוף של $\omega$.`), pair(r`$\omega^{42}$`, r`$1$`, r`$42=7\cdot6$.`)],
      help: { nudge: r`מצאו את השארית בחלוקה ב־$6$.`, explain: r`שאריות: $2$, $3$, $-1$, $0$.` },
      done: r`$\overline\omega=\frac1\omega=\omega^5$. שלושה שמות לאותה נקודה.`,
    },
    {
      kind: 'blanks', title: 'פתרון אחד מביא את כולם', text: r`$3+2i$ הוא אחד מפתרונות $z^4=w$. מצאו את האחרים, נגד כיוון השעון.`,
      lines: [r`כל פעם כופלים ב־$[[1]]$`, r`$3+2i\ \to\ [[2]]$`, r`$\to\ [[3]]\ \to\ 2-3i$`],
      blanks: [
        tile('i', [r`\text{cis}\,45^\circ`, r`ארבעה פתרונות, ולכן צעד של $360^\circ:4$.`], ['-1', r`זו קפיצה של חצי סיבוב. היא מדלגת על פתרון.`]),
        tile('-2+3i', ['-3+2i', r`זה שיקוף. $i(3+2i)=3i+2i^2$.`], ['2+3i', r`$2i\cdot i=-2$.`]),
        tile('-3-2i', ['3-2i', r`זה הצמוד. שני צעדים הם חצי סיבוב.`], ['-3+2i', r`כפלו שוב ב־$i$: שני הסימנים מתהפכים.`]),
      ],
      help: { nudge: r`מהו $\omega$ כש־$n=4$?`, explain: r`$i(3+2i)=-2+3i$, ואז $i(-2+3i)=-3-2i$.` },
      done: r`לא חישבנו לא את $w$ ולא את הזווית של $3+2i$. סיבוב של $90^\circ$ הספיק.`,
    },
    {
      kind: 'input', title: 'ומהו w', text: r`עדיין $3+2i$ פותר את $z^4=w$. חשבו את $w$.`,
      before: 'w=', answer: { kind: 'complex', re: -119, im: 120, display: '-119+120i' },
      wrong: [miss([5, 12], r`זה $(3+2i)^2$. עוד ריבוע אחד.`), miss([169, 0], r`זה $|z|^4$. $w$ אינו ממשי.`), miss([169, 120], r`$i^2=-1$: $\ 25-144$.`), miss([-119, 60], r`בריבוע יש מכפלה **כפולה**: $2\cdot5\cdot12$.`), miss([81, 16], r`חזקה של סכום אינה סכום חזקות.`)],
      help: { nudge: r`חזקה רביעית היא ריבוע של ריבוע.`, sub: sub(r`למה שווה $(3+2i)^2$?`, ok('$5+12i$', r`עכשיו $(5+12i)^2$.`), no('$13+12i$', r`$(2i)^2=-4$.`)), explain: r`$$\begin{aligned}(5+12i)^2&=25-144+120i\\&=-119+120i\end{aligned}$$` },
      done: r`$|w|=169=13^2$, ואכן $|3+2i|^4=(\sqrt{13})^4$.`,
    },
    {
      kind: 'manipulate', title: 'מתי הסכום מתאפס', text: r`$\omega=\text{cis}\frac{360^\circ}n$. מחברים את החיצים $1,\omega,\omega^2$ זה אחרי זה. מצאו $n$ שעבורו חוזרים לראשית.`,
      widget: {
        ...plane(3.2, 'שלושה חצים באורך 1 מחוברים זה אחרי זה'),
        params: [param('n', r`$n$`, 3, 10, 1, 6)],
        draw: ({ n }) => { const p = [0, 1, 2].map((k) => polar(1, (360 * k) / n)), s1 = p[0], s2: [number, number] = [s1[0] + p[1][0], s1[1] + p[1][1]], s3: [number, number] = [s2[0] + p[2][0], s2[1] + p[2][1]]; return [arrow([0, 0], s1, 'a'), arrow(s1, s2, 'b'), arrow(s2, s3, 'c'), dot(s3, 'fg')]; },
      },
      goal: ({ n }) => n === 3, solution: { n: 3 },
      near: [near(({ n }) => n === 4, r`$1+i-1=i$. עוד לא.`), near(() => true, r`החצים עוד לא נסגרים. מה צריכה להיות הפנייה כדי ששלושה חצים שווים ייסגרו?`)],
      help: { nudge: r`שלושה חצים שווים שנסגרים יוצרים משולש שווה צלעות.`, sub: sub(r`בכמה מעלות פונים בכל קודקוד?`, ok(r`$120^\circ$`, r`שלוש פניות שוות משלימות סיבוב.`), no(r`$60^\circ$`, r`זו הזווית הפנימית. הפנייה היא המשלימה שלה.`)), explain: r`$\frac{360^\circ}n=120^\circ$, ולכן $n=3$.` },
      done: r`$1+\omega+\omega^2=0$ נכון רק כש־$\omega^3=1$ ו־$\omega\ne1$. ל־$n$ אחר צריך לחבר את כל $n$ השורשים.`,
    },
    {
      kind: 'order', title: 'ביטוי עם שורש שלישי', text: r`$\omega^3=1$, $\omega\ne1$. סדרו את חישוב $(1-\omega+\omega^2)^5$.`,
      lines: [
        why(r`$1+\omega^2=-\omega$`, r`הצעד הראשון הוא להפוך סכום לאיבר אחד, לפי $1+\omega+\omega^2=0$.`),
        why(r`$1-\omega+\omega^2=-2\omega$`, r`מציבים בבסיס את מה שמצאנו.`),
        why(r`$(-2\omega)^5=-32\omega^5$`, 'עכשיו הבסיס הוא איבר אחד, ומותר להעלות בחזקה.'),
        why(r`$\omega^5=\omega^2$`, r`מורידים $3$ מהמעריך שהתקבל.`),
        why(r`התוצאה: $-32\omega^2$`, 'הרכבה אחרונה.'),
      ],
      help: { nudge: r`לפני שמעלים בחזקה, איך הופכים את הבסיס לאיבר אחד?`, explain: r`$-\omega-\omega=-2\omega$, ואז $(-2)^5\omega^5=-32\omega^2$.` },
      done: r`פתיחת סוגריים בחזקה חמישית הייתה ארוכה בהרבה.`,
    },
    {
      kind: 'find', title: 'זהות במקום הלא נכון', text: r`$\omega=\text{cis}\,90^\circ$. תלמיד חישב את $1+\omega+\omega^2+\omega^3+\omega^4$:`,
      lines: [no(r`$\omega^4=1$`, 'ארבעה רבעי סיבוב.'), wrong(r`$1+\omega+\omega^2=0$`, r`זה שייך לשורש **שלישי**. כאן $1+i-1=i$.`), no(r`$\omega^3+\omega^4=\omega^3+1$`, r`הצבה של $\omega^4=1$.`), no(r`$\omega^3=-i$`, r`$270^\circ$.`)],
      help: { nudge: r`$\omega$ כאן הוא $i$. בדקו כל שורה עם $i$.`, explain: r`ארבעת הראשונים מסתכמים ל־$0$: $\ 1+i-1-i$. נשאר $\omega^4=1$, וזה הסכום.` },
      done: r`הסכום שמתאפס הוא של **כל** $n$ השורשים. כאן $n=4$, והמחובר החמישי נשאר.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`מה עושה כפל ב־$\omega$, ואיך משתמשים בו כדי למצוא פתרונות ולפשט ביטויים?`,
      points: [r`צעד אחד על המצולע, $\frac{360^\circ}n$`, r`$\omega^m$ לפי השארית בחלוקה ב־$n$`, r`סכום **כל** $n$ השורשים הוא אפס`],
      model: r`כפל ב־$\omega$ מקדם לקודקוד הבא. לכן מפתרון אחד של $z^n=w$ מקבלים את כל השאר, וחזקה של $\omega$ תלויה רק בשארית בחלוקה ב־$n$. סכום כל $n$ השורשים הוא אפס, ובשורש שלישי זה מאפשר להחליף סכום של שניים באיבר אחד.`,
    },
  ],
  takeaways: [r`$\omega=\text{cis}\frac{360^\circ}n$, $\ \omega^n=1$`, r`$n=3$: $\ 1+\omega+\omega^2=0$, $\ \omega^2=\overline\omega=\frac1\omega$`],
});
