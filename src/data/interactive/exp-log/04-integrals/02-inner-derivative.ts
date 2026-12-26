import { guided } from '../../types';
import { fn } from '../marks';
const r = String.raw;

export default guided({
  goal: 'לזהות באינטגרל פונקציה והנגזרת שלה, ולתקן קבוע חסר',
  minutes: 8,
  steps: [
    {
      kind: 'match', title: 'מה הגזירה משאירה אחריה',
      text: 'גזרו כל פונקציה. שימו לב איזה כופל הופיע פתאום.',
      pairs: [
        { left: r`$e^{x^3}$`, right: r`$3x^2\,e^{x^3}$`, hint: r`$e^u$ נשאר, ולידו $u'$.` },
        { left: r`$\ln(x^2+7)$`, right: r`$\dfrac{2x}{x^2+7}$`, hint: r`$\frac{u'}u$ עם $u=x^2+7$.` },
        { left: r`$\ln^3x$`, right: r`$3\ln^2x\cdot\dfrac1x$`, hint: r`חזקה של $\ln x$: מורידים מעריך, וכופלים בנגזרת של $\ln x$.` },
      ],
      help: { nudge: r`בכל אחת כלל השרשרת: הנגזרת הפנימית מופיעה ככופל.`, explain: r`הכופלים הם $3x^2$, $\;2x$ ו־$\frac1x$: הנגזרות של $x^3$, $x^2+7$ ו־$\ln x$.` },
      done: r`קראו עכשיו מימין לשמאל: אם באינטגרל מופיעות פונקציה **וגם הנגזרת שלה**, הקדומה כבר מוכרת.`,
    },
    {
      kind: 'choice', title: 'למי יש הנגזרת הדרושה?',
      text: r`בכל האינטגרלים ״כלוא״ $x^4$ במעריך. את מי מהם אפשר לפתור בזיהוי?`,
      options: [
        { text: r`$\displaystyle\int x^3e^{x^4}dx$`, ok: true, say: r`הנגזרת של $x^4$ היא $4x^3$, ו־$x^3$ נמצא כאן.` },
        { text: r`$\displaystyle\int e^{x^4}dx$`, say: r`אין שום כופל לפני החזקה. $x^3$ חסר, ואי אפשר להוסיף ביטוי עם $x$.` },
        { text: r`$\displaystyle\int x\,e^{x^4}dx$`, say: r`$x$ הוא חלק מהנגזרת של $x^2$, לא של $x^4$.` },
        { text: r`$\displaystyle\int x^4e^{x^4}dx$`, say: r`מופיעה הפונקציה עצמה, $x^4$. צריך את ה**נגזרת** שלה.` },
      ],
      help: { nudge: r`גזרו בצד את $x^4$, וחפשו את התוצאה באינטגרל.`, explain: r`$(x^4)'=4x^3$. רק בראשון מופיע $x^3$, ומספר חסר אפשר לתקן.` },
      done: r`מותר שיחסר **מספר**. אסור שיחסר ביטוי עם $x$.`,
    },
    {
      kind: 'blanks', title: 'מתקנים את המספר',
      text: r`חשבו את $\displaystyle\int x^3e^{x^4}dx$.`,
      lines: [r`$f=x^4$, $\;f'=[[1]]$`, r`$x^3=[[2]]\cdot f'$`, r`$\int x^3e^{x^4}dx=[[3]]+C$`],
      blanks: [
        { answer: '4x^3', others: [{ tex: 'x^3', say: r`המעריך יורד ככופל.` }, { tex: '4x^3e^{x^4}', say: r`זו הנגזרת של $e^{x^4}$. כאן $f$ הוא המעריך בלבד.` }] },
        { answer: r`\frac14`, others: [{ tex: '4', say: r`$4\cdot4x^3=16x^3$. צריך להגיע ל־$x^3$.` }] },
        { answer: r`\frac14e^{x^4}`, others: [{ tex: r`\frac{x^4}4e^{x^4}`, say: r`לא עושים אינטגרל ל־$x^3$ בנפרד. הוא ״נבלע״ כנגזרת פנימית.` }, { tex: '4e^{x^4}', say: r`גזרו לבדיקה: $16x^3e^{x^4}$.` }] },
      ],
      help: { nudge: r`יש לנו רבע ממה שצריך.`, explain: r`$f'=4x^3$, ויש לנו רק $x^3=\frac14f'$. לכן $\frac14e^{x^4}+C$.` },
      done: r`בדיקה: $\left(\frac14e^{x^4}\right)'=\frac14\cdot4x^3e^{x^4}=x^3e^{x^4}$.`,
    },
    {
      kind: 'manipulate', title: 'מכוונים את הקבוע',
      text: r`מחפשים קדומה של $\dfrac{3x}{x^2+4}$ (מקווקו), מהצורה $k\ln(x^2+4)$. כוונו את $k$ עד שה**נגזרת** שלה (קו מלא) תתלכד עם המקווקו.`,
      widget: {
        label: 'שני גרפים: המטרה במקווקו, והנגזרת של k כפול לן במלא. שניהם עוברים בראשית', x: [-6, 6], y: [-1.6, 1.6], aspect: 0.6,
        params: [{ id: 'k', label: '$k$', min: 0, max: 3, step: 0.5, init: 0.5 }],
        draw: ({ k }) => [fn((x) => (2 * k * x) / (x * x + 4)), fn((x) => (3 * x) / (x * x + 4), 'b', { dash: true })],
        read: ({ k }) => [r`$\left(${k}\ln(x^2+4)\right)'=\dfrac{${2 * k}x}{x^2+4}$`],
      },
      goal: ({ k }) => k === 1.5, solution: { k: 1.5 },
      near: [
        { when: ({ k }) => k === 3, say: r`$3$ הוא המקדם שבאינטגרל. אבל הגזירה מוסיפה כופל משלה. ראו את המונה למטה.` },
        { when: ({ k }) => k < 1.5, say: r`הקו המלא עדיין שטוח מדי. הגדילו את $k$.` },
        { when: ({ k }) => k > 1.5, say: r`הקו המלא כבר גבוה מהמקווקו. הקטינו.` },
      ],
      help: {
        nudge: r`הסתכלו על המונה שמתחת לציור. צריך להיות $3x$.`,
        sub: { ask: r`הנגזרת של $\ln(x^2+4)$ היא $\frac{2x}{x^2+4}$. בכמה כופלים $2x$ כדי לקבל $3x$?`, options: [{ text: r`$\frac32$`, ok: true, say: r`$\frac32\cdot2x=3x$.` }, { text: r`$3$`, say: r`$3\cdot2x=6x$.` }] },
        explain: r`$2k=3$, ולכן $k=\frac32$.`,
      },
      done: r`$\displaystyle\int\frac{3x}{x^2+4}\,dx=\frac32\ln(x^2+4)+C$. הקבוע תמיד: מה שיש, חלקי מה שצריך.`,
    },
    {
      kind: 'input', title: 'עם גבולות',
      text: r`חשבו: $\displaystyle\int_0^2\frac{3x}{x^2+4}\,dx$.`,
      answer: { kind: 'number', value: 1.5 * Math.log(2), display: '3ln(2)/2' },
      wrong: [
        { value: 3 * Math.log(2), say: r`בדקו שני דברים: הקבוע הוא $\frac32$ ולא $3$, ו־$\ln8-\ln4$ הוא $\ln2$, לא $\ln(8-4)$.` },
        { value: 1.5 * Math.log(8), say: r`זה הערך בגבול העליון. גם ב־$x=0$ יש ערך: $\ln4$.` },
        { value: Math.log(2), say: r`הלוגריתם נכון, אבל הקבוע $\frac32$ נעלם.` },
      ],
      help: {
        nudge: r`הציבו $x=2$ ו־$x=0$ בתוך $\frac32\ln(x^2+4)$.`,
        sub: { ask: r`$\ln8-\ln4=$`, options: [{ text: r`$\ln2$`, ok: true, say: r`לוגריתם של מנה.` }, { text: r`$\ln4$`, say: r`חיסרתם את המספרים במקום לחלק.` }] },
        explain: r`$\frac32(\ln8-\ln4)=\frac32\ln2\approx1.04$.`,
      },
      done: r`$x^2+4$ חיובי תמיד, ולכן לא היה צורך בערך מוחלט.`,
    },
    {
      kind: 'find', title: 'חילוק אסור',
      text: r`תלמידה ניסתה לחשב את $\displaystyle\int\frac1{x^2+1}\,dx$:`,
      lines: [
        { text: r`$f=x^2+1$, $\;f'=2x$`, say: 'השורה תקינה.' },
        { text: r`חסר $2x$, אז נחלק בו: $\dfrac1{2x}\displaystyle\int\frac{2x}{x^2+1}dx$`, wrong: true, say: r`$\frac1{2x}$ תלוי ב־$x$, ולכן אסור להוציא אותו מהאינטגרל.` },
        { text: r`$=\dfrac{\ln(x^2+1)}{2x}+C$`, say: r`האינטגרל שנשאר חושב נכון. הבעיה בשורה שלפני.` },
      ],
      help: { nudge: r`מה מותר להוציא מחוץ לאינטגרל?`, explain: r`רק מספר יוצא מהאינטגרל. גזירה של התוצאה לפי כלל המנה לא תחזיר $\frac1{x^2+1}$.` },
      done: r`האינטגרל הזה פשוט לא מתאים לתבנית, ולא יופיע לבדו בבחינה. זיהוי כולל גם לדעת מתי **לא**.`,
    },
    {
      kind: 'match', title: 'איזו תבנית?',
      text: 'רק לזהות, בלי לחשב.',
      pairs: [
        { left: r`$\dfrac{\ln^4x}x$`, right: r`$f'\cdot f^n$`, hint: r`$\frac1x$ היא הנגזרת של מי? ומה מועלה בחזקה?` },
        { left: r`$\dfrac{e^x}{e^x+5}$`, right: r`$\dfrac{f'}f$`, hint: r`גזרו את המכנה.` },
        { left: r`$\dfrac{e^{1/x}}{x^2}$`, right: r`$f'\cdot e^f$, חסר מינוס`, hint: r`הנגזרת של $\frac1x$ היא $-\frac1{x^2}$.` },
        { left: r`$\dfrac{\ln x+2}5$`, right: 'אף תבנית', hint: r`האם מופיעה כאן $\frac1x$?` },
      ],
      help: { nudge: r`מה ״כלוא״ בחזקה, במכנה או במעריך? גזרו אותו בצד.`, explain: r`$f=\ln x$, $\;f=e^x+5$, $\;f=\frac1x$. באחרון אין $\frac1x$ שיכול לשמש נגזרת.` },
      done: r`״חסר מינוס״ הוא קבוע $-1$: $\displaystyle\int\frac{e^{1/x}}{x^2}dx=-e^{1/x}+C$.`,
    },
    {
      kind: 'input', title: 'מסיימים עם לוגריתם',
      text: r`חשבו: $\displaystyle\int_1^e\frac{\ln^4x}x\,dx$.`,
      answer: { kind: 'number', value: 0.2, display: '1/5' },
      wrong: [
        { value: 0.25, say: r`מעלים את המעריך ב־$1$, ומחלקים במעריך **החדש**.` },
        { value: 1, say: r`$\ln^5e=1$, נכון. נשאר לחלק במעריך.` },
        { value: 4, say: r`נראה שגזרתם: $4\ln^3x$. כאן עולים במעריך.` },
        { value: 5, say: r`מחלקים ב־$5$, לא כופלים.` },
      ],
      help: {
        nudge: r`$f=\ln x$, $\;f'=\frac1x$. התבנית היא $f'\cdot f^4$.`,
        sub: { ask: r`מהי קדומה של $f'\cdot f^4$?`, options: [{ text: r`$\dfrac{f^5}5$`, ok: true, say: r`עכשיו $f=\ln x$, מ־$x=1$ עד $x=e$.` }, { text: r`$4f^3$`, say: r`זו גזירה, לא אינטגרציה.` }] },
        explain: r`$\left[\dfrac{\ln^5x}5\right]_1^e=\dfrac{1-0}5=\dfrac15$.`,
      },
      done: r`$\ln1=0$ ו־$\ln e=1$, ולכן ההצבה קצרה.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: r`איך תבדקו אם אפשר לפתור אינטגרל בזיהוי, ומה עושים אם הנגזרת מופיעה ״כמעט״?`,
      points: ['מזהים מה כלוא: במעריך, במכנה או בחזקה', 'גוזרים אותו בצד ומחפשים את התוצאה ככופל', 'חסר מספר: מתקנים. חסר ביטוי עם x: לא מתאים'],
      model: r`שואלים מה נמצא בתוך המעריך, המכנה או החזקה, וקוראים לו $f$. גוזרים אותו בצד. אם $f'$ מופיעה באינטגרל ככופל, אפילו עד כדי מספר, כותבים את הקדומה לפי התבנית ומתקנים במספר. אם חסר משהו שתלוי ב־$x$, התבנית לא מתאימה.`,
    },
  ],
  takeaways: [r`$f'e^f\to e^f$, $\quad\dfrac{f'}f\to\ln|f|$, $\quad f'f^n\to\dfrac{f^{n+1}}{n+1}$`, r`מוציאים מהאינטגרל רק מספרים.`],
});
