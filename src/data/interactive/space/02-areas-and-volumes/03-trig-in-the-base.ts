import { guided, polar, type Mark, type XY } from '../../types';
import { num } from '../solid';
const r = String.raw;

const flat = (g: number): Mark[] => {
  const C: XY = [-3.5, -3], A: XY = [6.5, -3], p = polar(7, g), B: XY = [C[0] + p[0], C[1] + p[1]];
  return [
    { m: 'poly', pts: [C, A, B], close: true, fill: true, color: 'a' }, { m: 'seg', a: B, b: [B[0], -3], color: 'b', dash: true },
    { m: 'arc', at: C, from: 0, to: g, color: 'c' }, { m: 'text', at: [1.5, -4], text: '10' }, { m: 'text', at: [(C[0] + B[0]) / 2 - 0.6, (C[1] + B[1]) / 2 + 0.3], text: '7' },
    { m: 'text', at: [-4.1, -3.7], text: 'C' }, { m: 'text', at: [7.1, -3.7], text: 'A' }, { m: 'text', at: [B[0], B[1] + 0.5], text: 'B' },
  ];
};
/** B and C stay on a circle of radius 10, A moves. The angle at A is always 60. */
const B: XY = polar(10, 210), C: XY = polar(10, 330);
const TRI: Mark[] = [
  { m: 'poly', pts: [[-6, -3.5], [9, -3.5], [-2, 3.43]], close: true, color: 'fg' }, { m: 'arc', at: [-6, -3.5], from: 0, to: 60, label: '60°', color: 'b' },
  { m: 'text', at: [-6.6, -4.2], text: 'A' }, { m: 'text', at: [9.6, -4.2], text: 'B' }, { m: 'text', at: [-2, 3.9], text: 'C' }, { m: 'text', at: [1.5, -4.6], text: '15' }, { m: 'text', at: [-4.7, 0.3], text: '8' },
];

