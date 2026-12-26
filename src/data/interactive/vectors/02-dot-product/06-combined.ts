import { guided, type Mark } from '../../types';
import { figure, mid, r, scene, type P3 } from '../scene';

// SA = SB = 2, SC = 4, all three angles at S are 60 degrees.
const pts: Record<string, P3> = { S: [0, 0, 0], A: [2, 0, 0], B: [1, 1.732, 0], C: [2, 1.1547, 3.266] };
const M = mid(pts.A, pts.B), H: P3 = [2, 1.1547, 0];
const Z = scene({ ...pts, H }, -20, 24);
const t = (p: P3, s: string, dx: number, dy: number): Mark => ({ m: 'text', at: [Z.at(p)[0] + dx, Z.at(p)[1] + dy], text: s, color: 'b' });
const base = [...Z.edges('S-A A-B S-C C-A C-B'), ...Z.edges('S-B', { dash: true }), ...Z.names('S A B C'), Z.seg('S', M, { color: 'a' }), Z.dot(M, 'a'), t(M, 'M', -0.12, 0.1)];
const first = figure(Z.frame('פירמידה שבסיסה SAB והקודקוד C מעליו. M אמצע AB'), base);
const full = figure(Z.frame('אותה פירמידה, והגובה CH נופל מחוץ למשולש SAB, מעבר ל־AB'), base, Z.seg('C', H, { color: 'b', dash: true }), Z.seg(M, H, { color: 'a', dash: true }), Z.dot(H), t(H, 'H', 0.2, 0));

