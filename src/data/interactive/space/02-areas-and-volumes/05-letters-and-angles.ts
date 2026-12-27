import { guided, type XY } from '../../types';
import { box, num, pyramid, solid } from '../solid';
const r = String.raw;

const B1 = box(5, 5, 8), P1 = pyramid({ A: [0, 0, 0], C: [6, 0, 0], B: [6, 4.5, 0] }, [0, 0, 6]);
const sin = (t: number) => Math.sin((t * Math.PI) / 180), cos = (t: number) => Math.cos((t * Math.PI) / 180);

export default guided({
  goal: 'להביע גובה, שטח ונפח באמצעות צלע וזווית, ולפשט את הביטוי',
  minutes: 8,
  steps: [
    {
      kind: 'predict', title: 'סולם על קיר',
      text: r`סולם באורך $b$ נשען על קיר, ויוצר עם הרצפה זווית $\alpha$. לאיזה גובה הוא מגיע?`,
      options: [
        { text: r`$b\tan\alpha$`, say: 'נבדוק עם מספרים: האם הגובה יכול להיות גדול מאורך הסולם?' },
        { text: r`$b\sin\alpha$`, say: 'נבדוק עם מספרים בצעד הבא.' },
        { text: r`$b\cos\alpha$`, say: r`נבדוק: מה קורה לביטוי הזה כשהסולם כמעט עומד, ליד $90^\circ$?` },
      ],
      reveal: r`כשאין מספרים, אפשר לבחור מספר ולבדוק. ניקח $b=10$.`,
    },
    {
      kind: 'manipulate', title: 'בודקים עם מספר',
      text: r`אורך הסולם $b=10$. קבעו את $\alpha$ כך שהוא יגיע לגובה $5$ בדיוק. השוו לשורות שמתחת.`,
      widget: {
        label: 'סולם באורך 10 נשען על קיר, והזווית שלו עם הרצפה משתנה', x: [-2, 14], y: [-1.6, 11], aspect: 0.72, axes: false,
        params: [{ id: 't', label: r`$\alpha$`, min: 10, max: 80, step: 5, init: 65, show: (v) => `${v}^\\circ` }],
        draw: ({ t }) => { const x = 10 * cos(t), y = 10 * sin(t); return [{ m: 'seg', a: [10, 0], b: [10, 11], color: 'fg' }, { m: 'seg', a: [-2, 0], b: [14, 0], color: 'fg' }, { m: 'seg', a: [10 - x, 0], b: [10, y], color: 'b', width: 4 }, { m: 'seg', a: [10, 0], b: [10, y], color: 'c', width: 4 }, { m: 'arc', at: [10 - x, 0], from: 0, to: t }, { m: 'text', at: [11.5, y / 2], text: num(y, 2), color: 'c' }, { m: 'text', at: [10 - x / 2 - 0.9, y / 2 + 0.6] as XY, text: '10', color: 'b' }]; },
        read: ({ t }) => [r`$10\sin\alpha=${num(10 * sin(t), 2)}$, $10\cos\alpha=${num(10 * cos(t), 2)}$`, r`$10\tan\alpha=${num(10 * sin(t) / cos(t), 2)}$`],
      },
      goal: ({ t }) => t === 30, solution: { t: 30 },
      near: [
        { when: ({ t }) => t === 45, say: r`חצי מ־$90^\circ$ לא נותן חצי מהסולם: הגובה עדיין $7.07$.` },
        { when: ({ t }) => t === 60, say: r`כאן **הרצפה** היא $5$, והגובה $8.66$.` },
        { when: ({ t }) => t > 30, say: 'הסולם מגיע גבוה מדי. השכיבו אותו עוד.' },
        { when: ({ t }) => t < 30, say: 'הסולם נמוך מדי. הרימו אותו.' },
      ],
      help: {
        nudge: r`הגובה הוא חצי מאורך הסולם.`,
        sub: { ask: r`במשולש שנוצר, מהו הסולם?`, options: [{ text: 'היתר', ok: true, say: 'כן, הוא מול הזווית הישרה שבין הקיר לרצפה.' }, { text: 'ניצב', say: 'הקיר והרצפה הם הניצבים.' }] },
        explain: r`$10\sin30^\circ=5$. הגובה תמיד שווה ל־$b\sin\alpha$.`,
      },
      done: r`הגובה זהה ל־$10\sin\alpha$ בכל זווית. הסולם הוא **היתר**, ולכן סינוס ולא טנגנס.`,
    },
    {
      kind: 'match', title: 'מה יש ומה צריך',
      text: r`משולש ישר זווית עם זווית $\alpha$. התאימו.`,
      pairs: [
        { left: r`נתון היתר $b$. צריך את הניצב **מול** $\alpha$`, right: r`$b\sin\alpha$`, hint: 'כמו גובה הסולם.' },
        { left: r`נתון היתר $b$. צריך את הניצב **ליד** $\alpha$`, right: r`$b\cos\alpha$`, hint: 'כמו המרחק של רגל הסולם מהקיר.' },
        { left: r`נתון הניצב $b$ **ליד** $\alpha$. צריך את הניצב מולה`, right: r`$b\tan\alpha$`, hint: 'שני ניצבים, בלי יתר.' },
        { left: r`נתון הניצב $b$ **ליד** $\alpha$. צריך את היתר`, right: r`$\frac{b}{\cos\alpha}$`, hint: r`היתר ארוך מ־$b$, ולכן מחלקים במספר קטן מ־$1$.` },
      ],
      help: { nudge: 'קודם שאלו: האורך הנתון הוא יתר או ניצב?', explain: r`מיתר: $b\sin\alpha$ למול, $b\cos\alpha$ לליד. מניצב ליד: $b\tan\alpha$ למול, $\frac{b}{\cos\alpha}$ ליתר.` },
      done: r`טנגנס מופיע רק כשמדובר בשני ניצבים.`,
    },
    {
      kind: 'blanks', title: 'תיבה לפי האלכסון',
      text: r`בסיס התיבה ריבוע. אורך האלכסון $AC'$ הוא $d$, והזווית שלו עם הבסיס $\beta$. הביעו את הנפח.`,
      figure: solid("תיבה שבסיסה ריבוע עם האלכסון AC' באורך d", B1, { fill: [["ACC'", 'a']], segs: [["AC'", 'b', 'd'], ['AC', 'a']], angles: [["C'AC", 'β']], right: ["ACC'"], only: "ACC'" }, { az: 25, aspect: 0.72 }),
      lines: [r`$CC'=[[1]],\qquad AC=[[2]]$`, r`$S=\dfrac{AC^2}{2}=\dfrac{[[3]]}{2}$`, r`$V=\dfrac{1}{2}d^3\,[[4]]$`],
      blanks: [
        { answer: r`d\sin\beta`, others: [{ tex: r`d\tan\beta`, say: r`$d$ הוא היתר, כמו הסולם. טנגנס מתאים רק לשני ניצבים.` }, { tex: r`d\cos\beta`, say: r`זה הניצב שליד $\beta$, כלומר $AC$.` }] },
        { answer: r`d\cos\beta`, others: [{ tex: r`\dfrac{d}{\cos\beta}`, say: r`כך $AC$ יוצא ארוך מ־$d$, אבל $d$ הוא היתר.` }, { tex: r`d\sin\beta`, say: r`זה הגובה, הניצב שמול $\beta$.` }] },
        { answer: r`d^2\cos^2\beta`, others: [{ tex: r`d\cos^2\beta`, say: r`מעלים בריבוע את כל המכפלה, גם את $d$.` }, { tex: r`d^2\cos\beta`, say: r`מעלים בריבוע את כל המכפלה, גם את $\cos\beta$.` }] },
        { answer: r`\cos^2\beta\sin\beta`, others: [{ tex: r`\sin^2\beta\cos\beta`, say: r`הבסיס נתן קוסינוס בריבוע, והגובה נתן סינוס אחד.` }, { tex: r`\cos^2\beta\tan\beta`, say: r`הגובה הוא $d\sin\beta$, לא $d\tan\beta$.` }] },
      ],
      help: { nudge: r`כל המשולש $ACC'$ בנוי מהיתר $d$ ומהזווית $\beta$. שטח ריבוע הוא חצי ממכפלת האלכסונים.`, explain: r`$CC'=d\sin\beta$, $AC=d\cos\beta$, $S=\frac{d^2\cos^2\beta}{2}$, ולכן $V=\frac12d^3\cos^2\beta\sin\beta$.` },
      done: r`לא חישבנו את צלע הריבוע: מהאלכסון הולכים ישר לשטח.`,
    },
    {
      kind: 'input', title: 'בודקים את הביטוי',
      text: r`בדיקה כדאית: $\beta=45^\circ$ ו־$d=2$. לפי $V=\frac12d^3\cos^2\beta\sin\beta$, מהו הנפח? אפשר לכתוב עם שורש.`,
      before: 'V=', answer: { kind: 'number', value: Math.SQRT2, tol: 0.006, display: r`\sqrt{2}` },
      wrong: [
        { value: 2 * Math.SQRT2, say: r`נראה שחסר החצי שבתחילת הביטוי, או ש־$\cos^245^\circ$ חושב כ־$1$.` },
        { value: 2, say: r`$\cos^245^\circ=\frac12$, ועוד נשאר $\sin45^\circ=\frac{\sqrt2}{2}$.` },
        { value: Math.SQRT2 / 4, say: r`השתמשתם ב־$d$ במקום ב־$d^3$: כאן $d^3=8$.` },
      ],
      help: {
        nudge: r`$\cos45^\circ=\sin45^\circ=\frac{\sqrt2}{2}$.`,
        sub: { ask: r`כמה הוא $\cos^245^\circ$?`, options: [{ text: r`$\frac12$`, ok: true, say: r`$\left(\frac{\sqrt2}{2}\right)^2=\frac24$.` }, { text: r`$\frac{\sqrt2}{4}$`, say: r`$\sqrt2\cdot\sqrt2=2$, אין יותר שורש.` }] },
        explain: r`$\frac12\cdot8\cdot\frac12\cdot\frac{\sqrt2}{2}=\sqrt2$.`,
      },
      done: r`ובדרך ישירה: $AC=CC'=\sqrt2$, צלע הבסיס $1$, והנפח $1\cdot1\cdot\sqrt2=\sqrt2$. הביטוי עובר את הבדיקה.`,
    },
    {
      kind: 'choice', title: 'איזה ביטוי יכול להיות נפח?',
      text: r`$a$ הוא אורך ו־$\alpha$ זווית. רק אחד מהביטויים יכול להיות נפח. מי?`,
      options: [
        { text: r`$\frac{a^3}{6}\tan\alpha$`, ok: true, say: r`$a^3$ כפול מספר בלי יחידות.` },
        { text: r`$\frac{a^2}{6}\tan\alpha$`, say: r`עם $a^2$ זה שטח. אם $a$ בסנטימטרים, מתקבלים סמ״ר.` },
        { text: r`$a^3+a^2\sin\alpha$`, say: r`אי אפשר לחבר נפח ושטח. כל המחוברים צריכים $a^3$.` },
        { text: r`$\frac{a^3}{a\cos\alpha}$`, say: r`אחרי צמצום נשאר $a^2$, וזה שטח.` },
      ],
      help: { nudge: r`ספרו את החזקה של $a$ בכל מחובר. לטנגנס, סינוס וקוסינוס אין יחידות.`, explain: r`רק ב־$\frac{a^3}{6}\tan\alpha$ מופיע $a^3$ בלבד, ולכן רק הוא יכול להיות נפח.` },
      done: r`בדיקה של חמש שניות: אורך עם $a$, שטח עם $a^2$, נפח עם $a^3$.`,
    },
    {
      kind: 'order', title: 'שתי זוויות',
      text: r`$SA$ מאונך לבסיס, $\angle ACB=90^\circ$, $AB=c$, $\angle BAC=\alpha$, והזווית בין $SBC$ לבסיס היא $\beta$. סדרו את הדרך לנפח.`,
      figure: solid('פירמידה שבה SA מאונך לבסיס והזווית C ישרה', P1, { segs: [['AB', 'b', 'c'], ['SC', 'a']], right: ['ACB'], angles: [['CAB', 'α', 'c'], ['SCA', 'β']] }, { az: 120, el: 26 }),
      lines: [
        { text: r`$BC\perp AC$, ולכן גם $BC\perp SC$`, why: r`לפני שמשתמשים ב־$\beta$ צריך לדעת איפה היא. מתחילים מהזווית הישרה הנתונה.` },
        { text: r`שני האנכים האלה ל־$BC$ יוצרים את הזווית: $\angle SCA=\beta$`, why: r`הזווית בין המישורים נקבעת בין שני אנכים לישר החיתוך, ולכן קודם מוצאים אותם.` },
        { text: r`במשולש $SAC$ עם הזווית הזו: הגובה $SA$ הוא $AC\tan\beta$`, why: r`אפשר להשתמש ב־$\beta$ במשולש רק אחרי שמיקמנו אותה.` },
        { text: r`מציבים בגובה $AC=c\cos\alpha$ ומקבלים $c\cos\alpha\tan\beta$`, why: r`ההצבה נכנסת לביטוי של $SA$, ולכן הוא צריך להיות כתוב כבר.` },
        { text: r`מציבים את $SA$ בנפח, עם שטח הבסיס $\frac{c^2\sin\alpha\cos\alpha}{2}$`, why: r`הנפח צריך את הביטוי הסופי של הגובה.` },
      ],
      help: { nudge: r`קודם ממקמים את $\beta$, אחר כך הגובה, ובסוף הנפח.`, explain: r`$BC$ מאונך ל־$AC$ ול־$SC$, ולכן $\angle SCA=\beta$. מכאן $SA=AC\tan\beta=c\cos\alpha\tan\beta$, ומציבים בנפח.` },
      done: r`$V=\frac{c^3}{6}\sin\alpha\cos^2\alpha\tan\beta$. בכל שורה נוסף דבר אחד, וכך נוצר ביטוי ארוך בלי להתבלבל.`,
    },
    {
      kind: 'blanks', title: 'מסדרים את הביטוי',
      text: r`פשטו בעזרת $2\sin\alpha\cos\alpha=\sin2\alpha$ ו־$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}$.`,
      lines: [r`$V=\dfrac{c^3}{6}\sin\alpha\cos^2\alpha\tan\beta$`, r`$V=\dfrac{c^3}{[[1]]}\sin2\alpha\,[[2]]\tan\beta$`, r`$\cos^2\alpha\tan\alpha=[[3]]$`],
      blanks: [
        { answer: '12', others: [{ tex: '3', say: r`$\sin\alpha\cos\alpha=\frac{\sin2\alpha}{2}$. חצי נוסף מגדיל את המכנה.` }, { tex: '6', say: r`$\sin\alpha\cos\alpha$ הוא רק **חצי** מ־$\sin2\alpha$.` }] },
        { answer: r`\cos\alpha`, others: [{ tex: r`\cos^2\alpha`, say: r`קוסינוס אחד כבר נכנס לתוך $\sin2\alpha$.` }, { tex: r`\sin\alpha`, say: r`הסינוס היחיד כבר נכנס לתוך $\sin2\alpha$.` }] },
        { answer: r`\sin\alpha\cos\alpha`, others: [{ tex: r`\sin\alpha`, say: r`$\cos\alpha\tan\alpha=\sin\alpha$, אבל כאן היו שני קוסינוסים.` }, { tex: r`\dfrac{\sin\alpha}{\cos\alpha}`, say: r`זה $\tan\alpha$ עצמו. צמצמו קוסינוס אחד מתוך השניים.` }] },
      ],
      help: { nudge: r`פרקו $\cos^2\alpha=\cos\alpha\cdot\cos\alpha$, ותנו לאחד מהם להצטרף לסינוס.`, explain: r`$\sin\alpha\cos\alpha\cdot\cos\alpha=\frac{\sin2\alpha}{2}\cos\alpha$, ולכן המכנה $12$. בשורה השנייה מצטמצם קוסינוס אחד.` },
      done: r`אם לא ביקשו צורה מסוימת, גם הביטוי הלא מפושט נכון. פישוט עוזר כשיש סעיף המשך.`,
    },
    {
      kind: 'find', title: 'מצאו את השורה',
      text: r`$SA$ מאונך לבסיס, $\angle ABC=90^\circ$, $AB=BC$. נתון $SB=b$, והזווית בין $SB$ לבסיס היא $\beta$. כך הביעו את הנפח:`,
      lines: [
        { text: r`ההיטל של $SB$ הוא $AB$, ולכן $\angle SBA=\beta$`, say: r`השורה תקינה: $A$ היא עקב הגובה.` },
        { text: r`$AB=b\cos\beta$`, say: r`השורה תקינה: $b$ הוא היתר, ו־$AB$ ליד הזווית.` },
        { text: r`$SA=b\tan\beta$`, wrong: true, say: r`$b$ הוא היתר, ולכן $SA=b\sin\beta$. טנגנס מתאים אם כופלים את $AB$.` },
        { text: r`$S=\frac{AB^2}{2}=\frac{b^2\cos^2\beta}{2}$`, say: r`השורה תקינה: משולש ישר זווית ושווה שוקיים.` },
        { text: r`$V=\frac{b^3}{6}\cos^2\beta\tan\beta$`, say: 'ההצבה תואמת לשורות הקודמות. אחת מהן צריכה תיקון.' },
      ],
      help: { nudge: r`בכל שורה שאלו: האורך שכופלים הוא יתר או ניצב?`, explain: r`$SA=b\sin\beta$, ולכן $V=\frac{b^3}{6}\cos^2\beta\sin\beta$.` },
      done: r`$V=\frac{b^3}{6}\cos^2\beta\sin\beta$. אותו $SA$ אפשר לכתוב גם כ־$AB\tan\beta$, וזה יוצא אותו דבר.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: 'חבר מקבל שאלת ״הביעו באמצעות״ ולא יודע איך להתחיל. מה תגידו לו?',
      points: ['בוחרים יחס לפי האורך הנתון: יתר או ניצב', 'עוברים משולש אחר משולש, פונקציה אחת בכל שורה', 'בודקים חזקה של האורך, ומציבים זווית נוחה'],
      model: r`מתחילים מהמשולש שבו נמצאים האורך והזווית הנתונים, ושואלים אם האורך הוא יתר או ניצב. מיתר משתמשים בסינוס ובקוסינוס, ובין ניצבים בטנגנס. ממשיכים משולש אחר משולש. בסוף בודקים שנפח יצא עם חזקה שלישית, ומציבים $45^\circ$ כדי לראות שהביטוי הגיוני.`,
    },
  ],
  takeaways: [r`נתון יתר: סינוס וקוסינוס. טנגנס רק בין שני ניצבים.`, r`בדיקה: $a$, $a^2$, $a^3$, ואז זווית נוחה כמו $45^\circ$.`],
});
