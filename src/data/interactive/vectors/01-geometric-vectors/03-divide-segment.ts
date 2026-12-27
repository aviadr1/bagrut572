import { guided, type Mark, type XY } from '../../types';
import { figure, mid, r, scene, type P3 } from '../scene';

const A: XY = [-3, 0.9], B: XY = [3, 0.9], O: XY = [-0.9, -1.7];
const on = (k: number): XY => [A[0] + (B[0] - A[0]) * k, 0.9];
const line = (k: number, parts = 12): Mark[] => [
  { m: 'seg', a: A, b: on(k), color: 'a', width: 4 }, { m: 'seg', a: on(k), b: B, color: 'c', width: 4 },
  ...Array.from({ length: parts + 1 }, (_, i): Mark => { const p = on(i / parts); return { m: 'seg', a: [p[0], p[1] - 0.12], b: [p[0], p[1] + 0.12], color: 'muted', width: 1.5 }; }),
  { m: 'text', at: [A[0], 1.35], text: 'A' }, { m: 'text', at: [B[0], 1.35], text: 'B' },
];
const fromO = (k: number): Mark[] => [
  { m: 'arrow', a: O, b: A, color: 'muted', width: 2 }, { m: 'arrow', a: O, b: B, color: 'muted', width: 2 }, { m: 'arrow', a: O, b: on(k), color: 'b', width: 3 },
  { m: 'text', at: [O[0], -2.15], text: 'O' },
];
const base = { x: [-3.6, 3.6] as XY, axes: false, grid: false };

const tet: Record<string, P3> = { S: [1.3, 1.8, 3.4], A: [0, 0, 0], B: [3.2, 1.4, 0], C: [0.4, 4.2, 0] };
const D = mid(tet.A, tet.B, 2 / 3), K = mid(tet.S, tet.C);
const S = scene(tet, -25, 18);
const pyramid = figure(S.frame('פירמידה SABC. D על AB קרובה ל־B, ו־K אמצע SC. חץ מ־K ל־D'),
  S.edges('S-A S-B S-C A-B B-C'), S.edges('A-C', { dash: true }), S.names('S A B C'),
  S.arrow(K, D, 'b'), S.dot(D, 'a'), S.dot(K, 'c'), { m: 'text', at: [S.at(D)[0] - 0.05, S.at(D)[1] - 0.38], text: 'D', color: 'a' } as Mark, { m: 'text', at: [S.at(K)[0] + 0.25, S.at(K)[1] + 0.12], text: 'K', color: 'c' } as Mark);

