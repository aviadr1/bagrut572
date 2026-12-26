import { guided, type Mark } from '../../types';
import { box, figure, go, mid, r, scene, type P3 } from '../scene';

const Bx = box(3.4, 4, 3), K = mid(Bx.A, Bx.B), M = mid(Bx.B, Bx["C'"]), P = mid(Bx.A, M, 1 / 3);
const S = scene(Bx, -32, 18);
const nm = (p: P3, t: string, dx: number, dy: number, color: 'a' | 'b' | 'c' | 'd' | 'e' = 'b'): Mark => ({ m: 'text', at: [S.at(p)[0] + dx, S.at(p)[1] + dy], text: t, color });
const body: Mark[] = [...S.edges("A-B B-C A-A' B-B' C-C' A'-B' B'-C' C'-D' D'-A'"), ...S.edges("A-D C-D D-D'", { dash: true }), ...S.names("A B C D A' B' C' D'")];
const plane: Mark[] = [S.face([K, 'D', "A'"], 'c'), S.dot(K, 'c'), nm(K, 'K', 0, -0.4, 'c')];
const full = figure(S.frame("תיבה עם המישור שעובר דרך K אמצע AB, D ו־A', והקטע מ־A אל M מרכז הפאה הימנית"), body, plane, S.seg('A', M, { color: 'b' }), S.dot(M, 'b'), nm(M, 'M', 0.3, 0.1));
const kd: P3 = [Bx.D[0] - K[0], Bx.D[1] - K[1], Bx.D[2] - K[2]], ka: P3 = [Bx["A'"][0] - K[0], Bx["A'"][1] - K[1], Bx["A'"][2] - K[2]];
const Q = mid(Bx.D, Bx["A'"]);

