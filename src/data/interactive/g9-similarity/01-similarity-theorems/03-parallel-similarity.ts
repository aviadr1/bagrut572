import { guided } from '../../types';
const r = String.raw;

export default guided({
  goal: 'להשתמש בישר מקביל לצלע במשולש בלי להתבלבל בין חלק השוק לצלע המלאה',
  minutes: 5,
  steps: [
    {
      kind: 'choice',
      title: 'למה נוצר משולש דומה?',
      text: r`במשולש $\triangle ABC$ מעבירים $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$). לפי איזה משפט $\triangle ADE \sim \triangle ABC$?`,
      options: [
        { text: 'ז.ז — זווית $A$ משותפת והזוויות המתאימות בין המקבילים שוות', ok: true, say: r`נכון: $\sphericalangle A$ משותפת ו־$\sphericalangle ADE = \sphericalangle ABC$ מתאימות.` },
        { text: 'צ.צ.צ — כי $DE$ שווה לחצי מ־$BC$', say: 'זה נכון רק אם $D$ ו־$E$ הן נקודות אמצע, לא לכל ישר מקביל.' },
        { text: 'צ.ז.צ — כי $AD = DB$', say: 'לא נתון ש־$D$ היא אמצע $AB$.' },
      ],
      help: {
        nudge: 'אילו זוויות שוות נוצרות כשיש שני ישרים מקבילים?',
        explain: 'זוויות מתאימות בין ישרים מקבילים שוות, ובנוסף $\\sphericalangle A$ משותפת.',
      },
      done: 'ברגע שיש ישר מקביל לצלע במשולש, מקבלים מיד דמיון לפי ז.ז.',
    },
    {
      kind: 'find',
      title: 'מלכודת הבסיס המקביל',
      text: r`נתון $DE \parallel BC$, $AD = 4$, $DB = 2$, $BC = 12$. תלמיד חישב את $DE$ כך:`,
      lines: [
        { text: r`מכיוון ש־$DE \parallel BC$, מתקיים $\triangle ADE \sim \triangle ABC$`, say: 'שורה נכונה לגמרי.' },
        { text: r`לכן $\frac{DE}{BC} = \frac{AD}{DB} = \frac{4}{2} = 2$`, wrong: true, say: r`זו המלכודת! $DB$ אינה צלע של $\triangle ABC$. צריך לחלק בצלע המלאה $AB = 4 + 2 = 6$.` },
        { text: r`מציבים $BC = 12$ ומקבלים $DE = 24$`, say: 'הטעות כבר קרתה בשורה הקודמת — וגם רואים ש־$DE$ יצא גדול מ־$BC$, וזה בלתי אפשרי!' },
      ],
      help: {
        nudge: 'השוו בין $AD$ לבין הצלע המלאה $AB$ של המשולש הגדול.',
        explain: r`הפרופורציה הנכונה היא $\frac{DE}{BC} = \frac{AD}{AB} = \frac{4}{6} = \frac{2}{3}$, ולכן $DE = 8$.`,
      },
      done: 'כשמשתמשים בבסיסים $DE$ ו־$BC$, חייבים להשוות לצלע המלאה $AB$.',
    },
    {
      kind: 'input',
      title: 'חישוב בסיס מקביל',
      text: r`במשולש $\triangle ABC$ נתון $DE \parallel BC$, $AD = 3$, $DB = 6$ ו־$BC = 15$. מהו אורך $DE$?`,
      before: 'DE =',
      answer: { kind: 'number', value: 5, display: '5' },
      wrong: [
        { value: 7.5, say: r`חילקתם ב־$DB = 6$ במקום בצלע המלאה $AB = 3 + 6 = 9$.` },
        { value: 10, say: r`בדקו את היחס $\frac{AD}{AB} = \frac{3}{9} = \frac{1}{3}$.` },
      ],
      help: {
        nudge: r`חשבו קודם את $AB = AD + DB$, ואז הציבו ב־$\frac{DE}{15} = \frac{AD}{AB}$.`,
        sub: {
          ask: r`מהו אורך הצלע המלאה $AB$?`,
          options: [
            { text: '$9$', ok: true, say: r`נכון, $3 + 6 = 9$. עכשיו פתרו $\frac{DE}{15} = \frac{3}{9}$.` },
            { text: '$6$', say: r`$6$ הוא רק החלק $DB$, לא כל הצלע $AB$.` },
          ],
        },
        explain: r`$AB = 9$, ולכן $\frac{DE}{15} = \frac{3}{9} = \frac{1}{3}$, כלומר $DE = 5$.`,
      },
      done: r`המשולש הקטן הוא שליש מהגדול, ולכן גם הבסיס שלו הוא שליש מ־$15$, כלומר $5$.`,
    },
    {
      kind: 'blanks',
      title: 'חישוב קטע על השוק (תאלס)',
      text: r`במשולש $\triangle ABC$ נתון $DE \parallel BC$, $AD = 6$, $DB = 4$ ו־$AE = 9$. השלימו את חישוב $EC$:`,
      lines: [r`$\dfrac{6}{[[1]]} = \dfrac{[[2]]}{EC} \implies EC = [[3]]$`],
      blanks: [
        { answer: '4', others: [{ tex: '10', say: 'כאן משווים חלק עליון לחלק תחתון ($DB = 4$), כי אין בסיסים.' }, { tex: '6', say: '$6$ הוא $AD$, כבר במונה.' }] },
        { answer: '9', others: [{ tex: '6', say: r`מול $AD = 6$ על השוק השנייה עומד $AE = 9$.` }, { tex: '4', say: r`$AE = 9$, לא $4$.` }] },
        { answer: '6', others: [{ tex: '7', say: 'כופלים באלכסון: $6 \cdot EC = 36$.' }, { tex: '13.5', say: r`הפכתם את היחס — $EC$ קצר מ־$AE$.` }] },
      ],
      help: {
        nudge: r`הציבו $\frac{AD}{DB} = \frac{AE}{EC}$.`,
        explain: r`$\frac{6}{4} = \frac{9}{EC} \implies 6 \cdot EC = 36 \implies EC = 6$.`,
      },
      done: 'כשאין בסיסים מקבילים בשאלה, יחס החלקים על השוקיים עובד ישירות.',
    },
    {
      kind: 'order',
      title: 'סדר השלבים בחישוב בסיס מקביל',
      text: r`סדרו את הצעדים הנכונים למציאת $DE$ כאשר $DE \parallel BC$ ונתונים $AD$, $DB$ ו־$BC$:`,
      lines: [
        { text: r`מנמקים ש־$\triangle ADE \sim \triangle ABC$ לפי ז.ז`, why: 'קודם מוכיחים שהמשולשים דומים בזכות הזוויות המתאימות והזווית המשותפת.' },
        { text: r`מחשבים את אורך הצלע המלאה $AB = AD + DB$`, why: 'לפני שמציבים בפרופורציה של הבסיסים, חייבים את הצלע המלאה $AB$.' },
        { text: r`מציבים בפרופורציה $\frac{DE}{BC} = \frac{AD}{AB}$ ופותרים`, why: 'בסוף מציבים את הנתונים ופותרים משוואה למציאת $DE$.' },
      ],
      help: {
        nudge: 'מתחילים מהוכחת הדמיון, מחשבים את הצלע המלאה, ורק אז מציבים.',
        explain: 'הוכחת דמיון $\\rightarrow$ חישוב $AB = AD + DB$ $\\rightarrow$ הצבה ב־$\\frac{DE}{BC} = \\frac{AD}{AB}$.',
      },
      done: 'הסדר הקבוע הזה מונע את הטעות הנפוצה של חלוקה ב־$DB$.',
    },
    {
      kind: 'recap',
      title: 'במילים שלכם',
      text: 'מתי מותר להשתמש ב־$AD / DB$ ומתי חייבים להשתמש ב־$AD / AB$?',
      points: [
        'כשהשאלה עוסקת רק בחלקי השוקיים אפשר להשתמש ב־$AD/DB = AE/EC$',
        'כשמעורבים הבסיסים המקבילים $DE$ ו־$BC$ חייבים להשתמש בצלע המלאה $AB$',
      ],
      model: 'אם משווים רק בין הקטעים שעל השוקיים, אפשר לכתוב $AD/DB = AE/EC$. אבל אם הבסיסים המקבילים $DE$ ו־$BC$ מופיעים בחישוב, חייבים להשוות בין המשולש הקטן לגדול: $DE/BC = AD/AB$.',
    },
  ],
  takeaways: [
    'ישר מקביל לצלע יוצר משולש דומה לפי ז.ז.',
    'לבסיסים המקבילים משווים תמיד לצלע המלאה $AB = AD + DB$, לא לחלק $DB$.',
  ],
});