export default guided({
  goal: 'לפתור שאלה מלאה בלי מערכת צירים: אורך, זווית, גובה ונפח',
  minutes: 8,
  steps: [
    {
      kind: 'predict', title: 'מאיפה מתחילים?',
      text: r`בפירמידה $SABC$: $SA=SB=2$, $SC=4$, וכל שלוש הזוויות ליד $S$ הן $60^\circ$. יבקשו מכם אורך, זווית ונפח. מה תעשו ראשון?`,
      figure: first,
      options: [
        { text: 'אניח מערכת צירים', say: r`אפשר, אבל אין כאן אף זווית ישרה, והשיעורים יצאו עם שורשים.` },
        { text: 'אכין טבלה של כל המכפלות', say: 'כל סעיף ישתמש בה, ולכן עושים את זה פעם אחת בנחת.' },
        { text: 'אתחיל מסעיף א ואחשב מה שצריך', say: 'זה עובד, אבל אותן מכפלות יחזרו שוב ושוב, ובכל פעם אפשר לטעות.' },
      ],
      reveal: r`כשהנתונים הם אורכים וזוויות שאינן ישרות, עובדים עם $~u=@SA$, $~v=@SB$, $~w=@SC$, ומתחילים בטבלת מכפלות.`,
    },
    {
      kind: 'blanks', title: 'הטבלה',
      text: r`$|~u|=|~v|=2$, $|~w|=4$, וכל הזוויות $60^\circ$. השלימו.`,
      lines: [r`$~u\cdot~v=2\cdot2\cdot\tfrac12=[[1]]$`, r`$~u\cdot~w=~v\cdot~w=[[2]]$`, r`$|~w|^2=[[3]]$`],
      blanks: [
        { answer: '2', others: [{ tex: '4', say: r`זו מכפלת האורכים. כפלו גם בקוסינוס.` }, { tex: '0', say: r`$0$ מתאים לזווית ישרה. כאן $60^\circ$.` }] },
        { answer: '4', others: [{ tex: '8', say: r`$2\cdot4=8$, ונשאר לכפול ב־$\frac12$.` }, { tex: '2', say: r`$|~w|=4$, לא $2$.` }] },
        { answer: '16', others: [{ tex: '4', say: r`$~w\cdot~w$ הוא ריבוע האורך.` }, { tex: '8', say: r`$4^2$, לא $4\cdot2$.` }] },
      ],
      help: { nudge: r`בכל שורה: אורך כפול אורך כפול קוסינוס. לווקטור עם עצמו הזווית $0^\circ$.`, explain: r`$~u\cdot~v=2$, $~u\cdot~w=~v\cdot~w=4$, $|~u|^2=|~v|^2=4$, $|~w|^2=16$.` },
      done: r`שישה מספרים: $4,4,16$ בריבועים ו־$2,4,4$ במכפלות. מכאן לא צריך יותר את הזוויות.`,
    },
    {
      kind: 'input', title: 'סעיף א: אורך',
      text: r`$M$ אמצע $AB$. חשבו את $SM$. אפשר לכתוב עם שורש.`,
      figure: first, before: 'SM=', answer: { kind: 'number', value: Math.sqrt(3), tol: 0.01, display: r`\sqrt3` },
      wrong: [
        { value: 3, say: r`זה $SM^2$. נשאר שורש.` },
        { value: Math.SQRT2, say: r`נראה שהשמטתם את $2~u\cdot~v$. בטבלה הוא לא $0$.` },
        { value: 2, say: r`$2$ הוא אורך המקצועות. במשולש $SAB$ התיכון קצר מהם.` },
        { value: Math.sqrt(12), say: r`שכחתם את ה־$\frac12$ של אמצע הקטע.` },
        { value: Math.sqrt(6), say: r`גם $\frac12$ עולה בריבוע: $\frac14$.` },
      ],
      help: {
        nudge: r`$@SM=\frac12(~u+~v)$. העלו בריבוע, כולל ה־$\frac12$.`,
        sub: { ask: r`$(~u+~v)\cdot(~u+~v)=?$`, options: [{ text: r`$4+2\cdot2+4=12$`, ok: true, say: r`כן. עכשיו כפלו ב־$\frac14$.` }, { text: r`$4+4=8$`, say: r`חסר $2~u\cdot~v=4$.` }] },
        explain: r`$SM^2=\frac14(4+4+4)=3$, ולכן $SM=\sqrt3$.`,
      },
      done: r`בדיקה: $SAB$ שווה צלעות עם צלע $2$, והגובה בו הוא $\sqrt3$.`,
    },
    {
      kind: 'choice', title: 'סעיף ב: זווית',
      text: r`מהו $\cos\angle CSM$?`,
      figure: first,
      options: [
        { text: r`$\dfrac{4}{4\sqrt3}$`, ok: true, say: r`$~w\cdot@SM=\frac12(4+4)=4$, והאורכים $4$ ו־$\sqrt3$.` },
        { text: r`$\dfrac{8}{4\sqrt3}$`, say: r`$~w\cdot@SM$ הוא חצי הסכום של $4$ ו־$4$. וגם: יוצא יותר מ־$1$, וקוסינוס לא יכול.` },
        { text: r`$\dfrac12$, כי כל הזוויות $60^\circ$`, say: r`$60^\circ$ היא הזווית עם המקצועות. $SM$ עובר ביניהם, קרוב יותר ל־$SC$.` },
        { text: r`$\dfrac{4}{4\cdot3}$`, say: r`במכנה באים אורכים. $SM=\sqrt3$, ו־$3$ הוא הריבוע.` },
      ],
      help: { nudge: r`חשבו $~w\cdot\frac12(~u+~v)$ מהטבלה, וחלקו במכפלת האורכים.`, explain: r`$\cos\angle CSM=\frac4{4\sqrt3}=\frac1{\sqrt3}$, והזווית $54.7^\circ$ בקירוב.` },
      done: r`$\angle CSM\approx54.7^\circ$, קטנה מ־$60^\circ$. הגיוני, כי $SM$ הוא הכיוון ה״אמצעי״.`,
    },
    {
      kind: 'input', title: 'סעיף ג: עקב הגובה',
      text: r`$H$ עקב הגובה מ־$C$ לפאה $SAB$. מסימטריה $@SH=x(~u+~v)$. התנאי מול $~u$: $(@SH-~w)\cdot~u=0$. מהו $x$?`,
      before: 'x=', answer: { kind: 'number', value: 2 / 3, display: '2/3' },
      wrong: [
        { value: 1, say: r`נראה שהשמטתם את $~u\cdot~v=2$. גם $x~v\cdot~u$ נכנס למשוואה.` },
        { value: 1 / 2, say: r`$\frac12$ היה שם את $H$ ב־$M$. בדקו עם המשוואה.` },
        { value: 1.5, say: r`$6x=4$. מי חלקי מי?` },
        { value: 1 / 3, say: r`$\frac13$ מתאים למפגש התיכונים, ואין כאן סיבה לכך.` },
      ],
      help: {
        nudge: r`$x(~u+~v)\cdot~u=~w\cdot~u$. הציבו משני הצדדים מהטבלה.`,
        sub: { ask: r`$(~u+~v)\cdot~u=?$`, options: [{ text: r`$4+2=6$`, ok: true, say: r`כן. נשאר $6x=4$.` }, { text: r`$4$`, say: r`שכחתם את $~v\cdot~u=2$.` }] },
        explain: r`$6x=4$, ולכן $x=\frac23$. מול $~v$ יוצאת אותה משוואה.`,
      },
      done: r`$@SH=\frac23~u+\frac23~v$. אפשר לכתוב גם $@SH=\frac43@SM$.`,
    },
    {
      kind: 'choice', title: 'איפה נופל הגובה?',
      text: r`$@SH=\frac23~u+\frac23~v$. איפה $H$ ביחס למשולש $SAB$?`,
      options: [
        { text: r`מחוץ למשולש, מעבר ל־$AB$`, ok: true, say: r`סכום המקדמים $\frac43>1$.` },
        { text: 'בתוך המשולש', say: r`בתוך המשולש סכום המקדמים קטן מ־$1$. מה הסכום כאן?` },
        { text: r`על הצלע $AB$`, say: r`על $AB$ סכום המקדמים בדיוק $1$.` },
      ],
      help: { nudge: r`השוו ל־$@SM=\frac12~u+\frac12~v$, שנמצאת על $AB$.`, explain: r`$@SH=\frac43@SM$: ממשיכים שליש מעבר ל־$M$.` },
      done: r`זה תקין לגמרי. נפח מחשבים עם הגובה $CH$ גם כשהוא מחוץ לפירמידה.`,
    },
    {
      kind: 'order', title: 'סעיף ד: נפח',
      text: r`$@SH=\frac43@SM$, $SM=\sqrt3$. סדרו את חישוב הנפח.`,
      figure: full,
      lines: [
        { text: r`$SH^2=\frac{16}9\cdot3=\frac{16}3$`, why: r`קודם $SH$, כי הוא הניצב הידוע במשולש $SHC$.` },
        { text: r`פיתגורס: $CH^2=16-\frac{16}3=\frac{32}3$`, why: r`$CH\perp SH$, ולכן פיתגורס, אחרי שיש $SH^2$.` },
        { text: r`שטח $SAB$: $\frac12\cdot2\cdot2\cdot\sin60^\circ=\sqrt3$`, why: 'את שטח הבסיס מחשבים לפני שמציבים בנוסחת הנפח.' },
        { text: r`$V=\frac13\cdot\sqrt3\cdot\sqrt{\frac{32}3}$`, why: 'לנוסחת הנפח צריך גם שטח וגם גובה.' },
        { text: r`$V=\frac{4\sqrt2}3\approx1.89$`, why: 'הפישוט אחרון.' },
      ],
      help: { nudge: r`בדיקה לפי מה שצריך: הנפח צריך שטח וגובה, והגובה צריך את $SH$. סדר: $SH$, גובה, שטח, נפח.`, explain: r`$SH^2$, אחר כך $CH^2$ בפיתגורס, שטח הבסיס, הצבה ופישוט.` },
      done: r`$\sqrt3\cdot\sqrt{\frac{32}3}=\sqrt{32}=4\sqrt2$. כל המספרים הגיעו מהטבלה.`,
    },
    {
      kind: 'match', title: 'מפתח לשאלה הבאה',
      text: 'התאימו לכל ניסוח את הצעד הראשון.',
      pairs: [
        { left: '״חשבו את אורך הקטע״', right: 'מביעים אותו וכופלים בעצמו', hint: r`$|~x|^2=~x\cdot~x$.` },
        { left: '״חשבו את הזווית״', right: 'שני חצים מהקודקוד, מכפלה חלקי אורכים', hint: 'חפשו קוסינוס.' },
        { left: '״הוכיחו שהישר מאונך למישור״', right: 'שתי מכפלות אפס עם ישרים נחתכים', hint: 'לא מספיק ישר אחד.' },
        { left: '״מצאו את עקב הגובה לפאה״', right: 'שני פרמטרים ושני תנאי מאונכות', hint: 'נקודה במישור: שני נעלמים.' },
      ],
      help: { nudge: 'מה מחפשים: אורך, זווית, הוכחה או מקום?', explain: 'אורך: ריבוע. זווית: קוסינוס. מאונך למישור: שתי מכפלות. עקב: פרמטרים ותנאים.' },
      done: 'ארבעת הכלים נשענים על אותה טבלת מכפלות.',
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: 'קיבלתם פירמידה עם אורכים וזוויות שאינן ישרות. תארו את תוכנית העבודה שלכם.',
      points: ['בוחרים שלושה וקטורים מקודקוד אחד', 'מכינים טבלת מכפלות לפני סעיף א', 'מביעים כל קטע ומציבים מהטבלה', 'לא מוחקים מכפלה מעורבת בלי נתון'],
      model: r`בוחרים קודקוד שיודעים בו את הזוויות, ומסמנים ממנו $~u,~v,~w$. מחשבים מראש שלושה ריבועים ושלוש מכפלות. בכל סעיף מביעים את הווקטורים הדרושים, פותחים סוגריים ומציבים מהטבלה. מוחקים מכפלה רק אם היא באמת $0$.`,
    },
  ],
  takeaways: ['זוויות שאינן ישרות: טבלת מכפלות לפני סעיף א.', r`גובה יכול ליפול מחוץ לבסיס: בודקים את סכום המקדמים.`],
});
