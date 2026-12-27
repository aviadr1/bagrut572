import { guided, type Mark, type XY } from '../../types';
import { figure, r, scene, type P3 } from '../scene';

const A: XY = [0, 0], B: XY = [10, 0], C: XY = [3, 5.196];
const tri = (t: number): Mark[] => [
  { m: 'poly', pts: [A, B, C], close: true, color: 'muted' }, { m: 'seg', a: C, b: [10 * t, 0], color: 'b', width: 3 },
  { m: 'arrow', a: A, b: B, color: 'a', width: 2.5 }, { m: 'arrow', a: A, b: C, color: 'c', width: 2.5 },
  { m: 'text', at: [-0.5, -0.4], text: 'A' }, { m: 'text', at: [10.4, -0.4], text: 'B' }, { m: 'text', at: [3, 5.6], text: 'C' },
];
const wide: XY[] = [[0, 0], [4, 0], [-3, 5.196]];
// SB = SC = 3 perpendicular, SA = 3, u.v = 6, u.w = 3
const pts: Record<string, P3> = { S: [0, 0, 0], B: [3, 0, 0], C: [0, 3, 0], A: [2, 1, 2] }, H: P3 = [2, 1, 0];
const Z = scene(pts, 20, 28);
const pyr = figure(Z.frame('פירמידה שבסיסה SBC, הקודקוד A מעליו, והגובה AH מגיע אל הצלע BC'), Z.edges('S-B S-C B-C S-A A-B A-C'), Z.names('S A B C'), Z.seg('A', H, { color: 'b', dash: true }), Z.dot(H), { m: 'text', at: [Z.at(H)[0] + 0.05, Z.at(H)[1] - 0.25], text: 'H', color: 'b' } as Mark);

