import { guided } from '../../types';
const r = String.raw;
export default guided({
  goal: 'לחשב אורכים בלי לאבד דיוק בדרך',
  minutes: 6,
  steps: [
    {
      kind: 'predict', title: 'כמעט שווים?', text: r`צלע אחת היא $\sqrt{90}$ והשנייה $3\sqrt{10}$. במחשבון יצא $9.49$ לראשונה. לשנייה חישבו $3\cdot3.2=9.6$. האם הצלעות שוות?`,
      options: [
        { text: 'לא, יש הפרש', say: r`ההפרש הגיע מהעיגול $\sqrt{10}\approx3.2$, ולא מהצלעות.` },
        { text: 'כן', say: r`נבדוק בלי מחשבון: $90=9\cdot10$.` },
        { text: 'אי אפשר לדעת', say: r`עם העיגולים באמת אי אפשר. עם השורשים עצמם אפשר.` },
      ],
      reveal: r`$\sqrt{90}=\sqrt{9\cdot10}=3\sqrt{10}$. אותו מספר בדיוק. העיגול יצר הפרש שלא היה.`,
    },
    {
      kind: 'find', title: 'השורה ששברה את ההוכחה', text: r`נתון $AB=\sqrt{63}$ ו־$BC=\sqrt7+\sqrt{28}$. תלמיד רצה להראות ש־$AB=BC$:`,
      lines: [
        { text: r`$\sqrt{63}=3\sqrt7$`, say: r`תקין: $63=9\cdot7$.` },
        { text: r`$\sqrt{28}=2\sqrt7$`, say: r`תקין: $28=4\cdot7$.` },
        { text: r`$BC\approx2.6+5.3=7.9$`, wrong: true, say: r`כאן עברו לקירובים. אפשר היה לכתוב $\sqrt7+2\sqrt7=3\sqrt7$ ולסיים.` },
        { text: r`$AB=3\sqrt7\approx7.8$, ולכן הצלעות שונות`, say: r`עוד עיגול, והמסקנה נובעת ממה שקרה בשורה הקודמת.` },
      ],
      help: { nudge: 'באיזו שורה נעלם השורש?', explain: r`$BC=\sqrt7+2\sqrt7=3\sqrt7=AB$. לא היה צורך במחשבון.` },
      done: r`בהוכחה השורש נשאר עד הסוף.`,
    },
    {
      kind: 'blanks', title: 'מפנים את המכנה', text: r`כתבו את $\dfrac{20}{\sqrt{10}}$ בלי שורש במכנה.`,
      lines: [r`$\dfrac{20}{\sqrt{10}}\cdot\dfrac{[[1]]}{[[1]]}=\dfrac{20\sqrt{10}}{[[2]]}$`, r`$=[[3]]$`],
      blanks: [
        { answer: r`\sqrt{10}`, others: [{ tex: '10', say: r`אז במכנה יישאר $10\sqrt{10}$. השורש עוד שם.` }, { tex: '20', say: r`כפל ב־$20$ לא נוגע בשורש שבמכנה.` }] },
        { answer: '10', others: [{ tex: '100', say: r`$\sqrt{10}\cdot\sqrt{10}=\sqrt{100}$, וזה $10$.` }, { tex: r`\sqrt{20}`, say: r`$\sqrt{10}\cdot\sqrt{10}$ הוא כפל, לא חיבור.` }] },
        { answer: r`2\sqrt{10}`, others: [{ tex: r`\sqrt2`, say: r`מצמצמים מספר במספר: $20:10$. השורש נשאר.` }, { tex: r`10\sqrt{10}`, say: r`$20:10=2$.` }] },
      ],
      help: { nudge: r`במה כופלים את $\sqrt{10}$ כדי לקבל מספר שלם?`, explain: r`$\frac{20\sqrt{10}}{10}=2\sqrt{10}$.` },
      done: r`כפלנו ב־$\frac{\sqrt{10}}{\sqrt{10}}$, שהוא $1$. לכן הערך לא השתנה.`,
    },
    {
      kind: 'match', title: 'משפחה אחת', text: r`כל האורכים האלה הם כפולות של $\sqrt6$. התאימו.`,
      pairs: [
        { left: r`$\sqrt{24}$`, right: r`$2\sqrt6$`, hint: r`$24=4\cdot6$.` },
        { left: r`$\dfrac{18}{\sqrt6}$`, right: r`$3\sqrt6$`, hint: r`כפלו מונה ומכנה ב־$\sqrt6$.` },
        { left: r`$\sqrt6+\sqrt{54}$`, right: r`$4\sqrt6$`, hint: r`$54=9\cdot6$.` },
        { left: r`$\sqrt2\cdot\sqrt{75}$`, right: r`$5\sqrt6$`, hint: r`אחדו: $\sqrt{150}$.` },
      ],
      help: { nudge: r`הביאו כל אחד לצורה ״מספר כפול $\sqrt6$״.`, explain: r`$2\sqrt6$, $\;\frac{18\sqrt6}6=3\sqrt6$, $\;\sqrt6+3\sqrt6=4\sqrt6$, $\;\sqrt{25\cdot6}=5\sqrt6$.` },
      done: r`כשכולם באותה צורה, השוואה וחיבור הם עניין של מספרים שלמים.`,
    },
    {
      kind: 'input', title: 'שטח', text: r`צלעות של מלבן: $5\sqrt3$ ו־$\sqrt{12}$. מה השטח?`, answer: { kind: 'number', value: 30, display: '30' },
      wrong: [{ value: 180, say: r`$\sqrt3\cdot\sqrt{12}=\sqrt{36}$. זה $6$, לא $36$.` }, { value: 36, say: r`$\sqrt{36}=6$, ואל תשכחו את ה־$5$.` }, { value: 6, say: r`זו מכפלת השורשים. נשאר לכפול ב־$5$.` }],
      help: { nudge: r`שורש כפול שורש, ואז כפול $5$.`, sub: { ask: r`$\sqrt3\cdot\sqrt{12}$ שווה ל־`, options: [{ text: '$6$', ok: true, say: r`$\sqrt{36}=6$.` }, { text: r`$\sqrt{15}$`, say: r`חיברתם. בכפל שורשים כופלים את מה שבפנים.` }] }, explain: r`$5\cdot\sqrt{36}=5\cdot6=30$.` },
      done: r`עם עיגולים היה יוצא משהו קרוב ל־$30$, ולא היינו יודעים שהוא בדיוק $30$.`,
    },
    {
      kind: 'choice', title: 'מתי מותר לעגל?', text: r`ההיקף המדויק יצא $7\sqrt2+3$, והשאלה ביקשה שתי ספרות אחרי הנקודה. מה עושים?`,
      options: [
        { text: r`מחשבים $7\sqrt2+3$ במחשבון ומעגלים את התוצאה: $12.90$`, ok: true, say: r`עיגול אחד, בסוף.` },
        { text: r`מעגלים $\sqrt2\approx1.4$ ומחשבים: $12.80$`, say: r`השגיאה בעיגול הוכפלה ב־$7$, והתשובה זזה ב־$0.1$.` },
        { text: r`כותבים $10\sqrt2$`, say: r`$3$ אינו כפולה של $\sqrt2$, ולכן אי אפשר לצרף אותו.` },
      ],
      help: { nudge: r`כמה פעמים כדאי לעגל?`, explain: r`מעגלים פעם אחת, אחרי כל החישובים: $7\sqrt2+3\approx12.90$.` },
      done: r`אם לא ביקשו לעגל, $7\sqrt2+3$ היא התשובה.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`חבר אומר: ״$\sqrt{10}$ זו לא תשובה, זה תרגיל״. מה תענו לו?`,
      points: [r`$\sqrt{10}$ הוא מספר מדויק`, 'עיגול באמצע מגדיל שגיאות', 'מעגלים רק בסוף, אם ביקשו'],
      model: r`$\sqrt{10}$ הוא המספר שהריבוע שלו בדיוק $10$. $3.16$ הוא רק קירוב. אם מציבים אותו בהמשך החישוב, השגיאה גדלה, ושני אורכים שווים יכולים להיראות שונים. לכן מעגלים פעם אחת, בסוף.`,
    },
  ],
  takeaways: ['השורש נשאר עד הסוף, ומעגלים פעם אחת.', r`$\frac b{\sqrt a}=\frac{b\sqrt a}a$: כפלנו ב־$1$.`],
});
