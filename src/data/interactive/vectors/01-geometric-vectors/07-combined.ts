import { guided, type Mark } from '../../types';
import { figure, mid, r, scene, type P3 } from '../scene';

const pts: Record<string, P3> = { A: [0, 0, 0], B: [3.2, 0, 0], C: [3.2, 4.2, 0], D: [0, 4.2, 0], S: [1.2, 1.6, 4] };
const Y = scene(pts, 30, 16);
const tag = (p: P3, t: string, dx: number, dy: number, color: 'b' | 'c' | 'd' = 'b'): Mark => ({ m: 'text', at: [Y.at(p)[0] + dx, Y.at(p)[1] + dy], text: t, color });
const draw = (m: number, withN: boolean): Mark[] => {
  const M = mid(pts.S, pts.C, m), N = mid(pts.S, pts.B, m);
  return [
    ...Y.edges('B-C C-D S-B S-C S-D'), ...Y.names('A B C D S', 'A-B A-D A-S'),
    ...(withN ? [Y.face(['A', 'D', M, N], 'c')] : []),
    ...Y.arrow('A', 'B', 'a', '\\u{u}', -1), ...Y.arrow('A', 'D', 'c', '\\u{v}'), ...Y.arrow('A', 'S', 'e', '\\u{w}', withN ? -1 : 1),
    Y.dot(M, 'b'), tag(M, 'M', 0.28, 0.12), ...(withN ? [Y.seg(N, M, { color: 'b' }), Y.seg('A', N, { color: 'd' }), Y.dot(N, 'd'), tag(N, 'N', -0.3, 0.05, 'd')] : []),
  ];
};
const F = Y.frame('פירמידה SABCD שבסיסה מקבילית, החצים u, v, w יוצאים מ־A, ו־M על SC');
const given = figure(F, draw(1 / 3, false)), cut = figure({ ...F, label: F.label + '. המישור ADM חותך את SB בנקודה N' }, draw(1 / 3, true));

