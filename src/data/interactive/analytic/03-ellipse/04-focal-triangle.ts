import { guided, type XY } from '../../types';
const r = String.raw;
const sq = (x0: number, x1: number, y0: number, y1: number) => ({ x: [x0, x1] as XY, y: [y0, y1] as XY, aspect: (y1 - y0) / (x1 - x0) });
const ell = (a: number, b: number, h = 0, d = 0): XY[] => Array.from({ length: 97 }, (_, i): XY => [h + a * Math.cos((i * Math.PI) / 48), d + b * Math.sin((i * Math.PI) / 48)]);
const two = (v: number) => String(Math.round(v * 100) / 100);
/** Point of x^2/81 + y^2/32 = 1 above x, and the angle F1 P F2 there. */
const up = (x: number) => Math.sqrt(32 * (1 - (x * x) / 81));
const angle = (x: number) => { const y = up(x), m = Math.hypot(x + 7, y), n = Math.hypot(x - 7, y); return (Math.acos((m * m + n * n - 196) / (2 * m * n)) * 180) / Math.PI; };

export default guided({
  goal: 'להגיע למכפלת המרחקים מהמוקדים, וממנה לשטח, לגובה ולזווית',
  minutes: 8,
  steps: [
    {
      kind: 'manipulate', title: 'זווית ישרה', text: r`באליפסה $\frac{x^2}{81}+\frac{y^2}{32}=1$ המוקדים $(\pm7,0)$. גררו את $P$ עד שהזווית $F_1PF_2$ ישרה.`,
      widget: {
        label: 'אליפסה, שני מוקדים ונקודה P שזזה על החצי העליון ומחוברת למוקדים', ...sq(-10, 10, -7, 8),
        params: [{ id: 'x', label: '$x_P$', min: -8.8, max: 8.8, step: 0.1, init: 1, slider: false }],
        drag: [{ name: 'P', label: 'P', x: 'x', y: ({ x }) => up(x) }],
        draw: ({ x }) => [{ m: 'poly', pts: ell(9, Math.sqrt(32)), color: 'a' }, { m: 'seg', a: [x, up(x)], b: [-7, 0], color: 'b', width: 3 }, { m: 'seg', a: [x, up(x)], b: [7, 0], color: 'c', width: 3 }, { m: 'seg', a: [-7, 0], b: [7, 0], color: 'd', width: 3 }, { m: 'dot', at: [-7, 0], label: 'F_1' }, { m: 'dot', at: [7, 0], label: 'F_2' }],
        read: ({ x }) => { const m = Math.hypot(x + 7, up(x)); return [r`$PF_1\approx${two(m)}$ $\quad$ $PF_2\approx${two(18 - m)}$`, r`הזווית: בערך $${Math.round(angle(x))}^\circ$`]; },
      },
      goal: ({ x }) => Math.abs(angle(x) - 90) < 0.8, solution: { x: 5.3 },
      near: [
        { when: ({ x }) => angle(x) > 90 && angle(x) < 96, say: 'כמעט. הזווית עוד קצת קהה.' },
        { when: ({ x }) => angle(x) > 90, say: 'הזווית קהה. ככל שמתקרבים לקצה הצדדי היא קטנה.' },
        { when: () => true, say: 'הזווית כבר חדה. חזרו מעט לכיוון המרכז.' },
      ],
      help: {
        nudge: r`למעלה, מעל המרכז, הזווית הכי גדולה. התקדמו משם הצידה.`,
        sub: { ask: r`כש־$P$ זזה על האליפסה, מה **לא** משתנה במשולש?`, options: [{ text: r`$PF_1+PF_2$ וגם $F_1F_2$`, ok: true, say: r`$18$ ו־$14$. רק הזווית והחלוקה ביניהם משתנות.` }, { text: r`הזווית $P$`, say: 'גררו וראו שהיא משתנה.' }] },
        explain: r`הזווית ישרה ליד $x\approx5.3$, וגם ליד $x\approx-5.3$.`,
      },
      done: r`המרחקים שם בערך $13.12$ ו־$4.88$, מספרים לא יפים. עכשיו ננסה לדעת את השטח בלי למצוא אותם.`,
    },
    {
      kind: 'input', title: 'רק המכפלה', text: r`נסמן $PF_1=m$ ו־$PF_2=n$. ידוע $m+n=18$, והזווית הישרה נותנת $m^2+n^2=14^2=196$. מהו $mn$?`,
      before: 'mn=', answer: { kind: 'number', value: 64, display: '64' },
      wrong: [
        { value: 128, say: r`זה $2mn$. ב־$(m+n)^2$ המכפלה מופיעה פעמיים.` },
        { value: 260, say: r`חיברתם. $m^2+n^2$ עובר אגף במינוס: $324-196$.` },
        { value: 81, say: r`$81$ היה מתקבל אילו $m=n=9$. כאן הם שונים.` },
        { value: 32, say: r`זה כבר השטח, $\frac{mn}2$. שאלנו על המכפלה.` },
      ],
      help: {
        nudge: r`העלו בריבוע את $m+n=18$.`,
        sub: { ask: r`$(m+n)^2$ שווה ל־`, options: [{ text: r`$m^2+n^2+2mn$`, ok: true, say: r`כלומר $324=196+2mn$.` }, { text: r`$m^2+n^2$`, say: r`בריבוע שצלעו $m+n$ יש גם שני מלבנים של $mn$.` }] },
        explain: r`$324=196+2mn$, ולכן $mn=64$.`,
      },
      done: r`לא היה צורך לדעת את $m$ ואת $n$. בדיקה: $13.12\cdot4.88\approx64$.`,
    },
    {
      kind: 'choice', title: 'מהשטח לגובה', text: r`$mn=64$ והזווית ב־$P$ ישרה. מה הגובה של $P$ מעל ציר $x$?`,
      options: [
        { text: r`$\frac{32}7$`, ok: true, say: r`השטח $32$, והבסיס $14$.` },
        { text: r`$\frac{64}7$`, say: r`לקחתם $64$ כשטח. שטח משולש ישר זווית הוא חצי ממכפלת הניצבים.` },
        { text: r`$\frac{16}7$`, say: r`$\frac{32}{14}$ שוכח את החצי בנוסחת השטח השנייה: $\frac{14\cdot h}2=32$.` },
        { text: r`$\frac{64}9$`, say: r`הבסיס הוא $F_1F_2=2c=14$, לא הציר הגדול.` },
      ],
      help: { nudge: r`כתבו את השטח פעמיים: עם $m,n$, ועם הבסיס $F_1F_2$.`, explain: r`$S=\frac{64}2=32$, וגם $S=\frac{14h}2$. לכן $h=\frac{32}7$.` },
      done: r`בזווית ישרה השטח יצא $32$, בדיוק $b^2$. זה לא מקרה: $2mn=4a^2-4c^2$.`,
    },
    {
      kind: 'predict', title: 'האם זה תמיד אפשרי?', text: r`באליפסה $\frac{x^2}{100}+\frac{y^2}{84}=1$ מתקיים $c=4$. האם יש עליה נקודה שממנה רואים את המוקדים בזווית ישרה?`,
      figure: { label: 'אליפסה כמעט עגולה ושני מוקדים קרובים למרכז', ...sq(-12, 12, -11, 11), draw: [{ m: 'poly', pts: ell(10, Math.sqrt(84)), color: 'a' }, { m: 'dot', at: [-4, 0], label: 'F_1' }, { m: 'dot', at: [4, 0], label: 'F_2' }] },
      options: [
        { text: 'כן, בכל אליפסה יש', say: r`נבדוק: לפי החשבון השטח היה צריך להיות $84$.` },
        { text: 'לא, המוקדים קרובים מדי', say: 'נכון. איך אפשר להוכיח את זה בלי ציור?' },
        { text: 'רק בקצה העליון', say: r`בקצה העליון הזווית הכי גדולה, אבל גם שם היא רק בערך $47^\circ$.` },
      ],
      reveal: r`בזווית ישרה השטח היה $b^2=84$. אבל השטח הגדול ביותר, בקצה העליון, הוא $\frac{8\cdot\sqrt{84}}2\approx36.7$. לכן אין נקודה כזו.`,
      revealFigure: { label: 'המשולש בקצה העליון, עם זווית חדה', ...sq(-12, 12, -11, 11), draw: [{ m: 'poly', pts: ell(10, Math.sqrt(84)), color: 'a' }, { m: 'poly', pts: [[-4, 0], [4, 0], [0, Math.sqrt(84)]], color: 'b', close: true, fill: true }, { m: 'dot', at: [-4, 0], label: 'F_1' }, { m: 'dot', at: [4, 0], label: 'F_2' }] },
    },
    {
      kind: 'blanks', title: 'זווית של 120 מעלות', text: r`$P$ על $\frac{x^2}{81}+\frac{y^2}{17}=1$, ולכן $m+n=18$ ו־$F_1F_2=16$. הזווית ב־$P$ היא $120^\circ$, ו־$\cos120^\circ=-\frac12$.`,
      lines: [r`$256=m^2+n^2[[1]]$`, r`$256=[[2]]-mn$`, r`$mn=68$`, r`$S=\tfrac12\cdot68\cdot\sin120^\circ$`, r`$S=[[3]]$`],
      blanks: [
        { answer: '+mn', others: [{ tex: '-mn', say: r`$-2mn\cos120^\circ$, והקוסינוס שלילי. מינוס כפול מינוס.` }, { tex: '+2mn', say: r`$2mn\cdot\frac12$ הוא $mn$.` }] },
        { answer: '324', others: [{ tex: '18', say: r`$m^2+n^2+mn=(m+n)^2-mn$. צריך $18^2$.` }, { tex: '196', say: r`כאן $m+n=18$, ובריבוע $324$.` }] },
        { answer: r`17\sqrt3`, others: [{ tex: r`34\sqrt3`, say: r`$\frac12\cdot68=34$, ועוד כפל ב־$\frac{\sqrt3}2$.` }, { tex: '-17', say: r`הצבתם קוסינוס. בנוסחת השטח יש סינוס.` }] },
      ],
      help: { nudge: r`משפט הקוסינוסים: $16^2=m^2+n^2-2mn\cos120^\circ$.`, explain: r`$256=m^2+n^2+mn=(m+n)^2-mn=324-mn$. לכן $mn=68$, והשטח $34\cdot\frac{\sqrt3}2=17\sqrt3$.` },
      done: r`הרעיון זהה לזווית ישרה: מחליפים את $m^2+n^2$ ב־$(m+n)^2-2mn$, ונשאר נעלם אחד.`,
    },
    {
      kind: 'input', title: 'כשידועה צלע', text: r`על $\frac{x^2}{169}+\frac{y^2}{120}=1$ יש נקודה $P$ עם $PF_1=16$. כמה מעלות הזווית $F_1PF_2$?`,
      before: r`\angle F_1PF_2=`, answer: { kind: 'number', value: 60, display: '60' },
      wrong: [
        { value: 120, say: r`בדקו את הסימן: $256+100-196$ חיובי, ולכן הזווית חדה.` },
        { value: 30, say: r`$\cos\alpha=\frac12$. $30^\circ$ מתאים ל־$\sin\alpha=\frac12$.` },
        { value: 90, say: r`לזווית ישרה צריך $m^2+n^2=196$, וכאן הסכום $356$.` },
      ],
      help: {
        nudge: r`מצאו קודם את $PF_2$ ואת $F_1F_2$.`,
        sub: { ask: r`מהן שתי הצלעות האחרות?`, options: [{ text: r`$PF_2=10$ ו־$F_1F_2=14$`, ok: true, say: r`$2a=26$ ו־$c=\sqrt{169-120}=7$.` }, { text: r`$PF_2=10$ ו־$F_1F_2=7$`, say: r`$7$ הוא $c$. הצלע היא $2c$.` }] },
        explain: r`$\cos\alpha=\frac{256+100-196}{2\cdot16\cdot10}$. זה $\frac{160}{320}=\frac12$, ולכן $60^\circ$.`,
      },
      done: r`כשנתונה צלע אחת, הסכום נותן את השנייה, ואז כל המשולש ידוע.`,
    },
    {
      kind: 'find', title: 'איפה נפלה הטעות?', text: r`״$P$ על $\frac{x^2}{64}+\frac{y^2}{28}=1$ והזווית $F_1PF_2$ ישרה. מצאו את שטח המשולש.״ תלמיד כתב:`,
      lines: [
        { text: r`$m+n=16$ ו־$F_1F_2=12$`, say: r`תקין: $a=8$ ו־$c=\sqrt{36}=6$.` },
        { text: r`$m^2+n^2=144$`, say: 'תקין, פיתגורס.' },
        { text: r`$mn=16^2-144$`, wrong: true, say: r`$16^2-144=112$ הוא $2mn$. חסרה חלוקה ב־$2$.` },
        { text: r`$mn=112$, $S=\frac{112}2$`, say: r`החצי הזה שייך לנוסחת השטח, והוא במקום.` },
      ],
      help: { nudge: r`פתחו את $(m+n)^2$. כמה פעמים מופיע $mn$?`, explain: r`$2mn=112$, $mn=56$ והשטח $28$.` },
      done: r`יש כאן **שני** חצאים שונים: אחד מהנוסחה $(m+n)^2$, ואחד משטח המשולש. ושוב השטח הוא $b^2$.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים', text: r`הסבירו איך מוצאים את שטח המשולש $PF_1F_2$ כשידועים האליפסה והזווית ב־$P$.`,
      points: [r`$m+n=2a$ והצלע השלישית $2c$`, 'פיתגורס או משפט הקוסינוסים', r`$(m+n)^2$ נותן את $mn$, בלי למצוא כל מרחק`],
      model: r`סכום המרחקים $m+n=2a$ והצלע השלישית $2c$ ידועים מהאליפסה. כותבים פיתגורס או קוסינוסים, מחליפים את $m^2+n^2$ ב־$(m+n)^2-2mn$, ונשאר נעלם אחד: המכפלה. השטח הוא $\frac12mn\sin\alpha$. את הגובה מוצאים מאותו שטח עם הבסיס $2c$.`,
    },
  ],
  takeaways: [r`$m^2+n^2=(m+n)^2-2mn$, ו־$m+n=2a$.`, r`מחפשים את $mn$, לא את $m$ ו־$n$.`],
});