export default guided({
  goal: 'לפתור בסיס שאינו ישר זווית: שטח, צלע שלישית ורדיוס המעגל החוסם',
  minutes: 7,
  steps: [
    {
      kind: 'predict', title: 'פותחים זווית',
      text: r`לבסיס של מנסרה שתי צלעות קבועות, $10$ ו־$7$, מחוברות בציר ב־$C$. פותחים וסוגרים את הזווית ביניהן. באיזו זווית השטח הכי גדול?`,
      options: [
        { text: r`$60^\circ$`, say: 'כך נראים משולשים ״יפים״. נפתח את הציר ונמדוד.' },
        { text: r`$90^\circ$`, say: 'נבדוק. שימו לב לגובה של המשולש בזמן שהזווית משתנה.' },
        { text: 'ככל שהזווית גדולה יותר', say: r`נבדוק מה קורה כשמתקרבים ל־$180^\circ$.` },
      ],
      reveal: r`ב־$90^\circ$: אז הצלע $7$ היא עצמה הגובה, והשטח $35$. בכל זווית אחרת הגובה קצר יותר. עכשיו נמדוד כמה.`,
    },
    {
      kind: 'manipulate', title: 'חצי מהשטח',
      text: r`ב־$90^\circ$ השטח הוא $35$. מצאו זווית **חדה** שבה השטח הוא בדיוק חצי, $17.5$.`,
      widget: {
        label: 'משולש עם צלעות 10 ו-7 והזווית C שביניהן, שאפשר לשנות. הגובה לצלע 10 מקווקו.', x: [-10.6, 8.6], aspect: 0.62, axes: false,
        params: [{ id: 'g', label: r`$\gamma$`, min: 15, max: 165, step: 5, init: 90, show: (v) => `${v}^\\circ` }], draw: ({ g }) => flat(g),
        read: ({ g }) => [r`הגובה לצלע $10$: $${num(7 * Math.sin((g * Math.PI) / 180), 2)}$, $\quad$ השטח: $${num(35 * Math.sin((g * Math.PI) / 180), 2)}$`],
      },
      goal: ({ g }) => g === 30, solution: { g: 30 },
      near: [
        { when: ({ g }) => g === 45, say: r`חצי מהזווית לא נותן חצי מהשטח: ב־$45^\circ$ השטח עוד $24.75$.` },
        { when: ({ g }) => g === 150, say: r`השטח נכון, אבל הזווית קהה. יש גם זווית חדה עם אותו גובה.` },
        { when: ({ g }) => g > 30 && g <= 90, say: 'השטח עדיין גדול מחצי. סגרו עוד את הזווית.' },
        { when: ({ g }) => g < 30, say: 'השטח כבר קטן מחצי. פתחו מעט.' },
        { when: ({ g }) => g > 90, say: 'הזווית קהה. חפשו בצד השני, בין הזוויות החדות.' },
      ],
      help: {
        nudge: r`השטח יורד לחצי כשהגובה יורד לחצי, מ־$7$ ל־$3.5$.`,
        sub: { ask: r`לאיזו זווית חדה הסינוס הוא $\frac{1}{2}$?`, options: [{ text: r`$30^\circ$`, ok: true, say: r`$\sin30^\circ=\frac12$.` }, { text: r`$45^\circ$`, say: r`$\sin45^\circ\approx0.71$, יותר מחצי.` }] },
        explain: r`ב־$30^\circ$ הגובה הוא $7\sin30^\circ=3.5$ והשטח $\frac{10\cdot3.5}{2}=17.5$.`,
      },
      done: r`הגובה הוא $7\sin\gamma$. לכן השטח הוא $\frac{10\cdot7\sin\gamma}{2}$, והזווית היא זו **שבין** שתי הצלעות.`,
    },
    {
      kind: 'blanks', title: 'הבסיס של המנסרה שלנו',
      text: r`בבסיס מנסרה ישרה $AB=15$, $AC=8$, $\angle BAC=60^\circ$. השלימו.`,
      figure: { label: 'משולש ABC עם זווית 60 מעלות ב-A, AB שווה 15 ו-AC שווה 8', x: [-9, 12], aspect: 0.5, axes: false, grid: false, draw: TRI },
      lines: [r`$S=\dfrac{15\cdot8\cdot[[1]]}{2}=[[2]]$`, r`$BC^2=15^2+8^2-240\cdot[[3]]$`],
      blanks: [
        { answer: r`\sin60^\circ`, others: [{ tex: r`\cos60^\circ`, say: r`הגובה נמצא **מול** הזווית, ולכן סינוס.` }, { tex: r`\tan60^\circ`, say: r`$8$ היא היתר במשולש שיוצר הגובה, ולכן סינוס.` }] },
        { answer: r`30\sqrt3`, others: [{ tex: r`60\sqrt3`, say: r`$\frac{120}{2}=60$, ועוד $\sin60^\circ=\frac{\sqrt3}{2}$ שגם בו יש חצי.` }, { tex: '30', say: r`נשאר לכם $\frac12$ במקום $\frac{\sqrt3}{2}$. זה הקוסינוס של $60^\circ$.` }] },
        { answer: r`\cos60^\circ`, others: [{ tex: r`\sin60^\circ`, say: r`בשטח סינוס, במשפט הקוסינוסים קוסינוס. בדקו: ב־$90^\circ$ האיבר הזה צריך להתאפס.` }, { tex: '1', say: r`בלי הזווית מתקבל $(15-8)^2$, כאילו המשולש נסגר לגמרי.` }] },
      ],
      help: { nudge: r`אותם שלושה נתונים נותנים גם שטח וגם צלע שלישית.`, explain: r`$S=\frac{15\cdot8}{2}\cdot\frac{\sqrt3}{2}=30\sqrt3$, ו־$BC^2=225+64-240\cdot\frac12$.` },
      done: r`זכרו לבדוק ב־$90^\circ$: השטח חוזר ל־$\frac{ab}{2}$, והצלע חוזרת לפיתגורס.`,
    },
    {
      kind: 'input', title: 'הצלע השלישית',
      text: r`$BC^2=15^2+8^2-240\cos60^\circ$, כי $2\cdot15\cdot8=240$. מהו $BC$?`,
      before: 'BC=', answer: { kind: 'number', value: 13, display: '13' },
      wrong: [
        { value: 17, say: r`זה פיתגורס: $225+64=289$. הוא נכון רק ב־$90^\circ$, וכאן הזווית קטנה יותר.` },
        { value: 7, say: r`שכחתם את $\cos60^\circ=\frac12$: $289-240=49$.` },
        { value: Math.sqrt(409), say: r`הוספתם $120$ במקום לחסר. זווית חדה מקרבת את הקצוות, ולכן הצלע קצרה מ־$17$.` },
        { value: 169, say: r`זה $BC^2$. נשאר להוציא שורש.` },
      ],
      help: {
        nudge: r`חשבו קודם את האיבר האחרון לבדו.`,
        sub: { ask: r`כמה הוא $2\cdot15\cdot8\cdot\frac12$?`, options: [{ text: r`$120$`, ok: true, say: r`ומכאן $289-120$.` }, { text: r`$240$`, say: r`זה בלי החצי של $\cos60^\circ$.` }] },
        explain: r`$BC^2=289-120=169$, ולכן $BC=13$.`,
      },
      done: r`עכשיו אפשר מעטפת: עבור מנסרה בגובה $4$ היא $(15+8+13)\cdot4=144$, והנפח $120\sqrt3$.`,
    },
    {
      kind: 'match', title: 'מה נתון, מה צריך',
      text: 'התאימו לכל מצב את הנוסחה שמגיעה אליו בצעד אחד.',
      pairs: [
        { left: r`יש $b$, $c$ והזווית $\alpha$ שביניהן. צריך שטח`, right: r`$\frac{bc\sin\alpha}{2}$`, hint: 'חצי ממכפלת הצלעות, ועוד משהו שמתקן לגובה.' },
        { left: r`יש $b$, $c$ והזווית $\alpha$ שביניהן. צריך את $a$`, right: r`$a^2=b^2+c^2-2bc\cos\alpha$`, hint: 'פיתגורס עם תיקון.' },
        { left: r`יש $a$ והזווית $\alpha$ שמולה. צריך את $R$`, right: r`$\frac{a}{\sin\alpha}=2R$`, hint: 'משפט הסינוסים קשור למעגל החוסם.' },
        { left: r`יש שטח $S$ ואת $a$. צריך את הגובה ל־$a$`, right: r`$h_a=\frac{2S}{a}$`, hint: r`מ־$S=\frac{a\cdot h_a}{2}$ מבודדים.` },
      ],
      help: { nudge: 'שאלו: הזווית בין הצלעות, או מול הצלע?', explain: 'זווית בין צלעות: שטח עם סינוס, צלע שלישית עם קוסינוס. זווית מול צלע: רדיוס חוסם. שטח וצלע: גובה.' },
      done: r`את $R$ צריך בפירמידה עם מקצועות שווים. שם $R$ הוא המרחק מהעקב לקודקוד.`,
    },
    {
      kind: 'manipulate', title: r`למה $\frac{a}{\sin\alpha}$ הוא קוטר?`,
      text: r`$B$ ו־$C$ קבועות על מעגל שרדיוסו $10$, ו־$\angle BAC=60^\circ$ בכל מקום של $A$ על הקשת. הזיזו את $A$ עד ש**אחת הצלעות תעבור במרכז**.`,
      widget: {
        label: 'משולש ABC חסום במעגל עם מרכז O, והקודקוד A נע על המעגל', x: [-14, 14], aspect: 0.86, axes: false, grid: false,
        params: [{ id: 't', label: r`המקום של $A$`, min: 0, max: 180, step: 5, init: 100, show: (v) => `${v}^\\circ` }], drag: [{ name: 'A', label: 'A', r: 10, deg: 't' }],
        draw: ({ t }) => [{ m: 'ring', at: [0, 0], r: 10 }, { m: 'poly', pts: [B, C, polar(10, t)], close: true, fill: true, color: 'a' }, { m: 'dot', at: [0, 0], color: 'c' }, { m: 'text', at: [1, 0.4], text: 'O' }, { m: 'text', at: [-10.2, -6.4], text: 'B' }, { m: 'text', at: [10.2, -6.4], text: 'C' }],
        read: ({ t }) => { const b = (t + 30) / 2; return [r`$\angle A=60^\circ$`, r`$\angle B=${num(b)}^\circ,\quad\angle C=${num(120 - b)}^\circ$`]; },
      },
      goal: ({ t }) => t === 30 || t === 150, solution: { t: 30 },
      near: [
        { when: ({ t }) => t === 90, say: r`כאן המשולש שווה צלעות. המרכז בדיוק באמצע, ואף צלע לא עוברת דרכו.` },
        { when: ({ t }) => t > 30 && t < 150, say: r`המרכז עדיין בתוך המשולש. הזיזו את $A$ הלאה עד שצלע תיגע בו.` },
        { when: () => true, say: r`המרכז כבר מחוץ למשולש. חזרו מעט.` },
      ],
      help: {
        nudge: r`צלע שעוברת במרכז היא קוטר. מה הזווית שמולה?`,
        sub: { ask: r`זווית היקפית שנשענת על קוטר היא של:`, options: [{ text: r`$90^\circ$`, ok: true, say: r`לכן חפשו $90^\circ$ בין הזוויות.` }, { text: r`$60^\circ$`, say: r`$60^\circ$ נשענת כאן על $BC$, והוא קצר מהקוטר.` }] },
        explain: r`ב־$30^\circ$ הצלע $AB$ היא קוטר ו־$\angle C=90^\circ$. ב־$150^\circ$ הצלע $AC$ היא הקוטר.`,
      },
      done: r`נוצר משולש ישר זווית שהיתר שלו $2R$: $\sin\alpha=\frac{BC}{2R}$. הזווית $\alpha$ לא השתנתה בדרך, ולכן $\frac{BC}{\sin\alpha}=2R$ בכל משולש.`,
    },
    {
      kind: 'input', title: 'מקצועות שווים מעל בסיס כזה',
      text: r`בבסיס הפירמידה $BC=8\sqrt3$ ו־$\angle BAC=60^\circ$. נתון $SA=SB=SC=17$. חשבו את גובה הפירמידה.`,
      before: 'SO=', answer: { kind: 'number', value: 15, display: '15' },
      wrong: [
        { value: Math.sqrt(33), say: r`$\frac{8\sqrt3}{\sin60^\circ}=16$ הוא **הקוטר**. הרדיוס הוא $8$.` },
        { value: Math.sqrt(241), say: r`השתמשתם בחצי מ־$BC$. המקצוע מגיע לקודקוד, ולכן צריך את $R$.` },
        { value: Math.sqrt(97), say: r`השתמשתם ב־$BC$ כולו. העקב הוא מרכז המעגל החוסם, וצריך את $R$.` },
        { value: 9, say: r`$17-8=9$. הרדיוס נכון, אבל במשולש ישר זווית מחסרים ריבועים.` },
      ],
      help: {
        nudge: r`העקב הוא מרכז המעגל החוסם. מצאו את $R$ ואז פיתגורס.`,
        sub: { ask: r`$2R=\frac{8\sqrt3}{\sqrt3/2}$. מהו $R$?`, options: [{ text: r`$8$`, ok: true, say: r`$2R=16$.` }, { text: r`$16$`, say: r`זה $2R$.` }] },
        explain: r`$2R=16$, $R=8$, $SO=\sqrt{289-64}=15$.`,
      },
      done: r`זווית מול צלע נתנה רדיוס, והרדיוס נתן גובה.`,
    },
    {
      kind: 'find', title: 'מצאו את השורה',
      text: r`בסיס פירמידה הוא משולש שבו $AB=15$, $BC=13$, $AC=8$, $\angle BAC=60^\circ$. גובה הפירמידה $6$. כך חושב הנפח:`,
      lines: [
        { text: r`$S=\frac{AB\cdot BC\cdot\sin60^\circ}{2}$`, wrong: true, say: r`הזווית $60^\circ$ היא ב־$A$, ו־$BC$ לא יוצאת מ־$A$. הזווית צריכה להיות בין שתי הצלעות.` },
        { text: r`$S=\frac{15\cdot13}{2}\cdot\frac{\sqrt3}{2}\approx84.4$`, say: 'ההצבה תואמת לשורה שלפניה.' },
        { text: r`$V=\frac{S\cdot h}{3}$`, say: 'השורה תקינה: זו נוסחת הנפח של פירמידה.' },
        { text: r`$V\approx\frac{84.4\cdot6}{3}\approx168.9$`, say: 'החישוב נובע מהשטח שהתקבל קודם.' },
      ],
      help: { nudge: r`סמנו את $60^\circ$ על שרטוט. אילו צלעות נפגשות שם?`, explain: r`הצלעות שיוצאות מ־$A$ הן $AB=15$ ו־$AC=8$. $S=30\sqrt3$, ולכן $V=60\sqrt3\approx103.9$.` },
      done: r`$V=60\sqrt3\approx103.9$. קודקוד הזווית הוא הקודקוד המשותף לשתי הצלעות.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: 'קיבלתם בסיס שאינו ישר זווית, עם צלעות וזווית אחת. איך בוחרים נוסחה?',
      points: ['בודקים אם הזווית בין הצלעות או מול צלע', 'בין הצלעות: סינוס לשטח, קוסינוס לצלע השלישית', r`מול צלע: $\frac{a}{\sin\alpha}=2R$, למקצועות שווים`],
      model: r`מסמנים את הזווית על השרטוט. אם היא בין שתי צלעות ידועות, מחשבים שטח עם סינוס, וצלע שלישית עם משפט הקוסינוסים. אם היא מול צלע ידועה, משפט הסינוסים נותן את רדיוס המעגל החוסם, וזה מה שצריך כשהמקצועות הצדדיים שווים.`,
    },
  ],
  takeaways: [r`$S=\dfrac{bc\sin\alpha}{2}$: הזווית **בין** הצלעות.`, r`$a^2=b^2+c^2-2bc\cos\alpha$, $\qquad\dfrac{a}{\sin\alpha}=2R$`],
});