export default guided({
  goal: 'לתרגם יחס על קטע לווקטור, ולקרוא יחס מתוך וקטור',
  minutes: 7,
  steps: [
    {
      kind: 'predict', title: 'איזה חלק מהקטע?',
      text: r`נקודה $P$ על הקטע $AB$ מקיימת $AP:PB=1:3$. איזה חלק מהקטע השלם $AB$ הוא $AP$?`,
      options: [
        { text: r`$\frac13$`, say: r`$\frac13$ הוא $AP$ לעומת $PB$. שאלנו על $AP$ לעומת **כל** $AB$.` },
        { text: r`$\frac14$`, say: 'ספרתם את כל החלקים, גם את החלק של $AP$ עצמו.' },
        { text: r`$\frac34$`, say: r`זה החלק של $PB$, הקטע הארוך יותר.` },
      ],
      reveal: r`חלק אחד ועוד שלושה חלקים הם **ארבעה** חלקים שווים. $AP$ הוא אחד מהם, ולכן $@AP=\frac14@AB$.`,
      revealFigure: { ...base, label: 'קטע AB מחולק לארבעה חלקים שווים, P אחרי החלק הראשון', y: [0.2, 1.8], aspect: 0.22, draw: [...line(0.25, 4), { m: 'dot', at: on(0.25), color: 'b', r: 6 }, { m: 'text', at: [on(0.25)[0], 1.35], text: 'P', color: 'b' }] },
    },
    {
      kind: 'manipulate', title: 'מציבים את P במקום',
      text: r`הקטע מחולק ל־$12$ יחידות. גררו את $P$ למקום שבו $AP:PB=3:1$.`,
      widget: {
        ...base, label: 'קטע AB עם 12 יחידות ונקודה P שאפשר לגרור לאורכו', y: [-0.2, 1.9], aspect: 0.3,
        params: [{ id: 'k', label: r`$AP$ ביחידות`, min: 0, max: 12, step: 1, init: 6 }],
        drag: [{ name: 'P', label: 'P', x: ({ k }) => on(k / 12)[0], y: 0.9, set: (x) => ({ k: 2 * (x - A[0]) }) }],
        draw: ({ k }) => line(k / 12),
        read: ({ k }) => [r`$AP=${k}$ יחידות, $\quad PB=${12 - k}$ יחידות`],
      },
      goal: ({ k }) => k === 9, solution: { k: 9 },
      near: [
        { when: ({ k }) => k === 3, say: r`זה היחס ההפוך. $AP$ נכתב ראשון, ולכן הוא הארוך.` },
        { when: ({ k }) => k === 4 || k === 8, say: r`כאן אחד הקטעים גדול מהשני פי $2$. אנחנו צריכים פי $3$.` },
        { when: ({ k }) => k > 6, say: r`$AP$ כבר ארוך יותר. חלקו: האם הוא בדיוק פי $3$ מ־$PB$?` },
        { when: ({ k }) => k <= 6, say: r`$AP$ צריך להיות ארוך יותר מ־$PB$. לאיזה קצה $P$ קרובה?` },
      ],
      help: {
        nudge: r`כמה חלקים שווים יש בסך הכול ביחס $3:1$? חלקו את $12$ היחידות ביניהם.`,
        sub: { ask: r`ביחס $3:1$, כמה חלקים שווים יש בכל $AB$?`, options: [{ text: '$4$', ok: true, say: r`כן, ובכל חלק $12:4=3$ יחידות.` }, { text: '$3$', say: r`$3$ הם רק החלקים של $AP$. יש עוד חלק אחד ב־$PB$.` }] },
        explain: r`ארבעה חלקים, $3$ יחידות בכל אחד. $AP$ הוא שלושה מהם: $9$ יחידות.`,
      },
      done: r`$AP=\frac{9}{12}AB=\frac34AB$. החלק מהשלם הוא $\frac{3}{3+1}$.`,
    },
    {
      kind: 'blanks', title: 'מביטים מנקודה אחרת',
      text: r`אותה $P$, $AP:PB=3:1$. עכשיו יוצאים מנקודה $O$ ומגיעים ל־$P$ דרך $A$.`,
      figure: { ...base, label: 'נקודה O מתחת לקטע AB, וחצים ממנה אל A, אל B ואל P', y: [-2.4, 1.8], aspect: 0.58, draw: [...line(0.75, 4), ...fromO(0.75), { m: 'text', at: [on(0.75)[0], 1.35], text: 'P', color: 'b' }] },
      lines: [r`$@OP=@OA+[[1]]\,@AB$`, r`$@AB=[[2]]$`, r`$@OP=[[3]]\,@OA+\tfrac34@OB$`],
      blanks: [
        { answer: r`\tfrac34`, others: [{ tex: '3', say: r`$3$ פעמים $@AB$ היה מוציא אותנו הרחק מעבר ל־$B$. צריך חלק מהקטע.` }, { tex: r`\tfrac14`, say: r`זה החלק מ־$P$ ל־$B$. אנחנו צועדים מ־$A$ ל־$P$.` }] },
        { answer: r`@OB-@OA`, others: [{ tex: r`@OA-@OB`, say: r`זה $@BA$. סוף פחות התחלה.` }, { tex: r`@OA+@OB`, say: r`שני החצים יוצאים מ־$O$. כדי לצאת מ־$A$ צריך להפוך את $@OA$.` }] },
        { answer: r`\tfrac14`, others: [{ tex: r`\tfrac34`, say: r`אספו את $@OA$: היה אחד שלם, והורדנו ממנו $\frac34$.` }, { tex: r`-\tfrac34`, say: r`שכחתם את $@OA$ הראשון, שהיה שם מההתחלה.` }] },
      ],
      help: { nudge: r`מ־$A$ ל־$P$ הולכים $\frac34$ מהקטע.`, explain: r`$@OP=@OA+\frac34(@OB-@OA)$. מכנסים: $@OP=\frac14@OA+\frac34@OB$.` },
      done: r`סכום המקדמים הוא $1$. $P$ קרובה ל־$B$, ולכן דווקא המקדם של $@OB$ גדול.`,
    },
    {
      kind: 'match', title: 'לאיזה קצה הנקודה קרובה?',
      text: r`$P$ על הקטע $AB$. התאימו לכל יחס $AP:PB$ את הביטוי של $@OP$. לפני שמחשבים, שאלו לאיזה קצה $P$ קרובה.`,
      pairs: [
        { left: r`יחס $1:2$`, right: r`$\frac23@OA+\frac13@OB$`, hint: r`$P$ קרובה ל־$A$, ולכן $A$ מקבלת את המקדם הגדול.` },
        { left: r`יחס $2:1$`, right: r`$\frac13@OA+\frac23@OB$`, hint: r`$AP$ הוא שני חלקים מתוך שלושה. זה המקדם של $@OB$.` },
        { left: r`יחס $1:1$`, right: r`$\frac12@OA+\frac12@OB$`, hint: 'זו נקודת האמצע. שני הקצוות שווים.' },
        { left: r`יחס $4:1$`, right: r`$\frac15@OA+\frac45@OB$`, hint: r`חמישה חלקים בסך הכול. כמה מהם ב־$AP$?` },
      ],
      help: { nudge: r`המקדם של $@OB$ הוא החלק של $AP$ מתוך $AB$.`, explain: r`ביחס $m:n$ המקדם של $@OB$ הוא $\frac{m}{m+n}$, והמקדם של $@OA$ הוא $\frac{n}{m+n}$.` },
      done: r`המספרים מתחלפים בצד: $m$ שייך ל־$AP$, אבל הולך עם $@OB$. מי שקרוב יותר, המקדם שלו גדול יותר.`,
    },
    {
      kind: 'input', title: 'עוברים לפירמידה',
      text: r`$@SA=~u$, $@SB=~v$, $@SC=~w$. הנקודה $D$ על $AB$, ו־$AD:DB=2:1$. כותבים $@SD=x~u+y~v$. מהו $y$?`,
      figure: pyramid,
      before: 'y=', answer: { kind: 'number', value: 2 / 3, display: '2/3' },
      wrong: [
        { value: 1 / 3, say: r`זה המקדם של $~u$. $D$ קרובה ל־$B$, אז מי מקבל את המקדם הגדול?` },
        { value: 2, say: r`$2$ הוא היחס בין שני החלקים. חפשו איזה חלק $AD$ מ**כל** $AB$.` },
        { value: 1 / 2, say: r`$\frac12$ מתאים לאמצע. כאן $AD$ ארוך פי $2$ מ־$DB$.` },
      ],
      help: {
        nudge: r`$S$ ממלאת כאן את התפקיד של $O$. כמה חלקים שווים יש ב־$AB$?`,
        sub: { ask: r`איזה חלק מ־$AB$ הוא $AD$?`, options: [{ text: r`$\frac23$`, ok: true, say: r`כן, שניים מתוך שלושה. מכאן $@SD=~u+\frac23@AB$.` }, { text: r`$\frac12$`, say: r`$DB$ הוא חצי מ־$AD$. אבל אנחנו משווים ל־$AB$ השלם.` }] },
        explain: r`$@SD=~u+\frac23(~v-~u)=\frac13~u+\frac23~v$, ולכן $y=\frac23$.`,
      },
      done: r`$@SD=\frac13~u+\frac23~v$. סכום המקדמים $1$, כמו תמיד בנקודה על הקטע.`,
    },
    {
      kind: 'order', title: 'קטע בין שתי נקודות',
      text: r`באותה פירמידה $K$ היא אמצע $SC$. סדרו את הדרך אל $@KD$.`,
      figure: pyramid,
      lines: [
        { text: r`$AD:DB=2:1$, ולכן $@AD=\frac23@AB$`, why: r`קודם מתרגמים את היחס לחלק מהקטע השלם. כל השאר נשען על זה.` },
        { text: r`$@SD=~u+\frac23@AB$`, why: r`עכשיו אפשר ללכת מ־$S$ אל $D$, עם החלק שמצאנו.` },
        { text: r`$@SD=\frac13~u+\frac23~v$`, why: r`מציבים $@AB=~v-~u$ ומכנסים.` },
        { text: r`מחסרים $@SK=\frac12~w$: $\ @KD=\frac13~u+\frac23~v-\frac12~w$`, why: r`סוף פחות התחלה, אחרי ש־$@SD$ כבר מפושט.` },
      ],
      help: { nudge: r`מהי השורה היחידה שמשתמשת רק בנתון, בלי שום חישוב קודם?`, explain: r`יחס, הדרך מ־$S$ אל $D$, פישוט, ואז הפרש.` },
      done: r`כל חץ בין שתי נקודות פנימיות עובד כך: כותבים את שתיהן מאותה נקודת מוצא, ומחסרים.`,
    },
    {
      kind: 'find', title: 'מהמקדמים אל היחס',
      text: r`נתון $@OP=\frac27@OA+\frac57@OB$. תלמיד חיפש את $AP:PB$:`,
      lines: [
        { text: r`$\frac27+\frac57=1$, ולכן $P$ על הישר $AB$`, say: r`נכון: סכום מקדמים $1$ מבטיח ש־$P$ על הישר.` },
        { text: r`ליד $@OA$ כתוב $\frac27$, ולכן $AP=\frac27AB$`, wrong: true, say: r`המקדם הגדול הוא של $@OB$, ולכן $P$ קרובה ל־$B$ ו־$AP$ הוא דווקא הקטע הארוך.` },
        { text: r`$PB=AB-AP=\frac57AB$`, say: 'השורה נובעת נכון מהשורה שמעליה.' },
        { text: r`$AP:PB=2:5$`, say: 'גם כאן החישוב עקבי. הטעות נכנסה קודם.' },
      ],
      help: { nudge: r`בלי חישוב: לאיזה קצה $P$ קרובה? האם התשובה הסופית מתאימה לזה?`, explain: r`$@OP=@OA+\frac57@AB$, ולכן $AP=\frac57AB$ ו־$AP:PB=5:2$.` },
      done: r`$AP:PB=5:2$. בדיקה מהירה: מקדם גדול פירושו קרוב.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: r`כתבו לעצמכם הוראה קצרה: איך כותבים את $@OP$ כשנתון $AP:PB=m:n$, ואיך בודקים שלא התבלבלתם בין המקדמים?`,
      points: [r`הקטע כולו הוא $m+n$ חלקים`, r`$@OP=@OA+\frac{m}{m+n}@AB$`, 'הקצה הקרוב מקבל את המקדם הגדול, והסכום הוא $1$'],
      model: r`ב־$AB$ יש $m+n$ חלקים, ו־$AP$ הוא $m$ מהם. לכן $@OP=@OA+\frac{m}{m+n}@AB$, וזה שווה ל־$\frac{n}{m+n}@OA+\frac{m}{m+n}@OB$. בודקים שסכום המקדמים $1$ ושהקצה הקרוב ל־$P$ קיבל את המקדם הגדול.`,
    },
  ],
  takeaways: [r`$AP:PB=m:n$ פירושו $AP=\frac{m}{m+n}AB$.`, r`$@OP=\frac{n}{m+n}@OA+\frac{m}{m+n}@OB$: הקצה הקרוב מקבל את המקדם הגדול.`],
});
