import { guided } from '../../types';
import { atan, pic, tan } from '../../../topics/g10-trig/draw';
const r = String.raw;
const k = 13 * tan(35); // CD
const quad = pic({ alt: 'מרובע ABCD עם האלכסון AC. AB שווה 5, BC שווה 12, AC שווה 13, זווית ACD ישרה, זווית CAD 35 מעלות', pts: { B: [0, 0], A: [5, 0], C: [0, 12], D: [k * (12 / 13), 12 + k * (5 / 13)] }, of: ['ABCD'], lines: ['AC'], right: ['ACD'], s: { AB: '5', BC: '12', AC: '13' }, flip: ['AC'], a: { CAD: '35°' }, tall: 330 });
const tri = pic({ alt: 'משולש ABC. AB שווה 6, AC שווה 10, זווית A 70 מעלות, והצלע BC חסרה', pts: { A: [0, 0], C: [10, 0], B: [6 * Math.cos((70 * Math.PI) / 180), 6 * Math.sin((70 * Math.PI) / 180)] }, of: ['ACB'], s: { AB: '6', AC: '10', BC: '?' }, a: { CAB: '70°' } });

export default guided({
  goal: 'לתכנן פתרון בכמה צעדים: להוכיח זווית ישרה, לבחור איפה לחתוך, ורק אז לחשב',
  minutes: 8,
  steps: [
    {
      kind: 'choice', title: 'מה מותר להשתמש בו',
      text: r`נתון: $AB=5$, $BC=12$, $AC=13$, $\sphericalangle ACD=90^\circ$, $\sphericalangle CAD=35^\circ$. מה אפשר לומר על $\sphericalangle B$?`, figure: quad,
      options: [
        { text: 'ישרה, אחרי שבודקים את שלוש הצלעות', ok: true, say: r`$5^2+12^2=169=13^2$. המשפט ההפוך לפיתגורס נותן את הנימוק.` },
        { text: 'ישרה, כי כך היא נראית', say: r`בציור אי אפשר להבחין בין $90^\circ$ ל־$88^\circ$. צריך נימוק מהנתונים.` },
        { text: 'אי אפשר לדעת עליה דבר', say: r`הזווית לא נתונה, אבל שלוש הצלעות של $\triangle ABC$ ידועות. הן קובעות אותה.` },
      ],
      help: { nudge: r`ידועות שלוש הצלעות של $\triangle ABC$. חשבו את הריבועים שלהן.`, explain: r`$25+144=169$, ולכן $\sphericalangle B=90^\circ$ לפי המשפט ההפוך לפיתגורס.` },
      done: 'רושמים את הנימוק, ורק אחריו משתמשים בזווית.',
    },
    {
      kind: 'order', title: 'קודם הוכחה, אחר כך חישוב',
      text: r`מחפשים את שטח המרובע $ABCD$. סדרו את הפתרון, כך שכל שורה נשענת על מה שכבר נכתב.`, figure: quad,
      lines: [
        { text: r`$\begin{aligned}&5^2+12^2=169\\&=13^2\end{aligned}$`, why: 'זו הבדיקה. היא נשענת רק על נתונים.' },
        { text: r`לכן $\sphericalangle B=90^\circ$`, why: 'המסקנה מהמשפט ההפוך לפיתגורס, אחרי הבדיקה.' },
        { text: r`לכן $S_{\triangle ABC}=\frac{5\cdot12}2=30$`, why: r`מותר לכפול ניצבים רק אחרי שהוכחתם שהם ניצבים.` },
        { text: r`ב־$\triangle ACD$, שבו $\sphericalangle ACD=90^\circ$ (נתון): $\begin{aligned}&CD=13\tan35^\circ\\&\approx9.1027\end{aligned}$`, why: 'עוברים למשולש השני. כאן הזווית הישרה נתונה.' },
        { text: r`$\begin{aligned}&S_{\triangle ACD}\\&\approx\frac{13\cdot9.1027}2\\&\approx59.17\end{aligned}$`, why: r`צריך את $CD$ מהשורה הקודמת.` },
        { text: r`$\begin{aligned}&S_{ABCD}\\&\approx30+59.17\\&=89.17\end{aligned}$`, why: 'חיבור, אחרי ששני השטחים ידועים.' },
      ],
      help: { nudge: 'התחילו בשורה שבה יש רק מספרים מהנתונים. ״לכן״ בא תמיד אחרי הסיבה שלו.', explain: r`בדיקה, זווית ישרה, שטח ראשון, $CD$, שטח שני, סכום.` },
      done: r`כל ״לכן״ נשען על השורה שמעליו. כך כותבים פתרון שאפשר לבדוק.`,
    },
    {
      kind: 'choice', title: 'איפה לחתוך',
      text: r`משולש חדש: $AB=6$, $AC=10$, $\sphericalangle A=70^\circ$. מחפשים את $BC$. איזה קו כדאי להוסיף?`, figure: tri,
      options: [
        { text: r`גובה מ־$B$ ל־$AC$`, ok: true, say: r`$\sphericalangle A$ נשארת שלמה, במשולש שהיתר שלו $AB=6$.` },
        { text: r`גובה מ־$A$ ל־$BC$`, say: r`הוא יוצא מ־$A$ וחותך את $70^\circ$ לשני חלקים לא ידועים. בכל משולש יישאר רק נתון אחד, היתר.` },
        { text: r`תיכון מ־$B$ ל־$AC$`, say: 'תיכון לא יוצר זווית ישרה במשולש הזה, ולכן אין עליו סינוס או קוסינוס.' },
      ],
      help: { nudge: 'הקו צריך ליצור זווית ישרה, ולא לעבור בזווית הידועה.', explain: r`גובה מ־$B$, או מ־$C$ לצלע $AB$. שניהם לא נוגעים ב־$\sphericalangle A$.` },
      done: r`נסמן את עקב הגובה ב־$H$. $\triangle ABH$ ייתן את $BH$ ואת $AH$, ו־$\triangle BHC$ ייתן את $BC$.`,
    },
    {
      kind: 'blanks', title: 'דרך שני משולשים',
      text: r`השלימו את הדרך אל $BC$.`, figure: tri,
      lines: [r`$BH=[[1]]\approx5.6382$`, r`$AH=6\cos70^\circ\approx2.0521$`, r`$HC=[[2]]\approx7.95$`, r`$BC=[[3]]\approx9.74$`],
      blanks: [
        { answer: r`6\sin70^\circ`, others: [{ tex: r`10\sin70^\circ`, say: r`$10$ הוא $AC$. היתר של $\triangle ABH$ הוא $AB=6$.` }, { tex: r`6\tan70^\circ`, say: r`$6$ הוא היתר, ולכן מתאים סינוס.` }] },
        { answer: r`10-6\cos70^\circ`, others: [{ tex: r`6\cos70^\circ`, say: r`זה $AH$. $HC$ הוא מה שנשאר מ־$AC$.` }, { tex: '5', say: r`$H$ אינה אמצע $AC$. המשולש לא שווה שוקיים.` }] },
        { answer: r`\sqrt{BH^2+HC^2}`, others: [{ tex: r`BH+HC`, say: 'היתר קצר מסכום הניצבים.' }, { tex: r`\sqrt{BH^2+AH^2}`, say: r`זה נותן בחזרה את $AB=6$.` }] },
      ],
      help: { nudge: r`$BC$ היא היתר של $\triangle BHC$. מהם הניצבים שלו?`, explain: r`$BC=\sqrt{5.6382^2+7.9479^2}\approx9.74$.` },
      done: r`הגובה $BH$ משותף לשני המשולשים. לכן מחשבים אותו באחד ומשתמשים בו בשני.`,
    },
    {
      kind: 'predict', title: 'יחס בלי אורכים',
      text: r`על $AB$ נקודה $D$ כך ש־$AD=\frac12AB$, ועל $AC$ נקודה $E$ כך ש־$AE=\frac34AC$. איזה חלק מ־$S_{\triangle ABC}$ הוא $S_{\triangle ADE}$?`,
      options: [
        { text: r`$\frac14$`, say: r`זה היה נכון אילו גם $AE$ היה חצי. כאן היחסים שונים.` },
        { text: r`$\frac38$`, say: 'מכפלת שני היחסים. נבדוק למה זה עובד.' },
        { text: 'תלוי בזווית', say: r`הזווית $A$ מופיעה בשני השטחים. מה קורה לה ביחס?` },
      ],
      reveal: r`$\frac{\frac12\cdot AD\cdot AE\cdot\sin A}{\frac12\cdot AB\cdot AC\cdot\sin A}=\frac12\cdot\frac34=\frac38$. הסינוס הצטמצם. המשולשים לא דומים, ולכן דרך הדמיון לא מתאימה כאן.`,
    },
    {
      kind: 'input', title: 'כמה צעדים לבד',
      text: r`במרובע מהשלב הראשון ($AB=5$, $BC=12$, $AC=13$, $\sphericalangle CAD=35^\circ$), מהי $\sphericalangle BAD$ כולה, במעלות?`, figure: quad,
      before: r`\sphericalangle BAD=`, answer: { kind: 'number', value: atan(12 / 5) + 35, display: `${(atan(12 / 5) + 35).toFixed(2)}^\\circ`, tol: 0.1 },
      wrong: [
        { value: atan(12 / 5), say: r`זו $\sphericalangle BAC$. האלכסון מחלק את $\sphericalangle BAD$, וחסר החלק השני.` },
        { value: atan(5 / 12) + 35, say: r`חיברתם את $\sphericalangle ACB$. מול $\sphericalangle BAC$ נמצאת הצלע $12$.` },
      ],
      help: {
        nudge: r`האלכסון $AC$ מחלק את הזווית לשתיים. אחת מהן נתונה.`,
        sub: { ask: r`$\tan\sphericalangle BAC$ שווה ל...`, options: [{ text: r`$\frac{12}5$`, ok: true, say: r`$BC$ מול $A$, $AB$ לידה.` }, { text: r`$\frac5{12}$`, say: r`זה $\tan\sphericalangle ACB$.` }] },
        explain: r`$\sphericalangle BAC=\tan^{-1}\left(\frac{12}5\right)\approx67.38^\circ$, ועוד $35^\circ$: $102.38^\circ$.`,
      },
      done: r`בציור הזווית נראית קהה, וגם יצא $102.38^\circ$. הציור לא מוכיח, אבל עוזר לבדוק.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: 'קיבלתם שאלה עם כמה משולשים. מה עושים לפני שלוחצים על המחשבון?',
      points: ['לכל זווית ישרה רושמים נימוק', 'בוחרים קו שלא חותך את הזווית הידועה', 'כותבים תכנית מהנעלם אחורה'],
      model: 'מסמנים את הנתונים, ולכל זווית ישרה כותבים למה היא ישרה. אם חסר קו, מוסיפים גובה שלא יוצא מהזווית הידועה, כדי שתישאר שלמה. מהנעלם הולכים אחורה: באיזה משולש הוא נמצא, מה חסר שם, ומאיזה משולש מביאים את החסר. רק אחרי שיש תכנית מחשבים.',
    },
  ],
  takeaways: ['קודם נימוק לזווית הישרה, אחר כך סינוס.', 'גובה טוב משאיר את הזווית הידועה שלמה.', 'צלע או גובה משותפים הם הגשר בין משולש למשולש.'],
});
