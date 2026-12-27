import { guided } from '../../types';
import { cos, pic } from '../../../topics/g10-trig/draw';
const r = String.raw;
const q3 = Math.sqrt(3);
const half = pic({ alt: 'משולש שווה צלעות עם צלע 2 וגובה. הבסיס נחתך לשני קטעים שווים', pts: { A: [0, 0], B: [2, 0], C: [1, q3], D: [1, 0] }, of: ['ABC'], dash: ['CD'], right: ['CDB'], s: { AC: '2', BC: '2' }, a: { CAB: '60°' }, ticks: [['AD', 'DB']] });

export default guided({
  goal: 'לבנות את הערכים המדויקים של 30, 45 ו־60 מעלות משני ציורים',
  minutes: 8,
  steps: [
    {
      kind: 'predict', title: 'חצי משולש',
      text: r`משולש שווה צלעות שצלעו $2$ נחתך בגובה. מה הזוויות של כל חצי?`, figure: half,
      options: [
        { text: r`$60^\circ,60^\circ,60^\circ$`, say: r`אלה הזוויות של המשולש השלם. הגובה יצר זווית ישרה וחתך את הזווית העליונה.` },
        { text: r`$30^\circ,60^\circ,90^\circ$`, say: r`הגובה חוצה את הזווית העליונה, ויוצר זווית ישרה עם הבסיס.` },
        { text: r`$45^\circ,45^\circ,90^\circ$`, say: r`הזווית שליד הבסיס לא נחתכה. היא נשארה $60^\circ$.` },
      ],
      reveal: r`$30^\circ$, $60^\circ$ ו־$90^\circ$. מול $30^\circ$ נמצא חצי בסיס, $1$, והיתר הוא $2$.`,
    },
    {
      kind: 'blanks', title: 'משלימים את הציור',
      text: r`בחצי המשולש היתר $2$ והניצב הקצר $1$. מצאו את הניצב השלישי, ואז קראו את הערכים.`, figure: half,
      lines: [r`$CD=\sqrt{2^2-1^2}=[[1]]$`, r`$\sin60^\circ=[[2]]$`, r`$\sin30^\circ=[[3]]$`],
      blanks: [
        { answer: r`\sqrt3`, others: [{ tex: '1', say: r`$2-1=1$, אבל מחסרים את ה**ריבועים**: $4-1$.` }, { tex: r`\sqrt5`, say: r`חיברתם. $2$ הוא היתר, ולכן מחסרים.` }] },
        { answer: r`\frac{\sqrt3}2`, others: [{ tex: r`\frac12`, say: r`$1$ נמצא ליד $60^\circ$, לא מולה.` }, { tex: r`\sqrt3`, say: r`זה הניצב עצמו. צריך לחלק ביתר.` }] },
        { answer: r`\frac12`, others: [{ tex: r`\frac{\sqrt3}2`, say: r`מול הזווית הקטנה נמצא הניצב הקצר.` }, { tex: r`\frac1{\sqrt3}`, say: r`זה הטנגנס של $30^\circ$: קצר חלקי ארוך.` }] },
      ],
      help: { nudge: r`מול $60^\circ$ נמצא הגובה, ומול $30^\circ$ חצי הבסיס.`, explain: r`$CD=\sqrt3$. לכן $\sin60^\circ=\frac{\sqrt3}2$ ו־$\sin30^\circ=\frac12$.` },
      done: r`ממשולש אחד קראנו ערכים של שתי זוויות. אם שוכחים אותם, מציירים אותו שוב.`,
    },
    {
      kind: 'match', title: 'ארבעה ערכים',
      text: r`היעזרו במשולש $1,\sqrt3,2$ ובחצי ריבוע $1,1,\sqrt2$.`,
      pairs: [
        { left: r`$\cos30^\circ$`, right: r`$\frac{\sqrt3}2$`, hint: r`ליד $30^\circ$ נמצא הניצב הארוך.` },
        { left: r`$\tan60^\circ$`, right: r`$\sqrt3$`, hint: r`מול $60^\circ$ נמצא $\sqrt3$, ולידה $1$.` },
        { left: r`$\sin45^\circ$`, right: r`$\frac{\sqrt2}2$`, hint: r`$\frac1{\sqrt2}$, אחרי שכופלים מונה ומכנה ב־$\sqrt2$.` },
        { left: r`$\tan45^\circ$`, right: '$1$', hint: 'שני ניצבים שווים.' },
      ],
      help: { nudge: r`רק ב־$45^\circ$ מופיע $\sqrt2$.`, explain: r`$\cos30^\circ=\frac{\sqrt3}2$, $\tan60^\circ=\sqrt3$, $\sin45^\circ=\frac{\sqrt2}2$, $\tan45^\circ=1$.` },
      done: r`$\frac{\sqrt2}2\approx0.71$ ו־$\frac{\sqrt3}2\approx0.87$. כדאי לזכור את הגודל שלהם כדי לבדוק תשובות.`,
    },
    {
      kind: 'choice', title: 'איזה ערך שייך לזווית',
      text: r`שכחתם אם $\sin30^\circ$ הוא $\frac12$ או $\frac{\sqrt3}2$. איזו בדיקה מכריעה, בלי מחשבון?`,
      options: [
        { text: r`הסינוס גדל עם הזווית, ולכן הקטן מבין השניים שייך ל־$30^\circ$`, ok: true, say: r`$\frac12\lt\frac{\sqrt3}2$, ולכן $\sin30^\circ=\frac12$.` },
        { text: r`ב־$30^\circ$ יש $3$, ולכן $\sqrt3$`, say: r`גם ב־$\tan60^\circ$ מופיע $\sqrt3$. הספרות של הזווית לא קשורות לשורש.` },
        { text: r`$30$ הוא חצי מ־$60$, ולכן $\frac12$`, say: r`התוצאה נכונה במקרה. לפי אותו נימוק $\sin45^\circ$ היה חצי מ־$\sin90^\circ$, והוא לא.` },
      ],
      help: { nudge: r`דמיינו סולם ב־$30^\circ$ וב־$60^\circ$.`, explain: r`סולם ב־$30^\circ$ נמוך יותר מסולם ב־$60^\circ$, ולכן הסינוס שלו הוא המספר הקטן.` },
      done: r`נימוק מהציור עדיף על כלל זיכרון, כי כלל שלמדנו בעל פה קל לזכור הפוך.`,
    },
    {
      kind: 'input', title: 'ערך מדויק',
      text: r`במשולש ישר זווית היתר $18$ ואחת הזוויות $30^\circ$. מהו הניצב **ליד** $30^\circ$? תנו ערך מדויק, עם שורש.`,
      figure: pic({ alt: 'משולש ישר זווית: יתר 18, זווית 30 מעלות, הניצב לידה x', pts: { A: [0, 0], C: [18 * cos(30), 0], B: [18 * cos(30), 9] }, of: ['ACB'], right: ['ACB'], s: { AB: '18', AC: 'x' }, a: { CAB: '30°' }, hide: ['A', 'B', 'C'] }),
      before: 'x=', answer: { kind: 'number', value: 9 * q3, display: r`9\sqrt3` },
      wrong: [
        { value: 9, say: r`זה הניצב **מול** $30^\circ$. ליד הזווית נמצא הארוך.` },
        { value: 18 * q3, say: r`יצא יותר מהיתר. $\cos30^\circ$ הוא $\frac{\sqrt3}2$, עם $2$ במכנה.` },
        { value: 9 * Math.SQRT2, say: r`$\sqrt2$ שייך ל־$45^\circ$. כאן הזווית $30^\circ$.` },
      ],
      help: {
        nudge: r`$x=18\cos30^\circ$.`,
        sub: { ask: r`מהו $\cos30^\circ$?`, options: [{ text: r`$\frac{\sqrt3}2$`, ok: true, say: r`הניצב הארוך חלקי היתר.` }, { text: r`$\frac12$`, say: r`זה $\cos60^\circ$.` }] },
        explain: r`$x=18\cdot\frac{\sqrt3}2=9\sqrt3$.`,
      },
      done: r`או בקיצור: היתר גדל מ־$2$ ל־$18$, פי $9$, ולכן גם $\sqrt3$ גדל פי $9$.`,
    },
    {
      kind: 'find', title: 'איפה נפלה הטעות?',
      text: r`הניצב מול $60^\circ$ הוא $9$. תלמידה חיפשה את היתר $c$:`,
      lines: [
        { text: r`$\sin60^\circ=\frac9c$`, say: 'תקין: מול חלקי יתר.' },
        { text: r`$c=9:\frac{\sqrt3}2=\frac{18}{\sqrt3}$`, say: r`תקין. חילוק בשבר הוא כפל בהופכי.` },
        { text: r`$c=\frac{18}{\sqrt3}\cdot\frac{\sqrt3}{\sqrt3}=\frac{18\sqrt3}3$`, say: r`תקין: כפלה ב־$1$ כדי להוציא את השורש מהמכנה.` },
        { text: r`$c=9\sqrt3$`, wrong: true, say: r`$\frac{18}3$ הוא $6$, לא $9$.` },
      ],
      help: { nudge: r`בדקו כל מעבר לבד. באחד מהם יש חילוק של מספרים שלמים.`, explain: r`$\frac{18\sqrt3}3=6\sqrt3\approx10.39$. גדול מ־$9$, כמו שיתר צריך להיות.` },
      done: r`$\sqrt3\cdot\sqrt3=3$, ולכן המכנה נעשה מספר שלם.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: r`איך תשחזרו את $\tan30^\circ$ אם שכחתם אותו, ואין מחשבון?`,
      points: ['מציירים חצי משולש שווה צלעות', r`הצלעות: $1$, $\sqrt3$ והיתר $2$`, r`מול $30^\circ$ נמצא $1$ ולידה $\sqrt3$`],
      model: r`מציירים משולש שווה צלעות שצלעו $2$ וחותכים אותו בגובה. בחצי המשולש היתר $2$, הניצב הקצר $1$ והארוך $\sqrt3$ מפיתגורס. מול $30^\circ$ נמצא הקצר, ולכן $\tan30^\circ=\frac1{\sqrt3}=\frac{\sqrt3}3$.`,
    },
  ],
  takeaways: [r`$30^\circ,60^\circ$: משולש $1,\sqrt3,2$. $\ 45^\circ$: משולש $1,1,\sqrt2$.`, r`הקצר מול $30^\circ$ והארוך מול $60^\circ$.`],
});
