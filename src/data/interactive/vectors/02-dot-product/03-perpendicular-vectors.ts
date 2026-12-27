import { guided, type Mark, type XY } from '../../types';
import { box, figure, r, scene, BOX_BACK, BOX_FRONT } from '../scene';

const rect = (k: number): Mark[] => {
  const E: XY = [4 * k, 2];
  return [
    { m: 'poly', pts: [[0, 0], [4, 0], [4, 2], [0, 2]], close: true, color: 'muted' }, { m: 'seg', a: [4, 0], b: [0, 2], color: 'a', width: 3 }, { m: 'seg', a: [0, 0], b: E, color: 'b', width: 3 },
    { m: 'text', at: [-0.25, -0.2], text: 'A' }, { m: 'text', at: [4.25, -0.2], text: 'B' }, { m: 'text', at: [4.25, 2], text: 'C' }, { m: 'text', at: [-0.25, 2], text: 'D' },
  ];
};
const frame = { x: [-0.7, 4.8] as XY, y: [-0.6, 2.8] as XY, aspect: 0.62, axes: false, grid: false };
const cube = scene(box(3, 3, 3), 35, 18);

export default guided({
  goal: 'להוכיח שקטעים מאונכים, ולמצוא נקודה שיוצרת זווית ישרה',
  minutes: 7,
  steps: [
    {
      kind: 'predict', title: 'מאונכים בלי להיפגש?',
      text: r`בקובייה, המקצוע $AA'$ והמקצוע $BC$ לא נפגשים לעולם. אפשר לומר עליהם שהם מאונכים?`,
      figure: figure(cube.frame("קובייה שבה מודגשים המקצועות AA' ו־BC"), cube.edges(BOX_FRONT), cube.edges(BOX_BACK, { dash: true }), cube.names("A B C D A' B' C' D'"), cube.seg('A', "A'", { color: 'b' }), cube.seg('B', 'C', { color: 'a' })),
      options: [
        { text: 'לא, צריך נקודת מפגש', say: 'במישור זה תמיד כך. במרחב אנחנו מודדים זווית בין כיוונים, לא במקום מפגש.' },
        { text: 'כן', say: r`הכיוונים $@AA'$ ו־$@BC=@AD$ יוצרים זווית ישרה.` },
      ],
      reveal: r`כן. וקטור אפשר להזיז, ולכן שואלים רק על הכיוונים. המבחן יהיה המכפלה הסקלרית, כי $\cos90^\circ=0$.`,
    },
    {
      kind: 'manipulate', title: 'מחפשים זווית ישרה',
      text: r`במלבן $AB=4$ ו־$AD=2$. $E$ נעה על $DC$, ו־$@DE=k@AB$. מצאו את המקום שבו $AE\perp BD$.`,
      widget: {
        ...frame, label: 'מלבן ABCD עם האלכסון BD ועם קטע AE. הנקודה E נעה על הצלע DC',
        params: [{ id: 'k', label: '$k$', min: 0, max: 1, step: 0.05, init: 0.7 }],
        drag: [{ name: 'E', label: 'E', x: ({ k }) => 4 * k, y: 2, set: (x) => ({ k: x / 4 }) }],
        draw: ({ k }) => rect(k),
        read: ({ k }) => [r`$@AE\cdot@BD=${Math.round((4 - 16 * k) * 100) / 100 + 0}$`],
      },
      goal: ({ k }) => k === 0.25, solution: { k: 0.25 },
      near: [
        { when: ({ k }) => k === 0.5, say: r`אמצע $DC$ הוא ניחוש טבעי, אבל הזווית שם עוד לא ישרה. מה אומר הסימן של המכפלה?` },
        { when: ({ k }) => k > 0.25, say: r`המכפלה שלילית, כלומר הזווית בין $@AE$ ל־$@BD$ קהה. התקרבו ל־$D$.` },
        { when: () => true, say: r`המכפלה חיובית, כלומר הזווית חדה. התרחקו מעט מ־$D$.` },
      ],
      help: {
        nudge: r`הזיזו את $E$ עד שהמכפלה מתאפסת.`,
        sub: { ask: r`מה צריכה להיות המכפלה הסקלרית כשהזווית ישרה?`, options: [{ text: '$0$', ok: true, say: r`כן, $\cos90^\circ=0$. חפשו את $k$ שנותן את זה.` }, { text: '$1$', say: r`$\cos0^\circ=1$. זה מצב של אותו כיוון.` }] },
        explain: r`ב־$k=\frac14$ המכפלה $0$, והקטעים מאונכים.`,
      },
      done: r`מאונכים **בדיוק** כשהמכפלה $0$. עכשיו נמצא את $\frac14$ בלי לגרור.`,
    },
    {
      kind: 'blanks', title: 'מוצאים את k בחישוב',
      text: r`$@AB=~u$, $@AD=~v$, $|~u|=4$, $|~v|=2$, ובמלבן $~u\cdot~v=0$.`,
      lines: [r`$@AE=~v+[[1]]\,~u,\quad @BD=[[2]]$`, r`$@AE\cdot@BD=|~v|^2-k|~u|^2=[[3]]$`, r`$k=\tfrac14$`],
      blanks: [
        { answer: 'k', others: [{ tex: '(1-k)', say: r`$1-k$ הוא החלק מ־$E$ ל־$C$. אנחנו הולכים מ־$D$ ל־$E$.` }, { tex: '4k', say: r`$|~u|=4$ ייכנס רק כשנחשב. בווקטור עצמו כתוב $k~u$.` }] },
        { answer: r`~v-~u`, others: [{ tex: r`~u-~v`, say: r`זה $@DB$. התוצאה תצא אותו דבר, אבל כאן ביקשנו $@BD$: סוף פחות התחלה.` }, { tex: r`~u+~v`, say: r`זה האלכסון השני, $@AC$.` }] },
        { answer: '4-16k', others: [{ tex: '2-4k', say: r`צריך **ריבועי** אורכים: $|~v|^2=4$, $|~u|^2=16$.` }, { tex: '4+16k', say: r`$k~u\cdot(-~u)$ נותן מינוס.` }] },
      ],
      help: { nudge: r`פתחו את $(~v+k~u)\cdot(~v-~u)$. אילו איברים נעלמים כי $~u\cdot~v=0$?`, explain: r`$|~v|^2-k|~u|^2=4-16k=0$, ולכן $k=\frac14$.` },
      done: r`שני האיברים המעורבים נעלמו בזכות המלבן. בצעד הבא זה כבר לא יקרה.`,
    },
    {
      kind: 'input', title: 'עכשיו בלי מלבן',
      text: r`$ABCD$ מקבילית: $|~u|=4$, $|~v|=3$ ו־$~u\cdot~v=6$. שוב $@AE=~v+k~u$. לאיזה $k$ מתקיים $AE\perp BD$?`,
      before: 'k=', answer: { kind: 'number', value: 0.3, display: '3/10' },
      wrong: [
        { value: 9 / 16, say: r`מחקתם את $~u\cdot~v$ כמו במלבן. כאן הוא $6$, ולא $0$.` },
        { value: 1.5, say: r`בדקו את הסימן של $~v\cdot(-~u)$: הוא $-6$.` },
        { value: 3 / 22, say: r`בדקו את הסימן של $k~u\cdot~v$: הוא $+6k$.` },
      ],
      help: {
        nudge: r`פתחו את $(~v+k~u)\cdot(~v-~u)$ לארבעה איברים, ואל תמחקו אף אחד.`,
        sub: { ask: r`$~v\cdot~v-~v\cdot~u=?$`, options: [{ text: r`$9-6=3$`, ok: true, say: r`כן. והחלק השני: $k(~u\cdot~v-|~u|^2)=k(6-16)$.` }, { text: r`$9-0=9$`, say: r`$~u\cdot~v=6$ בנתון. רק במלבן הוא $0$.` }] },
        explain: r`$9-6+6k-16k=3-10k=0$, ולכן $k=\frac3{10}$.`,
      },
      done: r`מוחקים $~u\cdot~v$ רק כשיש נתון שמרשה זאת: מלבן, תיבה, או ״מאונכים״.`,
    },
    {
      kind: 'match', title: 'איזו מקבילית זו?',
      text: r`במקבילית $@AB=~u$ ו־$@AD=~v$. התאימו לכל תנאי את המסקנה החזקה ביותר.`,
      pairs: [
        { left: r`$~u\cdot~v=0$`, right: 'מלבן', hint: 'שתי צלעות סמוכות מאונכות.' },
        { left: r`$~u+~v$ מאונך ל־$~u-~v$`, right: 'מעוין', hint: r`$(~u+~v)\cdot(~u-~v)=|~u|^2-|~v|^2=0$. מה זה אומר על הצלעות?` },
        { left: r`$~u\cdot~v=0,\quad |~u|=|~v|$`, right: 'ריבוע', hint: 'זווית ישרה וגם צלעות שוות.' },
        { left: r`$|~u|=2|~v|,\quad ~u\cdot~v\neq0$`, right: 'לא מלבן ולא מעוין', hint: 'הצלעות שונות באורכן, והזווית אינה ישרה.' },
      ],
      help: { nudge: r`תרגמו כל תנאי למילים: על זווית, או על אורכי צלעות?`, explain: r`$~u\cdot~v=0$ הוא זווית ישרה. אלכסונים מאונכים נותנים $|~u|=|~v|$, צלעות שוות.` },
      done: r`״הוכיחו שהמקבילית היא מעוין״ הופך לשאלה: האם $(~u+~v)\cdot(~u-~v)=0$?`,
    },
    {
      kind: 'order', title: 'הוכחה בקובייה',
      text: r`בקובייה שמקצועה $a$: $@AB=~u$, $@AD=~v$, $@AA'=~w$. סדרו הוכחה לכך ש־$A'C\perp BD$.`,
      figure: figure(cube.frame("קובייה עם האלכסון A'C ואלכסון הבסיס BD"), cube.edges(BOX_FRONT), cube.edges(BOX_BACK, { dash: true }), cube.names("A B C D A' B' C' D'"), cube.seg("A'", 'C', { color: 'b' }), cube.seg('B', 'D', { color: 'a' })),
      lines: [
        { text: r`$@A'C=~u+~v-~w$, $\ @BD=~v-~u$`, why: 'מתחילים בהבעת שני הווקטורים.' },
        { text: r`כופלים: $(~u+~v-~w)\cdot(~v-~u)$`, why: 'אחרי שיש שני ביטויים, כופלים אותם.' },
        { text: r`כל שני מקצועות מאונכים, ולכן נשאר $|~v|^2-|~u|^2$`, why: 'קודם מנמקים מה נמחק, ורק אז מציבים אורכים.' },
        { text: r`$=a^2-a^2=0$, ולכן $A'C\perp BD$`, why: 'המסקנה באה אחרי שהמכפלה יצאה אפס.' },
      ],
      help: { nudge: 'הבעה, מכפלה, מחיקה עם נימוק, מסקנה.', explain: r`מביעים, כופלים, מוחקים את המכפלות המעורבות, ומקבלים $a^2-a^2=0$.` },
      done: r`בתיבה שאינה קובייה היינו מקבלים $|~v|^2-|~u|^2$. זה אפס רק כשהבסיס ריבוע.`,
    },
    {
      kind: 'find', title: 'איפה נפלה הטעות?',
      text: r`בפירמידה $SABC$: $SB=3$, $SC=4$, $\angle ASB=\angle ASC=60^\circ$, $SA=2$. בדקו אם $SA\perp BC$:`,
      lines: [
        { text: r`$@BC=~w-~v$`, say: r`תקין: סוף פחות התחלה, מנקודת המוצא $S$.` },
        { text: r`$~u\cdot@BC=~u\cdot~w-~u\cdot~v$`, say: 'פתיחת סוגריים תקינה.' },
        { text: r`מקצועות של גוף מאונכים, ולכן $~u\cdot~w=~u\cdot~v=0$`, wrong: true, say: r`זה נכון בתיבה. כאן הזוויות בין המקצועות הן $60^\circ$, ולכן המכפלות אינן $0$.` },
        { text: r`$~u\cdot@BC=0$, ולכן $SA\perp BC$`, say: 'זו מסקנה נכונה ממכפלה אפס. השאלה היא אם היא באמת אפס.' },
      ],
      help: { nudge: r`איזו שורה משתמשת בזווית ישרה? היא נתונה?`, explain: r`$~u\cdot~v=2\cdot3\cdot\frac12=3$, $~u\cdot~w=2\cdot4\cdot\frac12=4$. ההפרש $1$, ולכן לא מאונכים.` },
      done: r`$~u\cdot@BC=4-3=1\neq0$: לא מאונכים. אם היה $SB=SC$, הם היו מאונכים, אבל בזכות השוויון ולא בזכות זוויות ישרות.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: r`״מצאו לאיזה $k$ הקטעים מאונכים״. מה כותבים, ומתי מותר למחוק את $~u\cdot~v$?`,
      points: ['מביעים את שני הווקטורים', r`משווים את המכפלה הסקלרית ל־$0$`, r`מוחקים מכפלה מעורבת רק אם נתון שהם מאונכים`],
      model: r`מביעים את שני הווקטורים באמצעות הבסיס, פותחים סוגריים במכפלה, ומשווים ל־$0$. מתקבלת משוואה ב־$k$. את $~u\cdot~v$ מוחקים רק כשנתון מלבן, תיבה או זווית ישרה. אחרת מציבים את הערך שלו.`,
    },
  ],
  takeaways: [r`$~a\perp~b$ בדיוק כאשר $~a\cdot~b=0$, גם אם הקטעים לא נפגשים.`, r`אסור למחוק $~u\cdot~v$ בלי נתון.`],
});
