import { guided } from '../../types';
import { pic } from '../../../topics/g10-trig/draw';
const r = String.raw;
const q3 = Math.sqrt(3);
const main = pic({ alt: 'משולש ABC עם גובה AD. BD שווה 5, זווית B 60 מעלות, זווית C 45 מעלות', pts: { B: [0, 0], D: [5, 0], C: [5 + 5 * q3, 0], A: [5, 5 * q3] }, of: ['ABC'], dash: ['AD'], right: ['ADC'], s: { BD: '5' }, a: { CBA: '60°', BCA: '45°' } });

export default guided({
  goal: 'לפתור משולש בערכים מדויקים, ולהוכיח יחס בין קטעים בלי מחשבון',
  minutes: 8,
  steps: [
    {
      kind: 'choice', title: 'מה מדויק',
      text: r`איזו מהשורות היא שוויון מדויק?`,
      options: [
        { text: r`$8\sin60^\circ=4\sqrt3$`, ok: true, say: r`$8\cdot\frac{\sqrt3}2=4\sqrt3$, בלי עיגול.` },
        { text: r`$8\sin60^\circ=6.93$`, say: r`$4\sqrt3=6.928\ldots$. כאן מתאים $\approx$.` },
        { text: r`$\sqrt3=1.7320508$`, say: r`לשורש של $3$ יש אינסוף ספרות אחרי הנקודה. גם שבע ספרות הן קירוב.` },
      ],
      help: { nudge: 'חפשו שורה בלי מספר עשרוני קטוע.', explain: r`$8\cdot\frac{\sqrt3}2=4\sqrt3$. בשתי האחרות נקטעו ספרות.` },
      done: r`כשמבקשים ערך מדויק משאירים את השורש. את המספר העשרוני שומרים לבדיקה.`,
    },
    {
      kind: 'input', title: 'הגובה',
      text: r`$AD$ גובה, $BD=5$, $\sphericalangle B=60^\circ$. מהו $AD$, בערך מדויק?`, figure: main,
      before: 'AD=', answer: { kind: 'number', value: 5 * q3, display: r`5\sqrt3` },
      wrong: [
        { value: 5 / q3, say: r`חילקתם. $AD$ מול $60^\circ$, ולכן הוא הניצב הארוך.` },
        { value: 10, say: r`זה $AB$, היתר.` },
        { value: (5 * q3) / 2, say: r`השתמשתם בסינוס, אבל $5$ הוא ניצב ולא היתר.` },
      ],
      help: {
        nudge: r`ידוע הניצב ליד $60^\circ$ ומחפשים את הניצב שמולה.`,
        sub: { ask: r`מהו $\tan60^\circ$?`, options: [{ text: r`$\sqrt3$`, ok: true, say: r`במשולש $1,\sqrt3,2$: $\frac{\sqrt3}1$.` }, { text: r`$\frac{\sqrt3}2$`, say: r`זה $\sin60^\circ$.` }] },
        explain: r`$AD=5\tan60^\circ=5\sqrt3$.`,
      },
      done: r`הגובה הזה שייך גם ל־$\triangle ADC$. איתו ממשיכים.`,
    },
    {
      kind: 'blanks', title: 'כל שאר הצלעות',
      text: r`$\sphericalangle C=45^\circ$. השלימו בערכים מדויקים.`, figure: main,
      lines: [r`$DC=[[1]]$`, r`$BC=[[2]]$`, r`$AC=5\sqrt3\cdot\sqrt2=[[3]]$`],
      blanks: [
        { answer: r`5\sqrt3`, others: [{ tex: '5', say: r`$BD=5$, אבל $D$ אינה אמצע הבסיס. ב־$\triangle ADC$ הניצבים שווים: $DC=AD$.` }, { tex: r`5\sqrt6`, say: r`זה היתר $AC$. $DC$ הוא ניצב.` }] },
        { answer: r`5+5\sqrt3`, others: [{ tex: r`10\sqrt3`, say: r`$5$ ו־$5\sqrt3$ אינם מאותו סוג, ולכן אי אפשר לאחד אותם.` }, { tex: r`5\sqrt4`, say: r`לא מחברים את מה שמתחת לשורש עם מה שמחוצה לו.` }] },
        { answer: r`5\sqrt6`, others: [{ tex: r`5\sqrt5`, say: r`$\sqrt3\cdot\sqrt2$ הוא שורש של ה**מכפלה**.` }, { tex: r`10\sqrt3`, say: r`$\sqrt2$ אינו $2$.` }] },
      ],
      help: { nudge: r`זווית של $45^\circ$ במשולש ישר זווית: הניצבים שווים, והיתר פי $\sqrt2$.`, explain: r`$DC=5\sqrt3$, $BC=5+5\sqrt3$, $AC=5\sqrt6$.` },
      done: r`בכל השורות לא הוצאנו מחשבון, ועדיין אין אף עיגול.`,
    },
    {
      kind: 'find', title: 'השורה הראשונה שאינה מדויקת',
      text: r`תלמידה חישבה את שטח $\triangle ABC$ וביקשו ממנה ערך מדויק:`, figure: main,
      lines: [
        { text: r`$S=\frac{BC\cdot AD}2$`, say: 'תקין: בסיס כפול גובה חלקי שתיים.' },
        { text: r`$S=\frac{(5+5\sqrt3)\cdot5\sqrt3}2$`, say: 'תקין, הציבה ערכים מדויקים.' },
        { text: r`$S=\frac{13.66\cdot8.66}2$`, wrong: true, say: r`כאן השורשים הפכו למספרים קטועים, והסימן נשאר $=$.` },
        { text: r`$S\approx59.15$`, say: r`זה נובע מהשורה הקודמת. הסימן $\approx$ נכון, אבל היה צריך לכתוב אותו כבר בשורה הקודמת.` },
      ],
      help: { nudge: r`חפשו איפה נעלמו השורשים.`, explain: r`$S=\frac{25\sqrt3+75}2$. זה הערך המדויק, בערך $59.15$.` },
      done: r`$\frac{(5+5\sqrt3)\cdot5\sqrt3}2=\frac{25\sqrt3+75}2$, כי $\sqrt3\cdot\sqrt3=3$.`,
    },
    {
      kind: 'order', title: 'הוכחה עם אות',
      text: r`במשולש ישר זווית $\sphericalangle A=30^\circ$ ו־$CH$ הוא הגובה ליתר $AB$. הוכיחו: $AB=4\cdot HB$. סדרו.`,
      figure: pic({ alt: 'משולש ישר זווית ABC, הזווית הישרה ב־C, זווית A 30 מעלות, הגובה CH ליתר', pts: { A: [0, 0], B: [4, 0], H: [3, 0], C: [3, q3] }, of: ['ABC'], dash: ['CH'], right: ['ACB', 'AHC'], a: { BAC: '30°' } }),
      lines: [
        { text: r`נסמן $HB=a$. $\begin{aligned}&\sphericalangle B=90^\circ-30^\circ\\&=60^\circ\end{aligned}$`, why: 'קודם סימון, וזווית ששייכת למשולש הקטן.' },
        { text: r`ב־$\triangle CHB$: $\sphericalangle HCB=30^\circ$`, why: r`משלימים ל־$90^\circ$ במשולש הקטן.` },
        { text: r`$CB=2a$, כי $HB$ מול $30^\circ$`, why: r`אחרי שיודעים את הזווית, אפשר לקשר בין הניצב ליתר.` },
        { text: r`ב־$\triangle ABC$: $AB=2\cdot CB$, כי $CB$ מול $30^\circ$`, why: r`אותו נימוק, במשולש הגדול.` },
        { text: r`$AB=4a=4\cdot HB$`, why: 'מחברים את שני הצעדים.' },
      ],
      help: { nudge: r`מהקטע הקטן $HB$ עולים ל־$CB$, וממנו ל־$AB$.`, explain: r`פעמיים אותו רעיון: הניצב מול $30^\circ$ הוא חצי היתר. לכן $HB\to CB\to AB$, כל פעם כפול.` },
      done: r`האות $a$ הראתה שהיחס $4$ נכון בכל גודל. חישוב עם מספר היה בודק רק משולש אחד.`,
    },
    {
      kind: 'choice', title: 'מה מותר לאחד',
      text: r`ההיקף של משולש יצא $6+2\sqrt3+4\sqrt3$. מה הצורה הפשוטה?`,
      options: [
        { text: r`$6+6\sqrt3$`, ok: true, say: r`$2\sqrt3+4\sqrt3=6\sqrt3$. את $6$ משאירים לבד.` },
        { text: r`$12\sqrt3$`, say: r`$6$ אינו כפולה של $\sqrt3$. בדקו: $12\sqrt3\approx20.8$, והסכום בערך $16.4$.` },
        { text: r`$6+6\sqrt6$`, say: r`מוסיפים את המקדמים, לא את מה שבתוך השורש.` },
      ],
      help: { nudge: r`חשבו על $\sqrt3$ כמו על $x$: $6+2x+4x$.`, explain: r`$6+2\sqrt3+4\sqrt3=6+6\sqrt3$.` },
      done: r`אפשר גם $6(1+\sqrt3)$. שתי הצורות מדויקות.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: 'מתי עוצרים בשורש, ומתי עוברים למספר עשרוני?',
      points: ['כשמבקשים ערך מדויק או הוכחה, משאירים שורש', r`הזוויות $30^\circ,45^\circ,60^\circ$ הן הרמז`, 'קירוב כותבים רק בסוף, עם הסימן ≈'],
      model: r`אם נדרש ערך מדויק, או שצריך להוכיח יחס, משאירים שורשים בכל השורות. $30^\circ$, $45^\circ$ או $60^\circ$ הם סימן שאפשר לעשות זאת. את המספר העשרוני מחשבים רק בסוף, עם הסימן $\approx$, כדי לבדוק שהגודל הגיוני.`,
    },
  ],
  takeaways: [r`מול $30^\circ$: חצי היתר. ב־$45^\circ$: ניצבים שווים.`, r`משאירים שורשים עד הסוף, ומחברים רק שורשים מאותו סוג.`],
});
