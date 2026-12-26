import { guided } from '../../types';
import { deg, gauss, plane, terms } from '../_kit';
const r = String.raw;

export default guided({
  goal: 'להוכיח שסדרה שנבנתה מסדרה הנדסית היא הנדסית, ולמצוא את המנה שלה',
  minutes: 7,
  steps: [
    {
      kind: 'predict', title: 'סדרה חדשה מסדרה ישנה',
      text: r`$a_n$ היא הספירלה שבציור. מגדירים $b_n=a_n\cdot\overline{a_n}$. איפה יהיו הנקודות $b_n$?`,
      figure: gauss(3.4, 'ספירלה נפתחת של שבעה איברים', terms([1, 20], [1.2, 50], 7, { labels: [1, 2, 3] }), 0.85),
      options: [
        { text: r`על ספירלה אחרת`, say: r`בדקו: מה הזווית של $z\overline z$?` },
        { text: r`על הציר הממשי`, say: r`מה שמסתובב קדימה ב־$z$ מסתובב לאחור ב־$\overline z$.` },
        { text: r`על מעגל`, say: r`לשם כך המודול צריך להישאר קבוע. $|a_n|$ גדל כאן.` },
      ],
      reveal: r`$a_n\overline{a_n}=|a_n|^2$: מספר ממשי וחיובי. הספירלה התיישרה לסדרה ממשית $1,\ 1.44,\ 2.07,\ldots$. האם היא הנדסית?`,
    },
    {
      kind: 'blanks', title: 'מוכיחים עם n כללי',
      text: r`$b_n=a_n\overline{a_n}$. בדקו את היחס בין שני איברים סמוכים.`,
      lines: [r`$\dfrac{b_{n+1}}{b_n}=\dfrac{a_{n+1}}{a_n}\cdot\dfrac{\overline{a_{n+1}}}{\overline{a_n}}$`, r`$=q\cdot[[1]]$`, r`$=[[2]]$`],
      blanks: [
        { answer: r`\overline q`, others: [{ tex: 'q', say: r`גם על המנה מופעל צמוד: $\dfrac{\overline{a_{n+1}}}{\overline{a_n}}=\overline{\left(\dfrac{a_{n+1}}{a_n}\right)}$.` }, { tex: r`\frac1q`, say: r`צמוד הוא לא הופכי. הם מתלכדים רק כאשר $|q|=1$.` }] },
        { answer: r`|q|^2`, others: [{ tex: 'q^2', say: r`$q\overline q$ אינו $q\cdot q$. למשל $i\cdot\overline i=1$, ואילו $i^2=-1$.` }, { tex: '|q|', say: r`$q\overline q=a^2+b^2$, בלי שורש.` }] },
      ],
      help: { nudge: r`צמוד של מנה הוא מנה של צמודים.`, explain: r`$\dfrac{b_{n+1}}{b_n}=q\,\overline q=|q|^2$.` },
      done: r`$|q|^2$ אינו תלוי ב־$n$. זה כל מה שצריך כדי לומר ״הנדסית״.`,
    },
    {
      kind: 'match', title: 'עושים למנה אותו דבר',
      text: r`$a_n$ הנדסית עם $q=3i$. התאימו לכל סדרה חדשה את המנה שלה.`,
      pairs: [
        { left: r`$a_n\overline{a_n}$`, right: r`$9$`, hint: r`$q\overline q$.` },
        { left: r`$\overline{a_n}$`, right: r`$-3i$`, hint: r`הצמוד של המנה.` },
        { left: r`$a_n^2$`, right: r`$-9$`, hint: r`המנה בריבוע. $i^2=-1$.` },
        { left: r`$\dfrac{a_n}{|a_n|}$`, right: r`$i$`, hint: r`חלקו את $q$ במודול שלה.` },
      ],
      help: { nudge: r`מה שעשו ל־$a_n$, עשו גם ל־$q$.`, explain: r`$|3i|^2=9$; $\ \overline{3i}=-3i$; $\ (3i)^2=-9$; $\ \frac{3i}3=i$.` },
      done: r`מודול, צמוד, חזקה והופכי ״עוברים דרך״ כפל. לכן הם מעבירים סדרה הנדסית לסדרה הנדסית.`,
    },
    {
      kind: 'manipulate', title: 'מחלקים במודול',
      text: r`הנקודות המסומנות הן $c_n=\dfrac{a_n}{|a_n|}$. כוונו כך שיהיו ל־$c_n$ בדיוק **שלוש** נקודות שונות.`,
      widget: {
        ...plane(2.7, 'ספירלה של תשעה איברים, ועל מעגל היחידה הנקודות שהתקבלו מחלוקה במודול', 0.95),
        params: [{ id: 'p', label: '$|q|$', min: 0.8, max: 1.2, step: 0.1, init: 1.1 }, { id: 't', label: r`$\arg q$`, min: 20, max: 180, step: 20, init: 40, show: deg }],
        draw: ({ p, t }) => [{ m: 'ring', at: [0, 0], r: 1, dash: true }, ...terms([1.3, 30], [p, t], 9, { labels: [], color: 'muted' }), ...terms([1, 30], [1, t], 18, { labels: [], color: 'b', path: false })],
      },
      goal: ({ t }) => t === 120, solution: { p: 1.1, t: 120 },
      near: [
        { when: ({ p, t }) => p !== 1.1 && t === 40, say: r`הספירלה השתנתה, אבל $c_n$ נשארו במקום. $|q|$ מצטמצם. נסו את הזווית.` },
        { when: ({ t }) => t === 60, say: r`כאן יש שש נקודות. צריך צעד גדול יותר.` },
        { when: ({ t }) => t === 180, say: r`כאן יש רק שתי נקודות, זו מול זו.` },
        { when: () => true, say: r`ספרו את הנקודות על מעגל היחידה. שלוש נקודות פירושן שלושה צעדים להקפה.` },
      ],
      help: {
        nudge: r`$c_n$ היא סדרה הנדסית עם מנה $\text{cis}\,\theta$. מתי היא חוזרת אחרי שלושה צעדים?`,
        sub: { ask: r`$3\theta=360^\circ$. מהי $\theta$?`, options: [{ text: r`$120^\circ$`, ok: true, say: r`משולש שווה צלעות.` }, { text: r`$60^\circ$`, say: r`$3\cdot60=180$, רק חצי הקפה.` }] },
        explain: r`$\arg q=120^\circ$, עם כל $|q|$.`,
      },
      done: r`החלוקה במודול מוחקת את המתיחה ומשאירה רק סיבוב. לכן $c_1+c_2+c_3=0$, אף שסכום ה־$a_n$ אינו אפס כאשר $|q|\ne1$.`,
    },
    {
      kind: 'input', title: 'סכום של סדרה נגזרת',
      text: r`בסדרה אינסופית $a_1=1-3i$ ו־$q=\dfrac{1+2i}5$. חשבו את $a_1\overline{a_1}+a_2\overline{a_2}+a_3\overline{a_3}+\cdots$`,
      answer: { kind: 'number', value: 12.5, display: r`\frac{25}{2}` },
      wrong: [
        { value: 10, say: r`זה המחובר הראשון, $|a_1|^2$.` },
        { value: 10 / (1 - 1 / Math.sqrt(5)), say: r`השתמשתם ב־$|q|$. מנת הסדרה $a_n\overline{a_n}$ היא $|q|^2$.` },
        { value: 8, say: r`$10\cdot\frac45$. בנוסחה **מחלקים** ב־$1-\frac15$.` },
      ],
      help: {
        nudge: r`הסדרה ממשית. מצאו איבר ראשון ומנה.`,
        sub: { ask: r`$|q|^2=\dfrac{1+4}{25}$. כמה זה?`, options: [{ text: r`$\dfrac15$`, ok: true, say: r`קטן מ־$1$, ויש סכום.` }, { text: r`$1$`, say: r`גם המכנה מועלה בריבוע: $25$.` }] },
        explain: r`$b_1=|1-3i|^2=10$, המנה $\frac15$, והסכום $\dfrac{10}{1-\frac15}=\dfrac{25}2$.`,
      },
      done: r`סדרה מרוכבת נכנסה, מספר ממשי אחד יצא. לא היה צורך לחשב אף $a_n$.`,
    },
    {
      kind: 'choice', title: 'מי עוד הנדסית?',
      text: r`$a_n$ הנדסית עם $a_1\ne0$ ו־$q=2+i$. איזו מהסדרות גם היא הנדסית?`,
      options: [
        { text: r`$a_n+a_{n+1}$`, ok: true, say: r`$a_n(1+q)$: כל איבר הוכפל באותו מספר.` },
        { text: r`$a_n+3$`, say: r`נסו $a_1=1$: $\ 4,\ 5+i,\ 6+4i$. היחס לא קבוע.` },
        { text: r`$n\cdot a_n$`, say: r`היחס הוא $\frac{n+1}n\,q$, והוא תלוי ב־$n$.` },
        { text: r`$\text{Re}(a_n)$`, say: r`נסו $a_1=1$: $\ 1,2,3,2$. החלק הממשי לא ״עובר דרך״ כפל.` },
      ],
      help: { nudge: r`הוציאו $a_n$ מחוץ לסוגריים. מה נשאר, והאם הוא תלוי ב־$n$?`, explain: r`$a_n+a_{n+1}=a_n(1+q)$, ולכן היחס בין איברים סמוכים הוא $q$.` },
      done: r`כפל בקבוע שומר על המנה. חיבור קבוע הורס אותה.`,
    },
    {
      kind: 'find', title: 'הוכחה שלא תקבל ניקוד מלא',
      text: r`״$a_1=2$, $q=1+i$. הוכיחו ש־$b_n=|a_n|^2$ הנדסית.״`,
      lines: [
        { text: r`$b_1=4,\ b_2=8,\ b_3=16$`, say: r`החישוב נכון.` },
        { text: r`$\frac{b_2}{b_1}=\frac{b_3}{b_2}=2$`, say: r`החישוב נכון.` },
        { text: r`לכן $b_n$ סדרה הנדסית`, wrong: true, say: r`נבדקו שלושה איברים. מה עם $b_{57}$ ו־$b_{58}$?` },
        { text: r`המנה שלה היא $2$`, say: r`זה המספר הנכון, $|1+i|^2$. חסר הנימוק לכל $n$.` },
      ],
      help: { nudge: r`״הוכיחו״ פירושו לכל $n$.`, explain: r`$\dfrac{b_{n+1}}{b_n}=\dfrac{|a_{n+1}|^2}{|a_n|^2}=|q|^2=2$ לכל $n$, ולכן $b_n$ הנדסית.` },
      done: r`דוגמאות עוזרות לנחש את המנה. ההוכחה היא שורה אחת עם $n$ כללי.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם',
      text: r`בשאלה מוגדרת סדרה חדשה $b_n$. איך מוכיחים שהיא הנדסית ומה כותבים בסוף?`,
      points: [r`כותבים $\frac{b_{n+1}}{b_n}$ עם $n$ כללי`, r`מגיעים לביטוי שיש בו רק $q$`, r`מסכמים: היחס אינו תלוי ב־$n$`],
      model: r`כותבים את היחס $\frac{b_{n+1}}{b_n}$ לכל $n$, ומקבצים כך שיופיע $\frac{a_{n+1}}{a_n}=q$. אם נשאר ביטוי בלי $n$, הוא המנה החדשה, וכותבים ״היחס אינו תלוי ב־$n$, ולכן הסדרה הנדסית״. אחר כך מחשבים $b_1$ ואפשר לסכם.`,
    },
  ],
  takeaways: [r`$a_n\overline{a_n}$: מנה $|q|^2$. $\ \dfrac{a_n}{|a_n|}$: מנה $\text{cis}\,\theta$.`, r`הוכחה: יחס עם $n$ כללי, ומשפט מסכם.`],
});
