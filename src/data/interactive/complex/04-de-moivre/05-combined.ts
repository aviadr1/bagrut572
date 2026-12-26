import { guided, polar } from '../../types';
import { angle, circle, dot, gauss, miss, near, no, ok, param, plane, sub, tile, vec, why, wrong } from '../kit';
const r = String.raw;

export default guided({
  goal: 'לפתור שאלות שבהן מופיעים יחד חזקה, צמוד ומשולש',
  minutes: 8,
  steps: [
    {
      kind: 'manipulate', title: 'חזקה פוגשת צמוד', text: r`גררו את $z$ עד ש־$z^3$ ו־$\overline z$ מתלכדים. חפשו $z$ שאינו על הציר הממשי.`,
      widget: {
        ...plane(2.3, 'הנקודה z, הצמוד שלה והחזקה השלישית שלה'),
        params: [param('r', r`$|z|$`, 0.7, 1.3, 0.1, 1.2), angle('t', r`$\arg z$`, 0, 355, 5, 35)],
        drag: [{ name: 'z', r: 'r', deg: 't', label: 'z' }],
        draw: ({ r: m, t }) => [circle(), ...vec(polar(m, -t), 'a', '\\bar{z}'), ...vec(polar(m ** 3, 3 * t), 'c', 'z^3')],
      },
      goal: ({ r: m, t }) => Math.abs(m - 1) < 1e-9 && (t === 90 || t === 270), solution: { r: 1, t: 90 },
      near: [near(({ r: m, t }) => Math.abs(m - 1) < 1e-9 && t % 180 === 0, r`הם מתלכדים, אבל $z$ ממשי. יש עוד מקומות.`), near(({ t }) => t === 90 || t === 270, r`הכיוונים מתלכדים. עכשיו המרחקים: $r^3$ מול $r$.`), near(({ r: m }) => Math.abs(m - 1) < 1e-9, r`המרחקים שווים. סובבו עד שגם הכיוונים.`), near(() => true, r`שני תנאים נפרדים: אותו מרחק ואותו כיוון.`)],
      help: { nudge: r`מתי $r^3=r$? ומתי $3\theta$ ו־$-\theta$ באותו כיוון?`, sub: sub(r`$3\theta$ ו־$-\theta$ באותו כיוון. מהו $4\theta$?`, ok(r`כפולה של $360^\circ$`, r`לכן $\theta$ כפולה של $90^\circ$.`), no(r`$0^\circ$ בלבד`, r`הפרש של סיבוב שלם הוא אותו כיוון.`)), explain: r`$r=1$ ו־$4\theta=360^\circ k$. לא ממשי: $\theta=90^\circ$ או $270^\circ$.` },
      done: r`המרחק והכיוון נקבעו כל אחד לבדו. משוואה מרוכבת אחת היא שתי משוואות ממשיות.`,
    },
    {
      kind: 'blanks', title: 'מאחדים ביטוי', text: r`כתבו את $\dfrac{z^3}{\overline z}$ כמספר קוטבי אחד, עבור $z=r\,\text{cis}\,\theta$.`,
      lines: [r`$\overline z=r\,\text{cis}([[1]])$`, r`המודול: $r^3:r=[[2]]$`, r`הזווית: $[[3]]$`],
      blanks: [
        tile(r`-\theta`, [r`\theta+180^\circ`, r`זה $-z$. הצמוד הוא שיקוף בציר הממשי.`], [r`\theta`, r`זה $z$ עצמו.`]),
        tile('r^2', ['r^4', r`זה במכפלה $z^3\cdot\overline z$. כאן מחלקים.`], ['1', r`$r^3$ ו־$r$ אינם שווים.`]),
        tile(r`4\theta`, [r`2\theta`, r`$3\theta-(-\theta)$. שני מינוסים.`], [r`-3\theta`, 'בחילוק מחסירים זוויות.']),
      ],
      help: { nudge: r`בחילוק: מודולים מתחלקים, זוויות מתחסרות.`, explain: r`$\dfrac{r^3\,\text{cis}\,3\theta}{r\,\text{cis}(-\theta)}=r^2\,\text{cis}\,4\theta$.` },
      done: r`חילוק בצמוד **הגדיל** את הזווית. עכשיו אפשר להשוות לכל מספר.`,
    },
    {
      kind: 'input', title: 'פותרים ובוחרים', text: r`$\dfrac{z^3}{\overline z}=-8$, ו־$z$ ברביע השני. מהו $z$?`,
      before: 'z=', answer: { kind: 'complex', re: -2, im: 2, display: '-2+2i' },
      wrong: [miss([2, 2], r`זה הפתרון עם $k=0$. הוא ברביע הראשון.`), miss([-2, -2], r`פותר את המשוואה, אבל ברביע השלישי.`), miss([2, -2], r`פותר את המשוואה, אבל ברביע הרביעי.`), miss([-4 * Math.sqrt(2), 4 * Math.sqrt(2)], r`הכיוון נכון. $r^2=8$, ולא $r=8$.`)],
      help: { nudge: r`$r^2\,\text{cis}\,4\theta=8\,\text{cis}\,180^\circ$.`, sub: sub(r`מהם ערכי $\theta$?`, ok(r`$45^\circ+90^\circ k$`, r`ברביע השני: $135^\circ$.`), no(r`רק $45^\circ$`, r`גם $4\theta=180^\circ+360^\circ$ אפשרי.`)), explain: r`$r=2\sqrt2$ ו־$\theta=135^\circ$: $\ z=-2+2i$.` },
      done: r`ארבעה פתרונות, אחד בכל רביע. בלי ה־$+360^\circ k$ היה נשאר רק זה שברביע הראשון.`,
    },
    {
      kind: 'choice', title: 'כמה פתרונות', text: r`כמה פתרונות יש למשוואה $z^5\,\overline z=64$?`,
      options: [ok('$4$', r`$r=2$ ו־$4\theta=360^\circ k$: ארבעה כיוונים.`), no('$5$', r`המעריך של $z$ הוא $5$, אבל הזווית היא $5\theta-\theta$.`), no('$6$', r`המודולים מתחברים ל־$r^6$. הזוויות נותנות $4\theta$.`), no('$1$', r`$z=2$ הוא אחד מהם. לזווית יש עוד אפשרויות.`)],
      help: { nudge: r`אחדו את אגף שמאל למספר קוטבי אחד.`, explain: r`$r^6\,\text{cis}\,4\theta=64\,\text{cis}\,0^\circ$, ולכן $r=2$, $\theta=0^\circ,90^\circ,180^\circ,270^\circ$.` },
      done: r`הפתרונות: $\pm2$, $\pm2i$. מספר הפתרונות נקבע לפי המקדם של $\theta$.`,
    },
    {
      kind: 'order', title: 'המשולש של החזקות', text: r`$z=\sqrt3\,\text{cis}\,30^\circ$. סדרו הוכחה שהמשולש $0,z,z^2$ שווה שוקיים.`,
      figure: gauss(3.2, 'משולש שקודקודיו הראשית, z ו־z בריבוע', [{ m: 'poly', pts: [[0, 0], polar(Math.sqrt(3), 30), polar(3, 60)], close: true, fill: true, color: 'a' }, dot(polar(Math.sqrt(3), 30), 'b', 'z'), dot(polar(3, 60), 'b', 'z^2')]),
      lines: [
        why(r`$z^2=3\,\text{cis}\,60^\circ$`, r`קודם צריך את שני הקודקודים.`),
        why(r`הזווית בראשית: $60^\circ-30^\circ=30^\circ$`, r`עם שני הכיוונים מוצאים את הזווית שביניהם.`),
        why(r`$\begin{aligned}&|z^2-z|^2\\&=3+9\\&-6\sqrt3\cdot\tfrac{\sqrt3}2\end{aligned}$`, r`משפט הקוסינוסים צריך את שתי הצלעות ואת הזווית.`),
        why(r`$|z^2-z|=\sqrt3$`, r`$12-9=3$, ומוציאים שורש.`),
        why(r`$|z^2-z|=|z|$, ולכן שווה שוקיים`, 'המסקנה מגיעה אחרי ההשוואה.'),
      ],
      help: { nudge: r`בלי $z^2$ אין זווית, ובלי זווית אין משפט קוסינוסים.`, explain: r`$z^2$, הזווית, משפט הקוסינוסים, שורש, השוואה.` },
      done: r`אפשר היה לבדוק קודם את $0,1,z$, שהוא אותו משולש מוקטן פי $\sqrt3$.`,
    },
    {
      kind: 'find', title: 'חזקה של סכום', text: r`תלמיד חישב את $w=(\text{cis}\,20^\circ+\text{cis}\,80^\circ)^3$:`,
      lines: [no(r`שני המחוברים במודול $1$`, 'נכון, שניהם על מעגל היחידה.'), wrong(r`$w=\text{cis}\,60^\circ+\text{cis}\,240^\circ$`, r`דה־מואבר הופעל על כל מחובר לחוד. חזקה של סכום אינה סכום חזקות.`), no(r`$\text{cis}\,240^\circ=-\text{cis}\,60^\circ$`, r`ההפרש $180^\circ$. תקין.`), no(r`לכן $w=0$`, r`חיבור של שני נגדיים. נכון לפי השורות הקודמות.`)],
      help: { nudge: r`אם $w=0$, גם $\text{cis}\,20^\circ+\text{cis}\,80^\circ=0$. האם שני החצים האלה נגדיים?`, explain: r`קודם מאחדים את הסכום למספר קוטבי אחד, ורק אז מעלים בחזקה.` },
      done: r`הזווית בין החצים היא $60^\circ$ בלבד, והסכום שלהם ארוך מכל אחד מהם. בצעד הבא נחשב אותו.`,
    },
    {
      kind: 'input', title: 'והדרך הנכונה', text: r`חשבו את $|w|$, כאשר $w=(\text{cis}\,20^\circ+\text{cis}\,80^\circ)^3$.`,
      before: '|w|=', answer: { kind: 'number', value: 3 * Math.sqrt(3), display: '3sqrt(3)' },
      wrong: [miss(Math.sqrt(3), r`זה המודול של הסכום. עוד חזקה שלישית.`), miss(8, r`הסכום באורך $2$ רק אם שני החצים מתלכדים.`), miss(1, r`הסכום אינו על מעגל היחידה.`), miss(3, r`זה $(\sqrt3)^2$.`)],
      help: { nudge: r`הסכום הוא אלכסון של מעוין שצלעו $1$ וזוויתו $60^\circ$.`, sub: sub(r`מה אורך האלכסון הארוך?`, ok(r`$\sqrt3$`, r`$2\cos30^\circ$. עכשיו בחזקה שלישית.`), no('$1$', r`זה האלכסון הקצר, שמחבר את קצות החצים.`)), explain: r`הסכום $\sqrt3\,\text{cis}\,50^\circ$, ולכן $w=3\sqrt3\,\text{cis}\,150^\circ$.` },
      done: r`קודם איחוד, אחר כך חזקה. עכשיו גם יודעים את הכיוון: $3\cdot50^\circ=150^\circ$.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`איך ניגשים למשוואה שיש בה גם $z^n$ וגם $\overline z$, ומה אסור לעשות כשמופיע סכום בתוך חזקה?`,
      points: [r`מציבים $r\,\text{cis}\,\theta$ בכל מקום ומאחדים`, r`מודולים לחוד, זוויות לחוד עם $+360^\circ k$`, 'סכום: קודם לאחד למספר קוטבי אחד'],
      model: r`מציבים $z=r\,\text{cis}\,\theta$ ו־$\overline z=r\,\text{cis}(-\theta)$, ומאחדים למודול אחד ולזווית אחת. המודולים נותנים את $r$, והזוויות נותנות את $\theta$ כולל כפולות של $360^\circ$. דה־מואבר פועל על מספר קוטבי אחד, ולכן סכום מאחדים לפני החזקה.`,
    },
  ],
  takeaways: [r`$z^n\,\overline z=r^{n+1}\,\text{cis}((n-1)\theta)$, $\ \ \dfrac{z^n}{\overline z}=r^{n-1}\,\text{cis}((n+1)\theta)$`, 'משווים מודולים, ואז זוויות עם כל הסיבובים.'],
});
