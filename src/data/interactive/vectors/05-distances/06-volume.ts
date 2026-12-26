import { guided, type Mark } from '../../types';
import { mid, r, scene, type P3 } from '../scene';

const A: P3 = [0, 0, 0], B: P3 = [4, 0, 0], C: P3 = [1, 4, 0], T: P3 = [0.6, 1, 4.4];
const S = scene({ A, B, C, S: T }, 20, 18);
const pic = (k: number): Mark[] => {
  const M = mid(T, C, k), at = S.at(M);
  return [S.face([M, 'A', 'B'], 'b'), S.face([M, 'B', 'C'], 'b'), ...S.edges('A-C', { color: 'muted', dash: true, width: 1.3 }), ...S.edges('A-B B-C S-A S-B S-C', { width: 1.6 }), S.seg(M, 'A', { color: 'b', dash: true, width: 2 }), S.seg(M, 'B', { color: 'b', width: 2 }), S.dot(M, 'b', 6), { m: 'text', at: [at[0] + 0.35, at[1] + 0.05], text: 'M', color: 'b' }, ...S.names('A B C S')];
};

export default guided({
  goal: 'להשתמש בנפח כדי למצוא מרחק, ולהשוות נפחים בלי לחשב אותם',
  minutes: 8,
  steps: [
    {
      kind: 'manipulate', title: 'רק הגובה השתנה',
      text: r`$M$ נעה על $SC$ בפירמידה $SABC$. הביאו אותה למקום שבו נפח $MABC$ הוא **רבע** מנפח $SABC$.`,
      widget: {
        ...S.frame('פירמידה משולשת SABC, ונקודה M על המקצוע SC שמחוברת ל־A ול־B'),
        params: [{ id: 'k', label: r`$\frac{SM}{SC}$`, min: 0, max: 1, step: 0.05, init: 0.4 }],
        draw: ({ k }) => pic(k), read: ({ k }) => [r`$SM=${k}\cdot SC$`],
      },
      goal: ({ k }) => Math.abs(k - 0.75) < 0.001, solution: { k: 0.75 },
      near: [
        { when: ({ k }) => Math.abs(k - 0.25) < 0.03, say: r`כאן $M$ קרובה ל־$S$, והיא עדיין גבוהה. הנפח הוא שלושה רבעים.` },
        { when: ({ k }) => k > 0.75, say: r`נמוך מדי. $M$ כבר כמעט ב־$C$, והפירמידה כמעט שטוחה.` },
        { when: () => true, say: r`הבסיס $ABC$ לא משתנה. באיזה גובה צריכה להיות $M$ ביחס ל־$S$?` },
      ],
      help: { nudge: r`אותו בסיס, ולכן יחס הנפחים הוא יחס הגבהים מעל $ABC$.`, sub: { ask: r`הגובה של $M$ יחסי לאיזה קטע?`, options: [{ text: '$MC$', ok: true, say: r`כן: ב־$C$ הגובה אפס, ב־$S$ הוא מלא. צריך $MC=\frac14SC$.` }, { text: '$SM$', say: r`כש־$M=S$, $SM=0$, אבל הגובה מלא. זה הפוך.` }] }, explain: r`$MC=\frac14SC$, ולכן $SM=\frac34SC$.` },
      done: r`יחס הנפחים הוא $\frac{MC}{SC}$, בלי לדעת אף אורך. השתנה רק הגובה.`,
    },
    {
      kind: 'match', title: 'מה נשאר קבוע?',
      text: r`בכל זוג פירמידות מצאו את היחס בין הנפחים.`,
      pairs: [
        { left: 'אותו בסיס, גובה פי 3', right: '$3$', hint: r`$V=\frac13Sh$, ורק $h$ השתנה.` },
        { left: 'אותו גובה, כל צלעות הבסיס פי 2', right: '$4$', hint: 'שטח גדל בריבוע היחס.' },
        { left: 'כל האורכים פי 2', right: '$8$', hint: r`הבסיס פי $4$ וגם הגובה פי $2$.` },
        { left: 'הקודקוד זז במקביל לבסיס', right: '$1$', hint: 'האם הגובה השתנה?' },
      ],
      help: { nudge: r`בדקו בנפרד מה קרה לשטח הבסיס ומה קרה לגובה.`, explain: r`$3$, $\ 2^2=4$, $\ 2^2\cdot2=8$, ובתנועה מקבילה הגובה לא משתנה: $1$.` },
      done: 'קודקוד שנע על ישר מקביל לבסיס לא משנה נפח. זה טריק נפוץ בבגרות.',
    },
    {
      kind: 'blanks', title: 'שני בסיסים, נפח אחד',
      text: r`$SA,SB,SC$ מאונכים זה לזה, כל אחד באורך $6$. מחשבים את הנפח עם הבסיס $SAB$, ואז מוצאים את הגובה $h$ מ־$S$ ל־$ABC$.`,
      lines: [r`$V=\frac13\cdot18\cdot6=[[1]]$`, r`$ABC$ שווה צלעות, צלעו $[[2]]$, ושטחו $18\sqrt3$`, r`$h=\dfrac{3V}{18\sqrt3}=[[3]]$`],
      blanks: [
        { answer: '36', others: [{ tex: '108', say: r`זו מכפלת הבסיס בגובה. בפירמידה מחלקים ב־$3$.` }, { tex: '72', say: r`שטח $SAB$ הוא $\frac12\cdot6\cdot6=18$, כבר עם החצי.` }] },
        { answer: r`6\sqrt2`, others: [{ tex: '6', say: r`$AB$ הוא היתר במשולש $SAB$.` }, { tex: '12', say: r`$\sqrt{36+36}=\sqrt{72}$.` }] },
        { answer: r`2\sqrt3`, others: [{ tex: r`6\sqrt3`, say: r`$\frac{108}{18\sqrt3}=\frac6{\sqrt3}$, ואז מכפילים ב־$\sqrt3$ ומחלקים ב־$3$.` }, { tex: r`\frac{2}{\sqrt3}`, say: r`$3V=108$, לא $36$.` }] },
      ],
      help: { nudge: r`$h=\frac{3V}{S}$, כש־$S$ הוא שטח הבסיס החדש.`, explain: r`$\frac{108}{18\sqrt3}=\frac{6}{\sqrt3}=2\sqrt3$.` },
      done: r`בדיקה עם שיעורים: המישור $x+y+z-6=0$, והמרחק מהראשית $\frac6{\sqrt3}=2\sqrt3$.`,
    },
    {
      kind: 'input', title: 'מרחק מתוך נפח',
      text: r`נפח הפירמידה $DABC$ הוא $14$, ושטח הפאה $DAB$ הוא $6$. מהו המרחק של $C$ מהמישור $DAB$?`,
      before: 'h=', answer: { kind: 'number', value: 7, display: '7' },
      wrong: [{ value: 14 / 6, say: r`חסר $3$: $V=\frac13Sh$, ולכן $h=\frac{3V}S$.`  }, { value: 42, say: r`זה $3V$. נשאר לחלק בשטח.` }, { value: 84, say: r`מחלקים בשטח, לא כופלים.` }],
      help: { nudge: r`$C$ היא הקודקוד מול הפאה $DAB$.`, sub: { ask: r`$14=\frac13\cdot6\cdot h$. מהו $\frac13\cdot6$?`, options: [{ text: '$2$', ok: true, say: r`כן: $14=2h$.` }, { text: '$18$', say: 'זה כפול שלוש, לא שליש.' }] }, explain: r`$14=2h$, ולכן $h=7$.` },
      done: 'לא צריך שיעורים ולא משוואת מישור. נפח ידוע הוא קיצור דרך למרחק.',
    },
    {
      kind: 'find', title: 'איפה נפלה הטעות?',
      text: r`בפירמידה $SABC$: $SK=\frac23SA$, $SL=\frac34SB$, $SM=\frac12SC$. תלמידה חישבה את $\frac{V_{SKLM}}{V_{SABC}}$:`,
      lines: [
        { text: r`שטח $SKL$ הוא $\frac23\cdot\frac34=\frac12$ משטח $SAB$`, say: r`תקין: זווית משותפת ב־$S$, ולכן מכפילים את היחסים.` },
        { text: r`הגובה מ־$M$ ל־$SAB$ הוא $\frac12$ מהגובה מ־$C$`, say: r`תקין: הגבהים יחסיים למרחקים מ־$S$, על $SC$.` },
        { text: r`היחס: $\frac12+\frac12=1$`, wrong: true, say: r`נפח הוא מכפלה של שטח וגובה, ולכן כופלים: $\frac12\cdot\frac12=\frac14$.` },
      ],
      help: { nudge: r`האם ייתכן ש־$SKLM$ בגודל של כל הפירמידה?`, explain: r`$\frac23\cdot\frac34\cdot\frac12=\frac14$.` },
      done: r`היחס $\frac14$. לגוף שנשאר אחרי שחותכים את $SKLM$ יש $\frac34$ מהנפח.`,
    },
    {
      kind: 'choice', title: 'ומה עם בסיס מרובע?',
      text: r`בפירמידה $SABCD$ הבסיס מקבילית, ו־$M$ אמצע $SC$. איזה חלק מהנפח של $SABCD$ הוא $MBCD$?`,
      options: [
        { text: r`$\frac14$`, ok: true, say: r`משולש $BCD$ הוא חצי מהבסיס, והגובה מ־$M$ הוא חצי.` },
        { text: r`$\frac12$`, say: r`זה הגובה בלבד. גם הבסיס השתנה, ממקבילית למשולש $BCD$.` },
        { text: r`$\frac16$`, say: r`$\frac13$ מופיע בשני הנפחים ומצטמצם.` },
        { text: r`$\frac18$`, say: r`הבסיס הוא חצי, לא רבע. אלכסון חוצה מקבילית לשני משולשים שווים.` },
      ],
      help: { nudge: r`שני גורמים: איזה חלק מהבסיס, ואיזה חלק מהגובה.`, explain: r`$\frac12\cdot\frac12=\frac14$.` },
      done: 'בכל שאלת יחס: מה קרה לבסיס, מה קרה לגובה, ואז כופלים.',
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: 'איך נפח עוזר למצוא מרחק ממישור, ואיך משווים נפחים בלי לחשב?',
      points: ['אותו נפח עם כל פאה כבסיס', r`$h=\frac{3V}S$`, 'יחס: חלק הבסיס כפול חלק הגובה'],
      model: r`נפח פירמידה משולשת לא תלוי בפאה שבחרנו כבסיס. מחשבים אותו עם פאה נוחה, ואז $h=\frac{3V}S$ נותן את המרחק לפאה הלא נוחה. ביחס נפחים בודקים מה קרה לשטח הבסיס ומה קרה לגובה, וכופלים את שני היחסים.`,
    },
  ],
  takeaways: [r`$h=\dfrac{3V}{S}$: מרחק ממישור בלי משוואת מישור.`, 'יחס נפחים = יחס הבסיסים **כפול** יחס הגבהים.'],
});
