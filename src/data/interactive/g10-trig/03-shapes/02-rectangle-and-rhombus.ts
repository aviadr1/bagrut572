import { guided } from '../../types';
import { atan, pic } from '../../../topics/g10-trig/draw';
const r = String.raw;
const rect = pic({ alt: 'מלבן ABCD, 8 על 5, עם שני אלכסונים שנפגשים ב־M', pts: { A: [0, 0], B: [8, 0], C: [8, 5], D: [0, 5], M: [4, 2.5] }, of: ['ABCD'], lines: ['AC', 'BD'], s: { AB: '8', BC: '5' }, at: { M: [0, 17] } });
const rh = pic({ alt: 'מעוין ABCD, האלכסון AC 16 והאלכסון BD 10, נפגשים ב־M', pts: { A: [-8, 0], B: [0, -5], C: [8, 0], D: [0, 5], M: [0, 0] }, of: ['ABCD'], lines: ['AC', 'BD'], at: { M: [-10, -12] } });

export default guided({
  goal: 'לדעת איפה נמצאת הזווית הישרה במלבן ואיפה במעוין, ולחשב ממנה זוויות וצלעות',
  minutes: 7,
  steps: [
    {
      kind: 'match', title: 'מאיפה הזווית הישרה',
      text: r`בכל צורה מציירים אלכסונים שנפגשים ב־$M$. התאימו לכל צורה את הזווית שהיא **תמיד** ישרה.`,
      pairs: [
        { left: r`מלבן $ABCD$`, right: r`$\sphericalangle ABC$`, hint: 'במלבן הזוויות הישרות הן בפינות. האלכסונים שלו בדרך כלל לא מאונכים.' },
        { left: r`מעוין $ABCD$`, right: r`$\sphericalangle AMB$`, hint: 'במעוין הפינות בדרך כלל לא ישרות. מה מיוחד באלכסונים שלו?' },
        { left: r`ריבוע $ABCD$`, right: 'שתיהן', hint: 'ריבוע הוא גם מלבן וגם מעוין. אילו תכונות הוא מקבל מכל אחד?' },
      ],
      help: { nudge: 'דמיינו מלבן ארוך ושטוח, ומעוין צר. איפה בכל אחד יש פינה ישרה?', explain: 'במלבן: בפינה. במעוין: במפגש האלכסונים. בריבוע: גם וגם.' },
      done: 'המקום של הזווית הישרה קובע איזה משולש פותרים.',
    },
    {
      kind: 'input', title: 'האלכסון והצלע',
      text: r`$AB=8$, $BC=5$. מהי $\sphericalangle CAB$, במעלות?`, figure: rect,
      before: r`\sphericalangle CAB=`, answer: { kind: 'number', value: atan(5 / 8), display: `${atan(5 / 8).toFixed(2)}^\\circ`, tol: 0.1 },
      wrong: [
        { value: atan(8 / 5), say: r`זו $\sphericalangle ACB$. השבר התהפך: מול $\sphericalangle CAB$ נמצאת הצלע $5$.` },
        { value: 45, say: r`אלכסון של מלבן חוצה את הפינה רק בריבוע.` },
      ],
      help: {
        nudge: r`ב־$\triangle ABC$ הזווית הישרה ב־$B$, ושני הניצבים ידועים.`,
        sub: { ask: r`מהי הצלע שמול $\sphericalangle CAB$?`, options: [{ text: r`$BC=5$`, ok: true, say: r`לכן $\tan=\frac58$.` }, { text: r`$AB=8$`, say: r`$AB$ היא אחת משוקי הזווית, כלומר לידה.` }] },
        explain: r`$\tan\sphericalangle CAB=\frac58$, ולכן הזווית $32.01^\circ$ בקירוב.`,
      },
      done: r`קטנה מ־$45^\circ$, כי הצלע שמולה היא הקצרה.`,
    },
    {
      kind: 'find', title: 'איזו שורה שגויה?',
      text: r`באותו מלבן, תלמיד חיפש את הזווית החדה בין האלכסונים. מצאו את השורה הראשונה השגויה.`, figure: rect,
      lines: [
        { text: r`$MA=MB$, כי אלכסוני המלבן שווים וחוצים זה את זה`, say: 'תקין, ושימושי: המשולש שווה שוקיים.' },
        { text: r`$\sphericalangle AMB=90^\circ$, כי האלכסונים מאונכים`, wrong: true, say: 'אלכסונים מאונכים יש במעוין, לא בכל מלבן. התכונה נלקחה מהצורה הלא נכונה.' },
        { text: r`לכן $\sphericalangle MAB=45^\circ$`, say: r`נובע מהשורה הקודמת. אבל כבר חישבנו שהזווית הזאת היא $32.01^\circ$.` },
      ],
      help: { nudge: 'לכל נימוק, שאלו: זו תכונה של מלבן או של מעוין?', explain: r`השורה השנייה. ב־$\triangle AMB$ זוויות הבסיס הן $32.01^\circ$, ולכן $\sphericalangle AMB\approx115.99^\circ$.` },
      done: r`הזווית החדה בין האלכסונים משלימה אותה ל־$180^\circ$: בערך $64.01^\circ$.`,
    },
    {
      kind: 'choice', title: 'רבע מעוין',
      text: r`במעוין $AC=16$ ו־$BD=10$. מהם הניצבים של $\triangle AMB$?`, figure: rh,
      options: [
        { text: r`$8$ ו־$5$`, ok: true, say: 'האלכסונים חוצים זה את זה, אז לוקחים חצי מכל אחד.' },
        { text: r`$16$ ו־$10$`, say: r`אלה האלכסונים השלמים. $\triangle AMB$ הוא רבע מהמעוין.` },
        { text: r`$8$ ו־$10$`, say: r`חציתם רק אחד מהם. $M$ היא אמצע של שניהם.` },
      ],
      help: { nudge: r`$M$ היא האמצע של שני האלכסונים.`, explain: r`$AM=\frac{16}2=8$, $BM=\frac{10}2=5$.` },
      done: r`הצלע של המעוין היא היתר: $\sqrt{64+25}=\sqrt{89}\approx9.43$.`,
    },
    {
      kind: 'input', title: 'זווית המעוין',
      text: r`באותו מעוין, מהי $\sphericalangle DAB$ **כולה**, במעלות?`, figure: rh,
      before: r`\sphericalangle DAB=`, answer: { kind: 'number', value: 2 * atan(5 / 8), display: `${(2 * atan(5 / 8)).toFixed(2)}^\\circ`, tol: 0.1 },
      wrong: [
        { value: atan(5 / 8), say: r`זו $\sphericalangle MAB$, חצי מהזווית. האלכסון חוצה אותה.` },
        { value: 2 * atan(8 / 5), say: r`זו הזווית של המעוין ב־$B$, הקהה.` },
      ],
      help: {
        nudge: r`חשבו את $\sphericalangle MAB$ ברבע המעוין, וחשבו מה האלכסון עושה לזווית.`,
        sub: { ask: r`$\tan\sphericalangle MAB$ שווה ל...`, options: [{ text: r`$\frac58$`, ok: true, say: r`$BM$ מול הזווית, $AM$ לידה.` }, { text: r`$\frac85$`, say: r`זה הטנגנס של $\sphericalangle MBA$.` }] },
        explain: r`$\tan\sphericalangle MAB=\frac58$, ולכן $\sphericalangle DAB=2\tan^{-1}\left(\frac58\right)\approx64.01^\circ$.`,
      },
      done: r`אותו מספר כמו הזווית בין האלכסונים במלבן $8$ על $5$. בשני המקרים כפלנו את $\tan^{-1}\left(\frac58\right)$.`,
    },
    {
      kind: 'order', title: 'לתכנן בלי לחשב',
      text: r`במעוין ידועות הצלע ו־$\sphericalangle A$. רוצים את האלכסון $BD$. סדרו את הפתרון.`,
      lines: [
        { text: r`האלכסונים מאונכים, ולכן $\sphericalangle AMB=90^\circ$`, why: 'בלי זווית ישרה אי אפשר להשתמש בסינוס.' },
        { text: r`$\sphericalangle MAB=\frac12\sphericalangle A$, כי האלכסון חוצה את הזווית`, why: 'צריך זווית ששייכת למשולש ישר הזווית.' },
        { text: r`$\begin{aligned}&BM\\&=AB\cdot\sin\sphericalangle MAB\end{aligned}$`, why: r`עכשיו יש יתר וזווית. $BM$ מול הזווית.` },
        { text: r`$BD=2\cdot BM$`, why: 'כפל בשתיים בא בסוף, אחרי שיש חצי אלכסון.' },
      ],
      help: { nudge: 'קודם הנימוק לזווית הישרה, אחר כך הזווית הקטנה, ורק אז אורכים.', explain: 'זווית ישרה, חצי זווית, חצי אלכסון, אלכסון.' },
      done: 'בדרך הופיעו שני חצאים: חצי זווית וחצי אלכסון. שניהם באים מתכונות של אלכסוני המעוין: הם חוצים את הזוויות וחוצים זה את זה.',
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: 'מה ההבדל בין המשולש שפותרים במלבן לזה שפותרים במעוין?',
      points: ['במלבן: חצי מלבן, הזווית הישרה בפינה', 'במעוין: רבע מעוין, הזווית הישרה במפגש האלכסונים', 'במעוין האלכסון חוצה את הזווית, במלבן בדרך כלל לא'],
      model: 'במלבן האלכסון יוצר משולש ישר זווית שהניצבים שלו הם הצלעות. במעוין האלכסונים מאונכים, ולכן פותרים רבע ממנו: הניצבים הם חצאי האלכסונים, והיתר הוא הצלע. במעוין האלכסון גם חוצה את הזווית, ובמלבן זה קורה רק אם הוא ריבוע.',
    },
  ],
  takeaways: ['מלבן: הזווית הישרה בפינה. מעוין: במפגש האלכסונים.', 'ברבע מעוין הכול חצאים: חצי זווית וחצאי אלכסונים.'],
});
