import { guided } from '../../types';
import { atan, cos, pic, sin, tan } from '../../../topics/g10-trig/draw';
const r = String.raw;
const num = (value: number) => ({ kind: 'number' as const, value, display: value.toFixed(2), tol: 0.02 });
const h = 9 * sin(48);
const main = pic({
  alt: 'משולש ABC עם גובה AD. AB שווה 9, זווית B 48 מעלות, DC שווה 11', pts: { B: [0, 0], D: [9 * cos(48), 0], C: [9 * cos(48) + 11, 0], A: [9 * cos(48), h] },
  of: ['ABC'], dash: ['AD'], right: ['ADC'], s: { AB: '9', DC: '11' }, a: { CBA: '48°', BCA: 'γ' },
});

export default guided({
  goal: 'לתכנן דרך בשני משולשים שיש להם צלע משותפת, ולבחור כלי בכל צעד',
  minutes: 8,
  steps: [
    {
      kind: 'predict', title: 'איפה מתחילים',
      text: r`$AD$ הוא גובה. מחפשים את $\gamma$. באיזה משולש הייתם מתחילים לחשב?`, figure: main,
      options: [
        { text: r`ב־$\triangle ADC$, כי שם נמצאת $\gamma$`, say: r`שם נמצאת המטרה. נבדוק אם יש שם מספיק נתונים כדי לחשב.` },
        { text: r`ב־$\triangle ABD$`, say: r`נבדוק מה ידוע בו.` },
        { text: r`ב־$\triangle ABC$ כולו`, say: r`הוא אינו ישר זווית, ולכן שלושת היחסים לא הוגדרו בו.` },
      ],
      reveal: r`ב־$\triangle ADC$ ידועה רק צלע אחת. ב־$\triangle ABD$ ידועות צלע וזווית, ולכן מתחילים שם, גם אם המטרה נמצאת במשולש אחר.`,
    },
    {
      kind: 'choice', title: 'איזה אורך מחשבים קודם',
      text: r`איזה אורך כדאי לחשב ב־$\triangle ABD$ כדי לעבור ל־$\triangle ADC$?`, figure: main,
      options: [
        { text: '$AD$', ok: true, say: r`הוא צלע בשני המשולשים.` },
        { text: '$BD$', say: r`אפשר לחשב אותו, אבל הוא לא שייך ל־$\triangle ADC$ ולא יעזור שם.` },
        { text: '$BC$', say: r`$BC$ היא צלע במשולש הגדול בלבד.` },
      ],
      help: { nudge: 'חפשו קטע ששייך לשני המשולשים הקטנים.', explain: r`$AD$ הוא ניצב גם ב־$\triangle ABD$ וגם ב־$\triangle ADC$.` },
      done: r`צלע משותפת היא הדרך לעבור ממשולש למשולש.`,
    },
    {
      kind: 'input', title: 'צעד ראשון',
      text: r`ב־$\triangle ABD$: $AB=9$ הוא היתר ו־$\sphericalangle B=48^\circ$. חשבו את $AD$.`, figure: main,
      before: 'AD=', answer: num(h),
      wrong: [
        { value: 9 * cos(48), say: r`זה $BD$, הניצב ליד הזווית. $AD$ נמצא מולה.` },
        { value: 9 * tan(48), say: r`$9$ הוא היתר, ולכן טנגנס לא מתאים.` },
        { value: 9 / sin(48), say: r`יצא יותר מ־$9$, אבל $AD$ ניצב. הנעלם במונה, אז כופלים.` },
      ],
      help: {
        nudge: r`$AD$ מול הזווית $B$, ו־$AB$ הוא היתר.`,
        sub: { ask: 'מול ויתר, איזו פונקציה?', options: [{ text: 'סינוס', ok: true, say: r`$\sin48^\circ=\frac{AD}9$.` }, { text: 'קוסינוס', say: 'קוסינוס הוא ליד חלקי יתר.' }] },
        explain: r`$AD=9\sin48^\circ\approx6.69$.`,
      },
      done: r`השאירו את $6.6883$ בזיכרון המחשבון והמשיכו איתו, ולא עם $6.69$. עיגול באמצע הדרך משנה מעט את התשובה הסופית.`,
    },
    {
      kind: 'input', title: 'צעד שני',
      text: r`עכשיו ב־$\triangle ADC$ ידועים שני הניצבים: $AD=9\sin48^\circ$ ו־$DC=11$. חשבו את $\gamma$ במעלות.`, figure: main,
      before: r`\gamma=`, answer: { kind: 'number', value: atan(h / 11), display: `${atan(h / 11).toFixed(2)}^\\circ`, tol: 0.1 },
      wrong: [
        { value: atan(11 / h), say: r`השבר הפוך. מול $\gamma$ נמצא $AD$, ולידה $DC$.` },
        { value: (Math.asin(h / 11) * 180) / Math.PI, say: r`$11$ הוא ניצב. היתר כאן הוא $AC$, והוא לא ידוע.` },
      ],
      help: {
        nudge: 'שני ניצבים, ומחפשים זווית.',
        sub: { ask: r`מי נמצא מול $\gamma$?`, options: [{ text: '$AD$', ok: true, say: r`כן, ולכן $\tan\gamma=\frac{AD}{11}$.` }, { text: '$DC$', say: r`$DC$ נוגע ב־$C$, ולכן הוא ליד.` }] },
        explain: r`$\tan\gamma=\frac{9\sin48^\circ}{11}\approx0.6080$, ולכן $\gamma\approx31.30^\circ$.`,
      },
      done: r`$DC$ ארוך מ־$AD$, ולכן $\gamma\lt45^\circ$. מתאים.`,
    },
    {
      kind: 'match', title: 'כלי לכל מצב',
      text: r`משולש ישר זווית. התאימו לכל מצב את הכלי הישיר ביותר.`,
      pairs: [
        { left: 'ידועים שני ניצבים, חסר יתר', right: 'פיתגורס', hint: 'שלוש צלעות, בלי אף זווית חדה.' },
        { left: 'ידועים ניצב ויתר, חסרה זווית', right: r`$\sin^{-1}$ או $\cos^{-1}$`, hint: 'שתי צלעות נותנות יחס. צריך לחזור ממנו לזווית.' },
        { left: 'ידועות זווית חדה וצלע, חסרה צלע', right: r`$\sin$, $\cos$ או $\tan$`, hint: 'הזווית נותנת יחס, והצלע נותנת גודל.' },
        { left: 'ידועה זווית חדה אחת, חסרה השנייה', right: r`משלימים ל־$90^\circ$`, hint: 'סכום הזוויות במשולש מספיק.' },
      ],
      help: { nudge: 'שאלו אם יש זווית חדה בנתונים או בשאלה.', explain: 'רק צלעות: פיתגורס. זווית חסרה מצלעות: פונקציה הפוכה. צלע מתוך זווית: פונקציה רגילה. שתי הזוויות: השלמה.' },
      done: 'הכלי נקבע לפי מה שידוע ומה שחסר, לא לפי איך שהמשולש נראה.',
    },
    {
      kind: 'order', title: 'בונים תכנית',
      text: r`$\sphericalangle C=90^\circ$, $D$ על $BC$, $CD=3$, $\sphericalangle ADC=65^\circ$, $\sphericalangle B=40^\circ$. מחפשים את $AB$. סדרו.`,
      figure: pic({ alt: 'משולש ישר זווית ABC, הזווית הישרה ב־C, D על BC. CD שווה 3, זווית ADC 65 מעלות, זווית B 40 מעלות', pts: { C: [0, 0], A: [0, 3 * tan(65)], D: [3, 0], B: [(3 * tan(65)) / tan(40), 0] }, of: ['ABC'], lines: ['AD'], right: ['ACB'], s: { CD: '3', AB: '?' }, a: { ADC: '65°', ABC: '40°' } }),
      lines: [
        { text: r`ב־$\triangle ACD$ יש צלע וזווית, ולכן מתחילים בו.`, why: 'קודם מוצאים משולש שאפשר לפתור.' },
        { text: r`$AC=3\tan65^\circ$`, why: r`$AC$ היא הצלע המשותפת, ומחשבים אותה במשולש הקטן.` },
        { text: r`ב־$\triangle ABC$: $\sin40^\circ=\frac{AC}{AB}$`, why: r`רק אחרי ש־$AC$ ידועה אפשר להשתמש במשולש הגדול.` },
        { text: r`$\begin{aligned}&AB=\frac{3\tan65^\circ}{\sin40^\circ}\\&\approx10.01\end{aligned}$`, why: 'העיגול בא רק בסוף.' },
      ],
      help: { nudge: r`$AB$ נמצאת במשולש הגדול, אבל ידועה בו רק זווית.`, explain: r`משולש קטן, צלע משותפת, משולש גדול, עיגול.` },
      done: r`הביטוי $3\tan65^\circ$ עבר כמו שהוא לשורה האחרונה, בלי עיגול בדרך.`,
    },
    {
      kind: 'find', title: 'איפה נפלה הטעות?',
      text: r`$CM$ הוא תיכון ליתר $AB$ במשולש ישר זווית $ABC$. $CM=10$, $AC=12$. תלמיד חיפש את $\sphericalangle A$:`,
      lines: [
        { text: r`$AM=MB=10$`, say: r`תקין. התיכון ליתר שווה למחצית היתר.` },
        { text: r`$AB=20$`, say: r`תקין: פעמיים $10$.` },
        { text: r`$\cos A=\frac{AC}{AM}=\frac{12}{10}$`, wrong: true, say: r`$\triangle ACM$ אינו ישר זווית. צריך את היתר השלם: $\frac{12}{20}$.` },
        { text: r`אין זווית כזאת, ולכן יש טעות בנתונים.`, say: r`המסקנה נובעת מהשורה הקודמת. הנתונים בסדר, והבעיה התחילה שם.` },
      ],
      help: { nudge: r`באיזה משולש השתמש, והאם יש בו זווית ישרה?`, explain: r`הזווית הישרה היא ב־$\triangle ABC$: $\cos A=\frac{12}{20}=0.6$, ולכן $\sphericalangle A\approx53.13^\circ$.` },
      done: r`לפני כל $\sin,\cos,\tan$ שאלו: איפה הזווית הישרה של המשולש הזה?`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: 'יש ציור עם שני משולשים, והנעלם נמצא במשולש שאין בו מספיק נתונים. מה עושים?',
      points: ['סופרים נתונים בכל משולש ישר זווית', 'מתחילים במשולש שיש בו שני נתונים, אחד מהם צלע', 'עוברים דרך הצלע המשותפת, בלי לעגל'],
      model: r`בודקים בכל משולש ישר זווית מה ידוע. מתחילים בזה שיש בו צלע ועוד נתון אחד. מחשבים בו את הצלע שמשותפת למשולש השני, ואיתה ממשיכים. לא מעגלים עד התשובה הסופית.`,
    },
  ],
  takeaways: [r`משולש ישר זווית נפתר משני נתונים, שלפחות אחד מהם צלע.`, r`עוברים ממשולש למשולש דרך צלע משותפת, ומעגלים רק בסוף.`],
});
