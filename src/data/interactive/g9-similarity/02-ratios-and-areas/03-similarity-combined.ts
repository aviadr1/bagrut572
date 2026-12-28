import { guided } from '../../types';
const r = String.raw;

export default guided({
  goal: 'לזהות משולשים דומים בטרפז ובמשולש ישר זווית ולשלב חישובי אורכים ושטחים',
  minutes: 6,
  steps: [
    {
      kind: 'choice',
      title: 'שעון חול בטרפז',
      text: r`בטרפז $ABCD$ ($AB \parallel CD$) האלכסונים נחתכים ב־$O$. אילו שני משולשים דומים תמיד?`,
      options: [
        { text: r`$\triangle AOB \sim \triangle COD$`, ok: true, say: 'נכון! זוויות מתחלפות בין הבסיסים המקבילים + זוויות קודקודיות ב־$O$.' },
        { text: r`$\triangle AOD \sim \triangle BOC$`, say: 'לשוקיים אין מקביליות, ולכן המשולשים האלה לא דומים בטרפז כללי.' },
        { text: r`$\triangle ABC \sim \triangle DCB$`, say: 'אין להם בהכרח שתי זוויות שוות.' },
      ],
      help: {
        nudge: 'הישרים המקבילים הם $AB$ ו־$CD$ — חפשו זוויות מתחלפות עליהם.',
        explain: r`מ־$AB \parallel CD$ נובע $\sphericalangle OAB = \sphericalangle OCD$ ו־$\sphericalangle OBA = \sphericalangle ODC$, ולכן $\triangle AOB \sim \triangle COD$.`,
      },
      done: 'זוהי אחת התבניות הכי נפוצות במבחנים — מזהים אותה בשנייה.',
    },
    {
      kind: 'input',
      title: 'חישוב קטע ושטח בטרפז',
      text: r`בטרפז $ABCD$ ($AB \parallel CD$) האלכסונים נחתכים ב־$O$. נתון $AB = 4$, $CD = 12$ ו־$S_{\triangle AOB} = 5\text{ סמ״ר}$. מהו שטח $\triangle COD$?`,
      before: r`S_{\triangle COD} =`,
      answer: { kind: 'number', value: 45, display: '45' },
      wrong: [
        { value: 15, say: r`הכפלתם ביחס הדמיון $3$ במקום בריבוע שלו $3^2 = 9$.` },
      ],
      help: {
        nudge: r`מצאו את יחס הדמיון $k = \frac{AB}{CD}$ והעלו אותו בריבוע.`,
        sub: {
          ask: r`פי כמה גדול שטח $\triangle COD$ משטח $\triangle AOB$?`,
          options: [
            { text: 'פי $9$', ok: true, say: r`נכון! $\left(\frac{12}{4}\right)^2 = 3^2 = 9$. עכשיו הכפילו $5 \cdot 9$.` },
            { text: 'פי $3$', say: 'צלע גדלה פי $3$, אבל השטח גדל פי $3^2$.' },
          ],
        },
        explain: r`יחס הצלעות הוא $1:3$, ולכן יחס השטחים הוא $1:9$. מכאן $S_{\triangle COD} = 5 \cdot 9 = 45\text{ סמ״ר}$.`,
      },
      done: 'דמיון בטרפז + יחס שטחים $k^2$ פותרים את השאלה בשתי שורות.',
    },
    {
      kind: 'input',
      title: 'גובה ליתר במשולש ישר זווית',
      text: r`במשולש ישר זווית $\triangle ABC$ ($\sphericalangle C = 90^\circ$) הורידו גובה $CD$ ליתר $AB$. נתון $AD = 2$ ו־$DB = 8$. מהו אורך הגובה $CD$?`,
      before: 'CD =',
      answer: { kind: 'number', value: 4, display: '4' },
      wrong: [
        { value: 16, say: r`$16$ הוא $CD^2$ — אל תשכחו להוציא שורש!` },
        { value: 5, say: 'חישבתם ממוצע חשבוני במקום ממוצע גאומטרי ($CD^2 = AD \cdot DB$).' },
      ],
      help: {
        nudge: r`מהדמיון $\triangle ACD \sim \triangle CBD$ מקבלים $\frac{AD}{CD} = \frac{CD}{DB}$.`,
        sub: {
          ask: r`למה שווה $CD^2$?`,
          options: [
            { text: '$16$', ok: true, say: r`נכון, $2 \cdot 8 = 16$. מהו השורש של $16$?` },
            { text: '$10$', say: 'כופלים $AD \cdot DB$, לא מחברים.' },
          ],
        },
        explain: r`$CD^2 = AD \cdot DB = 2 \cdot 8 = 16$, ולכן $CD = 4$.`,
      },
      done: r`במשולש ישר זווית עם גובה ליתר, הגובה הוא תמיד שורש מכפלת שני חלקי היתר.`,
    },
    {
      kind: 'blanks',
      title: 'סדר קודקודים במשולש הפוך',
      text: r`במשולש $\triangle ABC$, הנקודה $D$ על $AB$ ו־$E$ על $AC$, כך ש־$\sphericalangle ADE = \sphericalangle C$. השלימו את הדמיון והפרופורציה:`,
      lines: [r`$\triangle ADE \sim \triangle [[1]] \implies \dfrac{AD}{[[2]]} = \dfrac{AE}{[[3]]}$`],
      blanks: [
        { answer: 'ACB', others: [{ tex: 'ABC', say: r`$D$ מתאימה ל־$C$, לא ל־$B$!` }, { tex: 'BAC', say: r`$\sphericalangle A$ משותפת ולכן $A$ חייבת להישאר ראשונה.` }] },
        { answer: 'AC', others: [{ tex: 'AB', say: r`מהסדר $\triangle ADE \sim \triangle ACB$, $AD$ מתאימה ל־$AC$.` }, { tex: 'BC', say: r`$BC$ מתאימה ל־$DE$.` }] },
        { answer: 'AB', others: [{ tex: 'AC', say: r`$AC$ כבר מתאימה ל־$AD$.` }, { tex: 'BC', say: r`$AE$ היא הראשונה והשלישית, ולכן מתאימה ל־$AB$.` }] },
      ],
      help: {
        nudge: r`$\sphericalangle A$ משותפת ו־$\sphericalangle D = \sphericalangle C$, ולכן $A \leftrightarrow A$, $D \leftrightarrow C$, $E \leftrightarrow B$.`,
        explain: r`$\triangle ADE \sim \triangle ACB$, ולכן $\frac{AD}{AC} = \frac{AE}{AB}$.`,
      },
      done: 'כתיבת סדר הקודקודים הנכון מונעת טעות כשהמשולש הקטן ״הפוך״.',
    },
    {
      kind: 'order',
      title: 'אסטרטגיה לשאלה משולבת בטרפז',
      text: r`סדרו את שלבי הפתרון למציאת $S_{\triangle COD}$ בטרפז $ABCD$ ($AB \parallel CD$) כשנתונים $AB$, $CD$ ו־$S_{\triangle AOB}$:`,
      lines: [
        { text: r`מוכיחים $\triangle AOB \sim \triangle COD$ לפי ז.ז (זוויות מתחלפות וקודקודיות)`, why: 'קודם מוכיחים שהמשולשים דומים.' },
        { text: r`מחשבים את יחס הדמיון $k = \frac{AB}{CD}$`, why: 'הבסיסים המקבילים נותנים את יחס הדמיון.' },
        { text: r`מעלים את $k$ בריבוע ומציבים $\frac{S_{\triangle AOB}}{S_{\triangle COD}} = k^2$`, why: 'רק אחרי שיש $k$, עוברים לשטחים בעזרת $k^2$.' },
      ],
      help: {
        nudge: 'הוכחה $\\rightarrow$ יחס צלעות $k$ $\\rightarrow$ יחס שטחים $k^2$.',
        explain: 'תחילה מוכיחים דמיון, מוצאים $k = \\frac{AB}{CD}$, ומעלים בריבוע לחישוב השטח.',
      },
      done: 'התרשים הזה חוזר כמעט בכל שאלת מבחן על טרפז ודמיון.',
    },
    {
      kind: 'recap',
      title: 'במילים שלכם',
      text: 'איך ניגשים לשאלת דמיון משולבת בטרפז או במשולש ישר זווית?',
      points: [
        'מאתרים זוויות שוות (מתחלפות, קודקודיות, משותפת או $90^\circ$) להוכחת ז.ז',
        'רושמים את הדמיון בסדר הקודקודים המדויק',
        'משתמשים ב־$k$ לאורכים וב־$k^2$ לשטחים',
      ],
      model: 'קודם מסמנים זוויות שוות כדי להוכיח דמיון לפי ז.ז, רושמים את שם הדמיון בסדר הקודקודים הנכון, ואז משתמשים בפרופורציית הצלעות לחישוב אורכים ובריבוע היחס לחישוב שטחים.',
    },
  ],
  takeaways: [
    'באלכסוני טרפז תמיד מתקיים $\\triangle AOB \\sim \\triangle COD$ לפי ז.ז.',
    'בגובה ליתר של משולש ישר זווית מתקיים $CD^2 = AD \\cdot DB$.',
  ],
});
