import { guided } from '../../types';
import { pic } from '../../../topics/g10-trig/draw';
const r = String.raw;
const abc = pic({ alt: 'משולש ישר זווית: הניצב מול אלפא a, הניצב לידה b, היתר c', pts: { A: [0, 0], C: [4, 0], B: [4, 2.6] }, of: ['ACB'], right: ['ACB'], s: { AB: 'c', CB: 'a', AC: 'b' }, a: { CAB: 'α' }, hide: ['A', 'B', 'C'] });

export default guided({
  goal: 'להוכיח את הקשרים בין שלושת היחסים, ולמצוא מתוך אחד את השניים האחרים',
  minutes: 8,
  steps: [
    {
      kind: 'predict', title: 'סכום הריבועים',
      text: r`$\sin^230^\circ+\cos^230^\circ=\frac14+\frac34=1$. מה יהיה $\sin^251^\circ+\cos^251^\circ$?`,
      options: [
        { text: r`יותר מ־$1$, כי הזווית גדולה יותר`, say: r`הסינוס באמת גדל. אבל הקוסינוס קטן באותו זמן.` },
        { text: r`בדיוק $1$`, say: r`נוכיח שזה כך בכל זווית.` },
        { text: r`פחות מ־$1$`, say: r`הקוסינוס קטן, אבל הסינוס גדל. בואו נראה אם מה שאחד מוסיף שווה למה שהשני מוריד.` },
      ],
      reveal: r`$0.7771^2+0.6293^2\approx1$. גם כאן, וגם בכל זווית אחרת. ההוכחה בשלב הבא.`,
    },
    {
      kind: 'order', title: 'ההוכחה',
      text: r`הוכיחו ש־$\sin^2\alpha+\cos^2\alpha=1$. סדרו את השורות.`, figure: abc,
      lines: [
        { text: r`$\sin\alpha=\frac ac$, $\ \cos\alpha=\frac bc$`, why: 'מתחילים ממה שהיחסים אומרים במשולש.' },
        { text: r`$\begin{aligned}&\sin^2\alpha+\cos^2\alpha\\&=\frac{a^2}{c^2}+\frac{b^2}{c^2}\end{aligned}$`, why: 'מעלים כל שבר בריבוע ומחברים.' },
        { text: r`$=\frac{a^2+b^2}{c^2}$`, why: 'המכנה משותף, ולכן מחברים את המונים.' },
        { text: r`$=\frac{c^2}{c^2}=1$`, why: r`כאן משתמשים במשפט פיתגורס: $a^2+b^2=c^2$.` },
      ],
      help: { nudge: r`פותחים בהגדרות ומסיימים ב־$1$.`, explain: r`הגדרות, ריבועים, מכנה משותף, פיתגורס.` },
      done: r`זה פיתגורס, אחרי שחילקנו את כל הצלעות ביתר.`,
    },
    {
      kind: 'input', title: 'מסינוס לקוסינוס',
      text: r`$\alpha$ זווית חדה ו־$\sin\alpha=0.28$. חשבו את $\cos\alpha$, בלי למצוא את הזווית.`,
      before: r`\cos\alpha=`, answer: { kind: 'number', value: 0.96, display: '0.96' },
      wrong: [
        { value: 0.72, say: r`חישבתם $1-0.28$. הסכום הוא $1$ רק עבור ה**ריבועים**.` },
        { value: 0.9216, say: r`זה $\cos^2\alpha$. נשאר להוציא שורש.` },
        { value: -0.96, say: r`הזווית חדה, ולכן הקוסינוס הוא יחס של אורכים, חיובי.` },
      ],
      help: {
        nudge: r`$\cos^2\alpha=1-0.28^2$.`,
        sub: { ask: r`כמה הוא $1-0.0784$?`, options: [{ text: '$0.9216$', ok: true, say: r`זה $\cos^2\alpha$. מה השורש?` }, { text: '$0.72$', say: r`זה $1-0.28$. קודם מעלים בריבוע.` }] },
        explain: r`$\cos\alpha=\sqrt{1-0.0784}=\sqrt{0.9216}=0.96$.`,
      },
      done: r`הסינוס קטן, ולכן הזווית קטנה והקוסינוס קרוב ל־$1$.`,
    },
    {
      kind: 'blanks', title: 'עכשיו הטנגנס',
      text: r`השתמשו בהגדרות מהציור, ואז בערכים $\sin\alpha=0.28$ ו־$\cos\alpha=0.96$.`, figure: abc,
      lines: [r`$\dfrac{\sin\alpha}{\cos\alpha}=\dfrac ac:\dfrac bc=[[1]]$`, r`$[[1]]=[[2]]\,\alpha$`, r`$\dfrac{0.28}{0.96}=[[3]]$`],
      blanks: [
        { answer: r`\frac ab`, others: [{ tex: r`\frac ba`, say: r`הסינוס במונה, ולכן $a$ נשאר למעלה.` }, { tex: r`\frac{ab}{c^2}`, say: r`זו מכפלה. כאן מחלקים, וה־$c$ מצטמצם.` }] },
        { answer: r`\tan`, others: [{ tex: r`\sin`, say: r`בסינוס יש יתר, והוא הצטמצם.` }, { tex: r`\cos`, say: r`$\frac ab$ הוא מול חלקי ליד.` }] },
        { answer: r`\frac7{24}`, others: [{ tex: r`\frac{24}7`, say: r`הסינוס למעלה. הזווית קטנה, ולכן הטנגנס קטן מ־$1$.` }, { tex: '0.68', say: r`חיסרתם. צריך לחלק.` }] },
      ],
      help: { nudge: r`חילוק בשבר הוא כפל בהופכי: $\frac ac\cdot\frac cb$.`, explain: r`$\frac{\sin\alpha}{\cos\alpha}=\frac ab=\tan\alpha$, וכאן $\frac{28}{96}=\frac7{24}$.` },
      done: r`המשולש שמאחורי המספרים הוא $7,24,25$.`,
    },
    {
      kind: 'find', title: 'איפה נפלה הטעות?',
      text: r`$\alpha$ חדה ו־$\cos\alpha=\frac13$. תלמיד חיפש את $\sin\alpha$:`,
      lines: [
        { text: r`$\sin^2\alpha+\cos^2\alpha=1$`, say: 'תקין, נכון לכל זווית.' },
        { text: r`$\sin^2\alpha=1-\frac19=\frac89$`, say: r`תקין: $\left(\frac13\right)^2=\frac19$.` },
        { text: r`$\sin\alpha=\frac{\sqrt8}3$`, say: r`תקין: שורש של מונה ושל מכנה, וערך חיובי.` },
        { text: r`$\sin\alpha=\frac{4\sqrt2}3$`, wrong: true, say: r`$\sqrt8=\sqrt{4\cdot2}=2\sqrt2$, ולא $4\sqrt2$.` },
      ],
      help: { nudge: r`סינוס חייב להיות קטן מ־$1$. באיזו שורה הוא כבר לא?`, explain: r`$\sin\alpha=\frac{2\sqrt2}3\approx0.94$. $\frac{4\sqrt2}3\approx1.89$ לא ייתכן.` },
      done: r`סינוס של זווית חדה קטן מ־$1$. אם יצא לכם יותר, אתם יודעים שיש טעות, ואפשר לחזור ולחפש אותה.`,
    },
    {
      kind: 'choice', title: 'מה כדאי להחליף',
      text: r`רוצים להוכיח: $\tan\alpha\cdot\cos^2\alpha=\sin\alpha\cos\alpha$. מה הצעד הראשון?`,
      options: [
        { text: r`לכתוב $\frac{\sin\alpha}{\cos\alpha}$ במקום $\tan\alpha$`, ok: true, say: r`אחד מה־$\cos\alpha$ מצטמצם ומקבלים את האגף השני.` },
        { text: r`להציב $\alpha=30^\circ$`, say: r`זו בדיקה של זווית אחת. הוכחה צריכה להתאים לכולן.` },
        { text: r`להעביר הכול לאגף אחד`, say: r`אפשר להסתבך כך. עדיף להתחיל מאגף אחד ולהגיע לשני.` },
      ],
      help: { nudge: r`באגף ימין אין טנגנס.`, explain: r`$\frac{\sin\alpha}{\cos\alpha}\cdot\cos^2\alpha=\sin\alpha\cos\alpha$.` },
      done: r`כשיש טנגנס רק באגף אחד, כמעט תמיד כדאי לפרק אותו לסינוס חלקי קוסינוס.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: r`חברה טוענת ש־$\sin\alpha+\cos\alpha=1$. איך תשכנעו אותה שלא, ומה כן נכון?`,
      points: ['סכום הניצבים גדול מהיתר', r`נכון ש־$\sin^2\alpha+\cos^2\alpha=1$`, 'הסיבה היא משפט פיתגורס'],
      model: r`במשולש עם יתר $1$ הסינוס והקוסינוס הם הניצבים. סכום שתי צלעות גדול מהשלישית, ולכן $\sin\alpha+\cos\alpha\gt1$. מה שכן שווה ל־$1$ הוא סכום הריבועים, כי לפי פיתגורס ריבועי הניצבים מסתכמים לריבוע היתר.`,
    },
  ],
  takeaways: [r`$\sin^2\alpha+\cos^2\alpha=1$, כי זה פיתגורס.`, r`$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}$.`, r`סינוס של זווית הוא קוסינוס של המשלימה ל־$90^\circ$.`],
});