export default guided({
  goal: 'למצוא את עקב הגובה על צלע ועל פאה, בעזרת פרמטר ומכפלה אפס',
  minutes: 8,
  steps: [
    {
      kind: 'manipulate', title: 'מורידים גובה ביד',
      text: r`$AB=10$, $AC=6$, $\angle A=60^\circ$. $H$ נעה על $AB$, ו־$@AH=t@AB$. מצאו את $H$ שעבורה $CH$ הכי קצר.`,
      widget: {
        label: 'משולש ABC, ונקודה H שנעה על הצלע AB ומחוברת ל־C', x: [-1, 11], y: [-1.4, 6.2], aspect: 0.63, axes: false, grid: false,
        params: [{ id: 't', label: '$t$', min: 0, max: 1, step: 0.05, init: 0.6 }],
        drag: [{ name: 'H', label: 'H', x: ({ t }) => 10 * t, y: 0, set: (x) => ({ t: x / 10 }) }],
        draw: ({ t }) => tri(t),
        read: ({ t }) => [r`$CH\approx${Math.round(100 * Math.hypot(10 * t - 3, 5.19615)) / 100}$, $\quad@CH\cdot@AB=${Math.round(100 * t - 30) + 0}$`],
      },
      goal: ({ t }) => t === 0.3, solution: { t: 0.3 },
      near: [
        { when: ({ t }) => t === 0.5, say: r`אמצע $AB$ הוא רגל של תיכון. הגובה נופל במקום אחר, אלא אם $CA=CB$.` },
        { when: ({ t }) => t > 0.3, say: r`אפשר לקצר עוד. התקרבו ל־$A$, ושימו לב מה קורה למכפלה.` },
        { when: () => true, say: r`עברתם את הנקודה הקצרה ביותר. מה הסימן של המכפלה עכשיו?` },
      ],
      help: {
        nudge: r`עקבו אחרי שני המספרים יחד: האורך, והמכפלה $@CH\cdot@AB$.`,
        sub: { ask: r`איזו זווית יוצר הקטע הקצר ביותר עם $AB$?`, options: [{ text: 'ישרה', ok: true, say: r`כן. ולכן המכפלה $@CH\cdot@AB$ צריכה להיות $0$.` }, { text: 'אותה זווית לכל קטע', say: r`הזיזו את $H$ והסתכלו: הזווית משתנה כל הזמן.` }] },
        explain: r`ב־$t=0.3$ המכפלה $0$, והאורך הקטן ביותר, בערך $5.2$.`,
      },
      done: r`הקטע הקצר ביותר מתקבל בדיוק כשהמכפלה $0$. זה יהיה התנאי שלנו.`,
    },
    {
      kind: 'blanks', title: 'ועכשיו בחישוב',
      text: r`$@AB=~u$, $@AC=~v$, $|~u|=10$, ו־$~u\cdot~v=10\cdot6\cdot\frac12=30$. מצאו את $t$ בלי לגרור.`,
      lines: [r`$@CH=@AH-@AC=[[1]]$`, r`$@CH\cdot~u=[[2]]=0$`, r`$t=[[3]]$`],
      blanks: [
        { answer: r`t~u-~v`, others: [{ tex: r`~v-t~u`, say: r`זה $@HC$. גם איתו היינו מגיעים לאותו $t$, אבל כאן רשום $@AH-@AC$.` }, { tex: r`t~u+~v`, say: r`מ־$C$ ל־$H$ יוצאים נגד $@AC$.` }] },
        { answer: '100t-30', others: [{ tex: '10t-30', say: r`$~u\cdot~u=|~u|^2=100$, לא $10$.` }, { tex: '100t-60', say: r`$60$ הוא מכפלת האורכים בלי הקוסינוס.` }] },
        { answer: r`\tfrac3{10}`, others: [{ tex: r`\tfrac{10}3`, say: r`$t>1$ אומר ש־$H$ מעבר ל־$B$. בדקו מי חלקי מי.` }, { tex: '3', say: r`$3$ הוא האורך $AH$. $t$ הוא החלק מתוך $AB$.` }] },
      ],
      help: { nudge: r`קודם $@CH$, ואז מכפלה עם $~u$, שהוא הכיוון של הצלע.`, explain: r`$(t~u-~v)\cdot~u=100t-30=0$, ולכן $t=\frac3{10}$.` },
      done: r`פרמטר אחד ותנאי אחד. $AH=\frac3{10}\cdot10=3$, ו־$AH:HB=3:7$.`,
    },
    {
      kind: 'input', title: 'משולש עם זווית קהה',
      text: r`$AB=4$, $AC=6$ ו־$\angle A=120^\circ$. $CH$ גובה לישר $AB$, ו־$@AH=t@AB$. מהו $t$?`,
      figure: {
        label: 'משולש ABC שבו הזווית ליד A קהה', x: [-4.2, 5], y: [-0.9, 6], aspect: 0.6, axes: false, grid: false,
        draw: [{ m: 'poly', pts: wide, close: true, color: 'muted' }, { m: 'arc', at: [0, 0], from: 0, to: 120, color: 'c', label: '120^\u2218', rpx: 20 }, { m: 'text', at: [-0.3, -0.6], text: 'A' }, { m: 'text', at: [4.4, -0.4], text: 'B' }, { m: 'text', at: [-3.4, 5.3], text: 'C' }],
      },
      before: 't=', answer: { kind: 'number', value: -0.75, display: '-3/4' },
      wrong: [
        { value: 0.75, say: r`הקוסינוס של $120^\circ$ שלילי, ולכן $~u\cdot~v=-12$. מה זה אומר על המקום של $H$?` },
        { value: -3, say: r`זה האורך המכוון של $AH$. $t$ הוא היחס ל־$AB=4$.` },
        { value: -1.5, say: r`נראה ששכחתם את ה־$\frac12$ מהקוסינוס.` },
      ],
      help: {
        nudge: r`אותה משוואה: $|~u|^2t-~u\cdot~v=0$. חשבו קודם את המכפלה.`,
        sub: { ask: r`$~u\cdot~v=4\cdot6\cdot\cos120^\circ=?$`, options: [{ text: '$-12$', ok: true, say: r`כן. נשאר $16t+12=0$.` }, { text: '$12$', say: r`$\cos120^\circ=-\frac12$.` }] },
        explain: r`$16t+12=0$, ולכן $t=-\frac34$.`,
      },
      done: r`$t$ שלילי: $H$ על **המשך** $BA$, מעבר ל־$A$. זו לא שגיאה, כך נראה גובה במשולש קהה זווית.`,
    },
    {
      kind: 'match', title: 'קוראים את t',
      text: r`$@AH=t@AB$. איפה נמצאת $H$?`,
      pairs: [
        { left: r`$t=\frac12$`, right: r`באמצע $AB$`, hint: 'חצי מהדרך.' },
        { left: r`$t=0$`, right: r`ב־$A$, והזווית $A$ ישרה`, hint: r`לא זזנו מ־$A$. אז הגובה הוא הצלע $CA$ עצמה.` },
        { left: r`$t=\frac54$`, right: r`על ההמשך, מעבר ל־$B$`, hint: r`יותר מהקטע השלם.` },
        { left: r`$t=-\frac15$`, right: r`על ההמשך, מעבר ל־$A$`, hint: r`הליכה נגד הכיוון של $@AB$.` },
      ],
      help: { nudge: r`$t=0$ זו $A$ ו־$t=1$ זו $B$. מה מחוץ לתחום הזה?`, explain: r`בין $0$ ל־$1$: על הקטע. שלילי: מעבר ל־$A$. גדול מ־$1$: מעבר ל־$B$.` },
      done: 'הפרמטר מספר גם על צורת המשולש: מחוץ לקטע פירושו זווית קהה.',
    },
    {
      kind: 'choice', title: 'עוברים למרחב',
      text: r`בפירמידה $SABC$: $@SA=~u$, $@SB=~v$, $@SC=~w$. $H$ עקב הגובה מ־$A$ לפאה $SBC$. מה כותבים?`,
      options: [
        { text: r`$@SH=y~v+z~w$, ושני תנאים: $@AH\cdot~v=0$, $@AH\cdot~w=0$`, ok: true, say: r`$H$ במישור, ולכן שני נעלמים. מאונך למישור, ולכן שני תנאים.` },
        { text: r`$@SH=y~v+z~w$, ותנאי אחד: $@AH\cdot@BC=0$`, say: r`שני נעלמים ומשוואה אחת. וגם: מאונך לישר אחד אינו מאונך למישור.` },
        { text: r`$@SH=\frac13(~v+~w)$, כי $H$ מפגש התיכונים`, say: r`זה נכון רק בגוף סימטרי מאוד. כאן לא נתון דבר כזה.` },
      ],
      help: { nudge: r`כמה נעלמים צריך לנקודה במישור? כמה תנאים צריך כדי להיות מאונך לו?`, explain: r`שני נעלמים $y,z$ ושני תנאים, מול שני כיוונים נחתכים בפאה.` },
      done: 'על ישר: נעלם אחד ותנאי אחד. במישור: שניים ושניים. המספרים תמיד מתאימים.',
    },
    {
      kind: 'input', title: 'עקב על פאה',
      text: r`$SB=SC=3$, $~v\cdot~w=0$, $~u\cdot~v=6$, $~u\cdot~w=3$. $@SH=y~v+z~w$ הוא עקב הגובה מ־$A$. מהו $y$?`,
      figure: pyr, before: 'y=', answer: { kind: 'number', value: 2 / 3, display: '2/3' },
      wrong: [
        { value: 2, say: r`$~v\cdot~v=|~v|^2=9$, לא $3$.` },
        { value: 1 / 3, say: r`זה $z$, מהתנאי מול $~w$.` },
        { value: 1.5, say: r`$9y=6$. מי חלקי מי?` },
        { value: 6, say: r`$6$ הוא $~u\cdot~v$. חלקו ב־$|~v|^2$.` },
      ],
      help: {
        nudge: r`דרשו $(y~v+z~w-~u)\cdot~v=0$.`,
        sub: { ask: r`$(y~v+z~w)\cdot~v=?$`, options: [{ text: r`$9y$`, ok: true, say: r`כן, כי $~w\cdot~v=0$. השוו ל־$~u\cdot~v=6$.` }, { text: r`$9y+9z$`, say: r`$~w\cdot~v=0$, ולכן $z$ נעלם מהמשוואה.` }] },
        explain: r`$9y=6$, ולכן $y=\frac23$. מול $~w$: $9z=3$ ו־$z=\frac13$.`,
      },
      done: r`$y+z=\frac23+\frac13=1$, ולכן $H$ נמצאת בדיוק על $BC$. סכום גדול מ־$1$ היה מוציא אותה מהמשולש.`,
    },
    {
      kind: 'find', title: 'עקב הגובה, לא מה שחשבתם',
      text: r`בפירמידה $SABC$ מתקיים $SA=SB=SC$, ו־$H$ עקב הגובה מ־$S$ לבסיס. תלמיד כתב:`,
      lines: [
        { text: r`$HA^2=SA^2-SH^2$, וכך גם $HB^2$ ו־$HC^2$`, say: r`תקין: $SH$ מאונך לבסיס, ואלה שלושה משולשים ישרי זווית.` },
        { text: r`לכן $HA=HB=HC$`, say: r`תקין: המקצועות שווים ו־$SH$ משותף.` },
        { text: r`לכן $H$ היא מפגש התיכונים`, wrong: true, say: r`נקודה במרחק שווה מהקודקודים היא מרכז המעגל **החוסם**, מפגש האנכים האמצעיים.` },
        { text: r`$@SH=\frac13(@SA+@SB+@SC)$`, say: 'זו הנוסחה למפגש התיכונים. היא נובעת מהשורה הקודמת, ולכן נופלת איתה.' },
      ],
      help: { nudge: r`איזו נקודה במשולש נמצאת במרחק שווה משלושת הקודקודים?`, explain: r`$HA=HB=HC$ מגדיר את מרכז המעגל החוסם. הוא מתלכד עם מפגש התיכונים רק במשולש שווה צלעות.` },
      done: r`למשל, אם הבסיס ישר זווית, $H$ היא אמצע היתר. כשאין סימטריה מלאה, מחשבים.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: r`איך מוצאים את עקב הגובה מנקודה לצלע, ומה משתנה כשמורידים גובה לפאה?`,
      points: ['כותבים את העקב עם פרמטר', r`דורשים מכפלה $0$ עם כיוון הישר`, 'בפאה: שני פרמטרים ושני תנאים'],
      model: r`על צלע כותבים $@AH=t@AB$, מחשבים את $@CH$ ודורשים $@CH\cdot@AB=0$. יוצאת משוואה אחת ב־$t$. בפאה העקב הוא צירוף של שני כיוונים, ולכן יש שני פרמטרים ושתי משוואות, אחת מול כל כיוון.`,
    },
  ],
  takeaways: [r`$@AH=t@AB$ ו־$@CH\cdot@AB=0$. אם $t$ לא בין $0$ ל־$1$, העקב על ההמשך.`, 'במישור: שני פרמטרים, שני תנאים.'],
});