export default guided({
  goal: 'לתכנן ולפתור שאלה שלמה: הבעה, חיתוך עם מישור ומסקנה גאומטרית',
  minutes: 8,
  steps: [
    {
      kind: 'match', title: 'קודם מזהים את הכלי',
      text: 'לפני שמחשבים, קוראים את ניסוח הסעיף. התאימו לכל ניסוח את הפעולה הראשונה.',
      pairs: [
        { left: r`״הביעו את $@AM$״`, right: 'מסלול על מקצועות ונוסחת החלוקה', hint: 'מבקשים ביטוי, לא יחס ולא הוכחה.' },
        { left: r`״המישור חותך את $SB$ ב־$N$. באיזה יחס?״`, right: r`שתי הצגות ל־$@AN$ והשוואת מקדמים`, hint: 'נקודת חיתוך נמצאת גם על הישר וגם במישור.' },
        { left: r`״הוכיחו ש־$MN\parallel AD$״`, right: r`להראות ש־$@MN=k@AD$`, hint: 'מקבילות היא כפל במספר אחד.' },
        { left: r`״הוכיחו ש־$E,F,G$ על ישר אחד״`, right: 'שני חצים מאותה נקודה, אחד כפולה של השני', hint: 'כאן צריך גם נקודה משותפת.' },
      ],
      help: { nudge: 'חפשו בניסוח את המילה המכריעה: הביעו, חותך, מקביל, על ישר אחד.', explain: 'הביעו: מסלול. חותך: שתי הצגות. מקביל: כפולה. ישר אחד: כפולה ונקודה משותפת.' },
      done: 'ארבעת הכלים האלה מכסים כמעט כל סעיף בשאלת וקטורים גאומטריים. עכשיו נשתמש בהם ברצף.',
    },
    {
      kind: 'input', title: 'סעיף א: מביעים',
      text: r`בסיס הפירמידה $SABCD$ הוא מקבילית. $@AB=~u$, $@AD=~v$, $@AS=~w$. $M$ על $SC$, ו־$SM:MC=1:2$. כותבים $@AM=x~u+y~v+z~w$. מהו $z$?`,
      figure: given, before: 'z=',
      answer: { kind: 'number', value: 2 / 3, display: '2/3' },
      wrong: [
        { value: 1 / 3, say: r`$\frac13$ הוא המקדם של $~u$ ושל $~v$. $M$ קרובה ל־$S$, אז $~w$ צריך לקבל יותר.` },
        { value: 1, say: r`$~w$ הביא אתכם ל־$S$. בדרך מ־$S$ ל־$C$ יורדים, וזה מחסיר חלק מ־$~w$.` },
        { value: 1 / 2, say: r`$\frac12$ מתאים לאמצע $SC$. כאן $SM$ הוא חלק אחד מתוך שלושה.` },
        { value: 4 / 3, say: r`בדקו את הסימן: $@SC=@AC-@AS$, ולכן $~w$ מופיע שם עם מינוס.` },
      ],
      help: {
        nudge: r`$@AM=@AS+\frac13@SC$. מהו $@SC$?`,
        sub: { ask: r`למה שווה $@SC$?`, options: [{ text: r`$~u+~v-~w$`, ok: true, say: r`כן: $@AC-@AS$. עכשיו קחו שליש ממנו והוסיפו $~w$.` }, { text: r`$~u+~v+~w$`, say: r`מ־$S$ יורדים ל־$A$, וזה נגד $~w$.` }] },
        explain: r`$@AM=~w+\frac13(~u+~v-~w)$. מכנסים: $\frac13~u+\frac13~v+\frac23~w$.`,
      },
      done: r`$@AM=\frac13~u+\frac13~v+\frac23~w$. שמרו את השורה הזו, היא תחזור.`,
    },
    {
      kind: 'choice', title: 'סעיף ב: מתכננים',
      text: r`המישור $ADM$ חותך את $SB$ בנקודה $N$. איזה זוג הצגות יתאים ל־$@AN$?`,
      figure: cut,
      options: [
        { text: r`בישר: $~w+k(~u-~w)$. במישור: $s~v+r@AM$`, ok: true, say: r`הראשונה לאורך $SB$, השנייה בתוך המישור, שעובר דרך $A$.` },
        { text: r`בישר: $k(~u-~w)$. במישור: $s~v+r@AM$`, say: r`$k@SB$ מתחיל ב־$S$. מ־$A$ צריך קודם להגיע אליה.` },
        { text: r`בישר: $~w+k(~u-~w)$. במישור: $~w+s~v+r@AM$`, say: r`$S$ אינה במישור $ADM$, ולכן אי אפשר להיכנס אליו דרכה. $A$ כבר בתוכו.` },
        { text: r`בישר: $~w+k(~u-~w)$. במישור: $k~v+k@AM$`, say: r`התקדמות לאורך $SB$ ותנועה במישור הן דברים שונים. צריך שלוש אותיות שונות.` },
      ],
      help: { nudge: r`בדקו בכל הצגה מאיפה מתחילים, וכמה אותיות שונות יש.`, explain: r`על הישר: $@AN=@AS+k@SB$. במישור: $A$ היא נקודת הכניסה והכיוונים הם $@AD$ ו־$@AM$.` },
      done: r`המישור עובר דרך נקודת המוצא $A$, ולכן אין צורך בצעד כניסה. לכן $A$ היא בחירה טובה כאן.`,
    },
    {
      kind: 'blanks', title: 'משווים מקדמים',
      text: r`$~u,~v,~w$ אינם במישור אחד, ולכן ההצגה יחידה. השלימו את שלוש המשוואות.`,
      lines: [r`$~u:\quad k=[[1]]$`, r`$~v:\quad 0=[[2]]$`, r`$~w:\quad 1-k=[[3]]$`],
      blanks: [
        { answer: r`\tfrac r3`, others: [{ tex: r`r`, say: r`המקדם של $~u$ ב־$@AM$ הוא $\frac13$, לא $1$.` }, { tex: r`s+\tfrac r3`, say: r`$s$ כופל את $~v$ בלבד.` }] },
        { answer: r`s+\tfrac r3`, others: [{ tex: r`s`, say: r`גם ב־$@AM$ יש $~v$. ספרו את שני המקורות.` }, { tex: r`\tfrac r3`, say: r`שכחתם את $s~v$, הכיוון של $@AD$.` }] },
        { answer: r`\tfrac{2r}3`, others: [{ tex: r`\tfrac r3`, say: r`חזרו לסעיף א: המקדם של $~w$ שונה מהשניים האחרים.` }, { tex: r`1-r`, say: r`במישור אין $~w$ חופשי. הוא מגיע רק מתוך $r@AM$.` }] },
      ],
      help: { nudge: r`כתבו ליד את $r@AM=\frac r3~u+\frac r3~v+\frac{2r}3~w$.`, explain: r`$k=\frac r3$, $\ 0=s+\frac r3$, $\ 1-k=\frac{2r}3$.` },
      done: r`מהמשוואה הראשונה $r=3k$. הציבו בשלישית: $1-k=2k$.`,
    },
    {
      kind: 'input', title: 'היחס',
      text: r`$1-k=2k$, ו־$@SN=k@SB$. חשבו את $\dfrac{SN}{NB}$.`,
      before: r`\frac{SN}{NB}=`, answer: { kind: 'number', value: 1 / 2, display: '1/2' },
      wrong: [
        { value: 1 / 3, say: r`זה $k$, כלומר $\frac{SN}{SB}$. שאלו על $SN$ לעומת $NB$.` },
        { value: 2, say: r`זה $\frac{NB}{SN}$. קראו שוב מי במונה.` },
        { value: 2 / 3, say: r`זה החלק של $NB$ מתוך $SB$.` },
      ],
      help: {
        nudge: r`$k=\frac13$. איזה חלק מ־$SB$ נשאר ל־$NB$?`,
        sub: { ask: r`אם $SN=\frac13SB$, מהו $NB$?`, options: [{ text: r`$\frac23SB$`, ok: true, say: r`כן. עכשיו חלקו $\frac13$ ב־$\frac23$.` }, { text: r`$\frac13SB$`, say: r`אז הסכום היה רק $\frac23SB$. שני החלקים יחד הם $SB$ שלם.` }] },
        explain: r`$k=\frac13$, ולכן $SN:NB=\frac13:\frac23=1:2$.`,
      },
      done: r`$SN:NB=1:2$, בדיוק כמו $SM:MC$. מקרי? הסעיף הבא יגלה.`,
    },
    {
      kind: 'choice', title: 'סעיף ג: איזה מרובע?',
      text: r`$@AN=\frac13~u+\frac23~w$ ו־$@AM=\frac13~u+\frac13~v+\frac23~w$. מה אפשר לומר על המרובע $ANMD$?`,
      figure: cut,
      options: [
        { text: r`טרפז: $NM\parallel AD$ ואורכו שליש`, ok: true, say: r`$@NM=@AM-@AN=\frac13~v=\frac13@AD$.` },
        { text: r`מקבילית, כי $NM\parallel AD$`, say: r`המקבילות נכונה. במקבילית הצלעות הנגדיות גם שוות, וכאן $@NM=\frac13@AD$.` },
        { text: 'מרובע כללי, אין מידע', say: r`חשבו את $@NM$: סוף פחות התחלה. מה מצטמצם?` },
      ],
      help: { nudge: r`חסרו: $@NM=@AM-@AN$.`, explain: r`$@NM=\frac13~v=\frac13@AD$. שתי צלעות מקבילות ולא שוות: טרפז.` },
      done: r`לא נדרש חישוב חדש, רק חיסור של שתי שורות מהסעיפים הקודמים.`,
    },
    {
      kind: 'manipulate', title: 'מה אם מזיזים את M?',
      text: r`עכשיו $@SM=m\,@SC$. הזיזו את $M$, ומצאו את המקום שבו $NM$ הוא **חצי** מ־$AD$.`,
      widget: {
        ...F, label: 'אותה פירמידה עם החתך ADM. אפשר להזיז את M לאורך SC, והנקודה N זזה איתה',
        params: [{ id: 'm', label: '$m$', min: 0.1, max: 0.9, step: 0.1, init: 0.3 }],
        draw: ({ m }) => draw(m, true),
        read: ({ m }) => [r`$@SM=${m}\,@SC$, $\quad @SN=${m}\,@SB$`],
      },
      goal: ({ m }) => m === 0.5, solution: { m: 0.5 },
      near: [
        { when: ({ m }) => m === 0.2, say: r`$NM$ עדיין קצר מאוד. במה הוא תלוי, לדעתכם?` },
        { when: ({ m }) => m < 0.5, say: r`$NM$ קצר מחצי $AD$. ככל ש־$M$ יורדת, מה קורה לו?` },
        { when: () => true, say: r`$NM$ כבר ארוך מחצי $AD$. עלו מעט.` },
      ],
      help: {
        nudge: r`ב־$m=\frac13$ קיבלנו $NM=\frac13AD$. נחשו את הכלל.`,
        sub: { ask: r`מה קורה כאשר $m=1$, כלומר $M=C$ ו־$N=B$?`, options: [{ text: r`$NM=AD$`, ok: true, say: r`כן, $@BC=@AD$. אז היחס $NM:AD$ הוא פשוט $m$.` }, { text: r`$NM=0$`, say: r`זה קורה ב־$m=0$, כששתי הנקודות ב־$S$.` }] },
        explain: r`$@NM=m@SC-m@SB$, כלומר $@NM=m@BC=m~v$. לכן $m=\frac12$.`,
      },
      done: r`$@NM=m\,@BC=m\,@AD$. המישור עובר דרך $AD\parallel BC$, ולכן החתך עם $SBC$ תמיד מקביל להן.`,
    },
    {
      kind: 'order', title: 'כותבים תשובה לסעיף ג',
      text: r`סדרו הוכחה מסודרת לכך ש־$ANMD$ טרפז (כאשר $SM:MC=1:2$).`,
      lines: [
        { text: r`$@NM=@AM-@AN$`, why: 'מתחילים מהגדרת הקטע שרוצים להשוות.' },
        { text: r`$@NM=\frac13~v=\frac13@AD$`, why: 'אחרי ההצבה מהסעיפים הקודמים מזהים את הכפולה.' },
        { text: r`$N$ אינה על הישר $AD$, ולכן $NM\parallel AD$`, why: 'השוויון נותן כיוון. כדי לומר מקבילים צריך ישרים נפרדים.' },
        { text: r`$NM\neq AD$, ולכן המרובע הוא טרפז ולא מקבילית`, why: 'הסיווג הסופי נשען על המקבילות ועל יחס האורכים.' },
      ],
      help: { nudge: 'חישוב, זיהוי כפולה, מקבילות, סיווג.', explain: r`מחשבים $@NM$, מזהים $\frac13@AD$, מסיקים מקבילות, ומשווים אורכים.` },
      done: 'בבחינה הנקודות ניתנות גם על המילים. שתי השורות האחרונות הן חלק מההוכחה.',
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: 'קיבלתם שאלה עם שלושה סעיפים על פירמידה. מה תעשו לפני סעיף א, ומה תבדקו לפני כל סעיף חדש?',
      points: ['בוחרים נקודת מוצא אחת', 'מזהים את הכלי לפי ניסוח הסעיף', 'משתמשים בתוצאות של סעיפים קודמים'],
      model: r`בוחרים נקודת מוצא אחת שממנה יוצאים הווקטורים הנתונים, ומביעים ממנה כל נקודה. לפי הניסוח בוחרים כלי: מסלול, שתי הצגות או כפולה. לפני חישוב חדש בודקים אם הווקטור כבר הופיע בסעיף קודם.`,
    },
  ],
  takeaways: ['הניסוח קובע את הכלי: ״הביעו״, ״חותך״, ״מקביל״, ״על ישר אחד״.', 'נקודת מוצא אחת לכל השאלה, וכל סעיף נשען על הקודם.'],
});