export default guided({
  goal: 'למצוא היכן ישר פוגש מישור שעובר דרך שלוש נקודות בגוף',
  minutes: 8,
  steps: [
    {
      kind: 'predict', title: 'כמה מספרים צריך?',
      text: r`על ישר, מספר אחד קובע איפה אתם עומדים. כמה מספרים צריך כדי לקבוע מקום על מישור?`,
      options: [
        { text: 'אחד', say: 'עם מספר אחד אפשר ללכת רק קדימה ואחורה לאורך קו.' },
        { text: 'שניים', say: 'כמו שורה וטור על דף משבצות.' },
        { text: 'שלושה', say: 'שלושה מספרים מספיקים כבר לכל המרחב, גם מחוץ למישור.' },
      ],
      reveal: r`שניים. נכנסים למישור בנקודה אחת, ומשם נעים בשני כיוונים שבתוכו. מיד תנסו את זה.`,
    },
    {
      kind: 'manipulate', title: 'מטיילים בתוך מישור',
      text: r`$K$ אמצע $AB$. נכנסתם למישור $KDA'$ בנקודה $K$. הביאו את הנקודה הנעה אל $Q$, אמצע $DA'$.`,
      widget: {
        ...S.frame("תיבה עם המשולש KDA'. נקודה נעה בתוך המישור לפי s ו־r, והיעד Q באמצע DA'"),
        params: [{ id: 's', label: r`$s$ (לאורך $@KD$)`, min: 0, max: 1, step: 0.25, init: 0.25 }, { id: 'r', label: r`$r$ (לאורך $@KA'$)`, min: 0, max: 1, step: 0.25, init: 0 }],
        draw: ({ s, r: q }) => { const a = go(K, [s, kd]), e = go(a, [q, ka]); return [...body, ...plane, { m: 'dot', at: S.at(Q), color: 'd', r: 8, hollow: true }, nm(Q, 'Q', 0.32, 0.12, 'd'), ...(s ? S.arrow(K, a, 'a') : []), ...(q ? S.arrow(a, e, 'e') : []), S.dot(e, 'b', 6)]; },
        read: ({ s, r: q }) => [r`$@KP=${s}\,@KD+${q}\,@KA'$`],
      },
      goal: ({ s, r: q }) => s === 0.5 && q === 0.5, solution: { s: 0.5, r: 0.5 },
      near: [
        { when: ({ r: q }) => q === 0, say: r`כל עוד $r=0$ אתם על הישר $KD$. $Q$ לא נמצאת עליו.` },
        { when: ({ s }) => s === 0, say: r`כל עוד $s=0$ אתם על הישר $KA'$. צריך גם את הכיוון השני.` },
        { when: ({ s, r: q }) => s + q > 1, say: r`עברתם את הקטע $DA'$. עדיין במישור, אבל מחוץ למשולש.` },
        { when: ({ s, r: q }) => s !== q, say: r`$Q$ באמצע בין $D$ ל־$A'$. מה זה אומר על שני הכיוונים?` },
        { when: () => true, say: r`אתם בכיוון של $Q$, אבל עוד לא הגעתם אל $DA'$.` },
      ],
      help: {
        nudge: r`$Q$ נמצאת באותה מידה לכיוון $D$ ולכיוון $A'$.`,
        sub: { ask: r`לאן מגיעים עם $s=1$, $r=0$?`, options: [{ text: r`ל־$D$`, ok: true, say: r`כן. ועם $s=0$, $r=1$ מגיעים ל־$A'$. $Q$ באמצע ביניהם.` }, { text: r`ל־$Q$`, say: r`$s=1$ לבדו עובר את כל $KD$, עד הקצה שלו.` }] },
        explain: r`$@KQ=\frac12@KD+\frac12@KA'$, ולכן $s=r=\frac12$.`,
      },
      done: r`כל נקודה במישור $KDA'$ מתקבלת מזוג $s,r$ אחד. לכן היא $@KP=s@KD+r@KA'$.`,
    },
    {
      kind: 'blanks', title: 'כותבים נקודה כללית במישור',
      text: r`$@AB=~u$, $@AD=~v$, $@AA'=~w$. כתבו את $@AP$ עבור $P$ במישור $KDA'$.`,
      figure: figure(S.frame("תיבה עם המישור דרך K, D ו־A'"), body, plane, S.arrow(K, 'D', 'a'), S.arrow(K, "A'", 'e')),
      lines: [r`$@AP=[[1]]+s@KD+r@KA'$`, r`$@KD=[[2]]$`, r`$@KA'=[[3]]$`],
      blanks: [
        { answer: r`\tfrac12~u`, others: [{ tex: r`~u`, say: r`$~u$ מביא ל־$B$, שאינה במישור. נכנסים ב־$K$, אמצע $AB$.` }, { tex: r`~0`, say: r`$A$ אינה במישור. קודם צריך להגיע אליו.` }] },
        { answer: r`~v-\tfrac12~u`, others: [{ tex: r`\tfrac12~u-~v`, say: r`זה $@DK$. סוף פחות התחלה: $@AD-@AK$.` }, { tex: r`~v-~u`, say: r`זה $@BD$. אנחנו יוצאים מ־$K$.` }] },
        { answer: r`~w-\tfrac12~u`, others: [{ tex: r`~w+\tfrac12~u`, say: r`מ־$K$ חוזרים קודם אל $A$, נגד $~u$.` }, { tex: r`~w-~u`, say: r`זה $@BA'$. אנחנו יוצאים מ־$K$.` }] },
      ],
      help: { nudge: r`קודם הולכים מ־$A$ אל $K$, ורק אז נעים בתוך המישור.`, explain: r`נכנסים עם $\frac12~u$, ומוסיפים $s\left(~v-\frac12~u\right)$ ו־$r\left(~w-\frac12~u\right)$.` },
      done: r`נקודת כניסה ועוד שני כיוונים. בלי נקודת הכניסה היינו מתארים מישור אחר, דרך $A$.`,
    },
    {
      kind: 'choice', title: 'עכשיו הישר',
      text: r`$M$ מרכז הפאה $BCC'B'$, והישר $AM$ פוגש את המישור ב־$P$. איך כותבים את $P$ לפי הישר?`,
      figure: full,
      options: [
        { text: r`$@AP=k\left(~u+\frac12~v+\frac12~w\right)$`, ok: true, say: r`$@AM=@AB+@BM$, ו־$@BM$ הוא חצי מהאלכסון $@BC'$.` },
        { text: r`$@AP=k(~u+~v+~w)$`, say: r`זה הכיוון של $@AC'$. $M$ היא רק באמצע $BC'$.` },
        { text: r`$@AP=k\left(\frac12~u+\frac12~v+\frac12~w\right)$`, say: r`זה מכוון למרכז התיבה. הפאה $BCC'B'$ נמצאת במרחק $~u$ **שלם** מ־$A$.` },
      ],
      help: { nudge: r`לכו קודם מ־$A$ ל־$B$, ומשם אל מרכז הפאה.`, explain: r`$@BM=\frac12(~v+~w)$, ולכן $@AM=~u+\frac12~v+\frac12~w$.` },
      done: r`שתי הצגות ל־$@AP$: עם $k$ לאורך הישר, ועם $s,r$ בתוך המישור.`,
    },
    {
      kind: 'match', title: 'שלוש משוואות',
      text: r`$~u,~v,~w$ אינם במישור אחד, ולכן ההצגה יחידה. התאימו לכל וקטור את המשוואה של המקדמים שלו.`,
      pairs: [
        { left: r`$~u$`, right: r`$k=\frac12-\frac s2-\frac r2$`, hint: r`$~u$ מופיע בנקודת הכניסה וגם בשני הכיוונים. חפשו את המשוואה הארוכה.` },
        { left: r`$~v$`, right: r`$\frac k2=s$`, hint: r`במישור, $~v$ מופיע רק ב־$@KD$, שנכפל ב־$s$.` },
        { left: r`$~w$`, right: r`$\frac k2=r$`, hint: r`במישור, $~w$ מופיע רק ב־$@KA'$, שנכפל ב־$r$.` },
      ],
      help: { nudge: r`עברו על שתי ההצגות וסמנו רק את האות שאתם בודקים.`, explain: r`בישר המקדמים הם $k,\frac k2,\frac k2$. במישור הם $\frac12-\frac s2-\frac r2$, $s$, $r$.` },
      done: r`שלושה נעלמים, שלוש משוואות. זה תמיד יוצא כך בחיתוך של ישר ומישור.`,
    },
    {
      kind: 'input', title: 'היכן הם נפגשים?',
      text: r`הציבו $s=r=\frac k2$ במשוואה של $~u$: $\ k=\frac12-\frac s2-\frac r2$. מצאו את $k$.`,
      before: 'k=', answer: { kind: 'number', value: 1 / 3, display: '1/3' },
      wrong: [
        { value: 1 / 6, say: r`זה $s$ וגם $r$. חזרו אל $k$, שגדול מהם פי $2$.` },
        { value: 1 / 4, say: r`נראה שהצבתם $s=r=k$. כאן כל אחד מהם הוא **חצי** מ־$k$.` },
        { value: 1, say: r`בדקו את הסימן: $-\frac s2-\frac r2$ הוא $-\frac k2$, ובהעברת אגף הוא מצטרף ל־$k$.` },
      ],
      help: {
        nudge: r`כמה הם $\frac s2+\frac r2$ כאשר $s=r=\frac k2$?`,
        sub: { ask: r`$\frac12\cdot\frac k2+\frac12\cdot\frac k2=?$`, options: [{ text: r`$\frac k2$`, ok: true, say: r`לכן $k=\frac12-\frac k2$.` }, { text: r`$k$`, say: r`כל מחובר הוא $\frac k4$. שניים כאלה הם $\frac k2$.` }] },
        explain: r`$k=\frac12-\frac k2$, ולכן $\frac{3k}2=\frac12$ ו־$k=\frac13$.`,
      },
      done: r`$@AP=\frac13@AM$, כלומר $AP:PM=1:2$. וגם $s=r=\frac16$: שניהם חיוביים וסכומם קטן מ־$1$, ולכן $P$ בתוך המשולש $KDA'$.`,
    },
    {
      kind: 'order', title: 'השלד של כל שאלה כזאת',
      text: r`סדרו את שלבי הפתרון לפי הסדר שבו כותבים אותם במחברת.`,
      figure: figure(S.frame("אותה תיבה, עם נקודת החיתוך P מסומנת"), body, plane, S.seg('A', M, { color: 'b' }), S.dot(M, 'b'), nm(M, 'M', 0.3, 0.1), S.dot(P, 'd', 6), nm(P, 'P', 0.3, -0.2, 'd')),
      lines: [
        { text: r`כותבים את $@AP$ לפי הישר, עם $k$, ולפי המישור, עם $s,r$`, why: 'בלי שתי ההצגות אין מה להשוות.' },
        { text: r`מנמקים: $~u,~v,~w$ אינם במישור אחד, ולכן ההצגה יחידה`, why: 'הנימוק נותן רשות להשוות, ולכן הוא בא לפני המשוואות.' },
        { text: 'משווים את שלושת המקדמים', why: 'אחרי שיש רשות, כותבים את המערכת.' },
        { text: r`פותרים את המערכת ומוצאים את $k$`, why: r`$k$ מתקבל רק מתוך המערכת.` },
        { text: 'מתרגמים את $k$ ליחס המבוקש', why: 'היחס הוא מה ששאלו, והוא נקרא מתוך $k$.' },
      ],
      help: { nudge: 'שאלו על כל שלב: מה חייב להיות כתוב לפניו?', explain: r`שתי הצגות, נימוק, השוואה, פתרון, תרגום ליחס.` },
      done: 'השלד הזה זהה בתיבה, במנסרה ובפירמידה. משתנים רק הווקטורים.',
    },
    {
      kind: 'find', title: 'תשובה שלא ייתכן שהיא נכונה',
      text: r`באותה תיבה חיפשו היכן הישר $BD'$ פוגש את המישור $ACB'$. יצא $k=0$, כלומר הנקודה $B$ עצמה, אף שהיא לא במישור. מצאו את השורה הבעייתית:`,
      lines: [
        { text: r`$@BD'=-~u+~v+~w$`, say: r`תקין: $B\to A\to D\to D'$.` },
        { text: r`על הישר: $@AP=k(-~u+~v+~w)$`, wrong: true, say: r`$k@BD'$ הוא רק $@BP$. מ־$A$ צריך קודם להגיע אל $B$, ולכן חסר $~u$.` },
        { text: r`במישור: $@AP=s(~u+~v)+r(~u+~w)$`, say: r`תקין. $A$ עצמה במישור, ולכן כאן לא צריך צעד כניסה.` },
        { text: r`$-k=s+r,\ k=s,\ k=r$, ולכן $k=0$`, say: 'ההשוואה והפתרון נובעים נכון ממה שנכתב למעלה.' },
      ],
      help: { nudge: r`בכל הצגה של $@AP$ בדקו: האם יצאנו באמת מ־$A$?`, explain: r`$@AP=~u+k(-~u+~v+~w)$. אז $1-k=2k$ ו־$k=\frac13$.` },
      done: r`עם נקודת ההתחלה: $1-k=s+r=2k$, ולכן $k=\frac13$. תוצאה מוזרה היא רמז לבדוק מאיפה יצאתם.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: r`הסבירו לחבר איך מוצאים את נקודת החיתוך של ישר עם מישור $KLN$, וכמה פרמטרים צריך.`,
      points: ['ישר: פרמטר אחד', 'מישור: נקודת כניסה ושני פרמטרים', r`$~u,~v,~w$ אינם במישור אחד, ולכן משווים שלושה מקדמים`],
      model: r`כותבים את הנקודה פעמיים מאותה נקודת מוצא. לפי הישר יש פרמטר אחד. לפי המישור נכנסים בנקודה $K$ ומוסיפים $s@KL+r@KN$. שלושת וקטורי הבסיס אינם במישור אחד, ולכן ההצגה יחידה ומשווים שלושה מקדמים. פותרים ומתרגמים ליחס.`,
    },
  ],
  takeaways: [r`נקודה במישור $KLN$: $@AP=@AK+s@KL+r@KN$.`, r`משווים שלושה מקדמים, אחרי הנימוק ״אינם במישור אחד״.`],
});
