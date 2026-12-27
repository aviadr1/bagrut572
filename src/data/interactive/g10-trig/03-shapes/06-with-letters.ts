import { guided } from '../../types';
import { cos, pic, sin } from '../../../topics/g10-trig/draw';
const r = String.raw;
const rt = pic({ alt: 'משולש ישר זווית ABC, הזווית הישרה ב־C, היתר AB שווה a, זווית A אלפא', pts: { A: [0, 0], C: [8, 0], B: [8, 5.2] }, of: ['ACB'], right: ['ACB'], s: { AB: 'a' }, a: { CAB: 'α' } });
const iso = pic({ alt: 'משולש שווה שוקיים ABC, השוק k, זווית הראש 2 אלפא, והגובה AD', pts: { B: [-6 * sin(33), 0], C: [6 * sin(33), 0], A: [0, 6 * cos(33)], D: [0, 0] }, of: ['BCA'], dash: ['AD'], right: ['ADC'], s: { AC: 'k' }, a: { BAD: 'α' } });

export default guided({
  goal: 'לבטא אורכים ושטחים באמצעות אות וזווית, ולבדוק את הביטוי',
  minutes: 7,
  steps: [
    {
      kind: 'match', title: 'לכל צלע ביטוי',
      text: r`$AB=a$ הוא היתר, ו־$\sphericalangle A=\alpha$. התאימו לכל גודל את הביטוי שלו.`, figure: rt,
      pairs: [
        { left: r`$BC$`, right: r`$a\sin\alpha$`, hint: r`$BC$ מול $\alpha$, ו־$a$ היתר.` },
        { left: r`$AC$`, right: r`$a\cos\alpha$`, hint: r`$AC$ ליד $\alpha$, ו־$a$ היתר.` },
        { left: 'השטח', right: r`$\frac12a^2\sin\alpha\cos\alpha$`, hint: 'חצי מכפלת הניצבים. כמה פעמים מופיע האורך?' },
        { left: 'ההיקף', right: r`$a(1+\sin\alpha+\cos\alpha)$`, hint: 'סכום שלוש הצלעות, אחרי הוצאת גורם משותף.' },
      ],
      help: { nudge: r`עבדו כאילו $a$ הוא מספר, למשל $10$. מה הייתם כותבים?`, explain: r`$BC=a\sin\alpha$, $AC=a\cos\alpha$. השטח הוא חצי המכפלה, וההיקף הוא הסכום.` },
      done: 'הדרך זהה לגמרי לחישוב במספרים. רק לא לוחצים על המחשבון בסוף.',
    },
    {
      kind: 'find', title: 'שורה אחת לא נכונה',
      text: r`במשולש שווה שוקיים השוק $k$ וזווית הראש $2\alpha$. $AD$ הוא הגובה לבסיס. מצאו את השורה הראשונה השגויה.`, figure: iso,
      lines: [
        { text: r`$\sphericalangle DAC=\alpha$`, say: r`תקין. הגובה חוצה את $2\alpha$.` },
        { text: r`$DC=k\sin\alpha$, $\ AD=k\cos\alpha$`, say: r`תקין. $DC$ מול $\alpha$ ו־$AD$ לידה.` },
        { text: r`$BC=k\sin2\alpha$`, wrong: true, say: r`הבסיס הוא $2\cdot DC=2k\sin\alpha$. הכפל הוא של האורך, לא של הזווית.` },
        { text: r`$S=\frac{BC\cdot AD}2$`, say: 'הנוסחה נכונה. הטעות במה שיציבו בה.' },
      ],
      help: { nudge: r`בדקו עם $\alpha=30^\circ$, $k=2$: זה משולש שווה צלעות, אז הבסיס צריך להיות $2$.`, explain: r`$BC=2k\sin\alpha$. ב־$\alpha=30^\circ$, $k=2$: $2\cdot2\cdot\frac12=2$, כמו שצריך.` },
      done: r`$2\sin\alpha$ ו־$\sin2\alpha$ הם ביטויים שונים. ב־$30^\circ$ הראשון הוא $1$ והשני בערך $0.87$.`,
    },
    {
      kind: 'blanks', title: 'השטח באותיות',
      text: 'המשיכו מאותו משולש, אחרי התיקון.', figure: iso,
      lines: [r`$BC=[[1]]$`, r`$S=\frac{BC\cdot AD}2=[[2]]$`, r`לפי נוסחת השטח עם סינוס: $S=[[3]]$`],
      blanks: [
        { answer: r`2k\sin\alpha`, others: [{ tex: r`k\sin\alpha`, say: r`זה רק $DC$.` }, { tex: r`2k\cos\alpha`, say: r`$k\cos\alpha$ הוא הגובה, לא חצי הבסיס.` }] },
        { answer: r`k^2\sin\alpha\cos\alpha`, others: [{ tex: r`2k^2\sin\alpha\cos\alpha`, say: 'שכחתם לחלק בשתיים.' }, { tex: r`k\sin\alpha\cos\alpha`, say: r`כפלתם שני אורכים, ולכן צריך להופיע $k^2$.` }] },
        { answer: r`\frac12k^2\sin2\alpha`, others: [{ tex: r`\frac12k^2\sin\alpha`, say: r`הזווית בין שתי השוקיים היא $2\alpha$, זווית הראש השלמה.` }, { tex: r`k^2\sin2\alpha`, say: 'חסר החצי.' }] },
      ],
      help: { nudge: r`כאן באמת מופיעה הזווית השלמה: השוקיים נפגשות ב־$2\alpha$.`, explain: r`$S=\frac{2k\sin\alpha\cdot k\cos\alpha}2=k^2\sin\alpha\cos\alpha$, וגם $S=\frac12k\cdot k\cdot\sin2\alpha$.` },
      done: r`שתי דרכים לאותו שטח. ב־$\alpha=30^\circ$, $k=2$ שתיהן נותנות $\sqrt3$.`,
    },
    {
      kind: 'choice', title: 'מבחן היחידות',
      text: r`בלי לפתור: $a$ ו־$b$ אורכים. איזה ביטוי **יכול** להיות שטח?`,
      options: [
        { text: r`$\frac{ab\sin\alpha}{2\cos\alpha}$`, ok: true, say: 'מכפלה של שני אורכים. הסינוס והקוסינוס הם מספרים בלי יחידות.' },
        { text: r`$(a+b)\sin\alpha$`, say: 'סכום אורכים הוא אורך. כפל בסינוס לא מוסיף יחידות.' },
        { text: r`$a^2b\cos\alpha$`, say: 'שלושה אורכים כפולים זה בזה נותנים נפח.' },
        { text: r`$\frac{a^2}{b}\tan\alpha$`, say: 'שני אורכים למעלה ואחד למטה: נשאר אורך אחד.' },
      ],
      help: { nudge: 'ספרו כמה אורכים כפולים זה בזה, והחסירו את אלה שבמכנה.', explain: r`בשטח נשארים בדיוק שני אורכים. רק ב־$\frac{ab\sin\alpha}{2\cos\alpha}$ זה כך.` },
      done: 'הבדיקה לא מוכיחה שהביטוי נכון, אבל היא תופסת טעויות תוך שניות.',
    },
    {
      kind: 'choice', title: 'האות מצטמצמת',
      text: r`במשולש הראשון ($AB=a$, $\sphericalangle A=\alpha$), מהו $\dfrac{BC}{AC}$?`, figure: rt,
      options: [
        { text: r`$\tan\alpha$`, ok: true, say: r`$\frac{a\sin\alpha}{a\cos\alpha}=\tan\alpha$.` },
        { text: r`$a\tan\alpha$`, say: r`$a$ מופיעה במונה וגם במכנה, ולכן מצטמצמת.` },
        { text: r`$\frac1{\tan\alpha}$`, say: r`זה היחס ההפוך, $\frac{AC}{BC}$.` },
      ],
      help: { nudge: r`הציבו את שני הביטויים בשבר וצמצמו.`, explain: r`$\frac{a\sin\alpha}{a\cos\alpha}=\frac{\sin\alpha}{\cos\alpha}=\tan\alpha$.` },
      done: 'יחס בין שני אורכים לא תלוי בגודל. לכן מותר לשאול על יחס גם כשאף אורך לא ידוע.',
    },
    {
      kind: 'input', title: 'להציב מספר בסוף',
      text: r`הבסיס של משולש שווה שוקיים הוא $2k\sin\alpha$, כש־$2\alpha$ זווית הראש. מהו הבסיס כש־$k=9$ וזווית **הראש** $60^\circ$?`,
      before: 'BC=', answer: { kind: 'number', value: 9, display: '9' },
      wrong: [
        { value: 9 * Math.sqrt(3), say: r`הצבתם $\alpha=60^\circ$. זווית הראש היא $2\alpha$, ולכן $\alpha=30^\circ$.` },
        { value: 4.5, say: r`זה $k\sin\alpha$, חצי מהבסיס.` },
      ],
      help: {
        nudge: r`קודם מצאו את $\alpha$ עצמה.`,
        sub: { ask: r`$2\alpha=60^\circ$. מהי $\alpha$?`, options: [{ text: r`$30^\circ$`, ok: true, say: r`ו־$\sin30^\circ=\frac12$.` }, { text: r`$60^\circ$`, say: r`$60^\circ$ היא $2\alpha$.` }] },
        explain: r`$2\cdot9\cdot\sin30^\circ=9$.`,
      },
      done: r`זווית ראש $60^\circ$ נותנת משולש שווה צלעות, והבסיס שווה לשוק. הביטוי עבר את הבדיקה.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: 'קיבלתם ביטוי עם אותיות. אילו שתי בדיקות תעשו לפני שממשיכים?',
      points: ['סופרים אורכים: אחד לאורך, שניים לשטח', 'מציבים זווית שמכירים את התשובה שלה', r`נזהרים לא להחליף בין $2\sin\alpha$ ל־$\sin2\alpha$`],
      model: r`קודם סופרים אורכים: בצלע או בהיקף צריך להישאר אורך אחד, ובשטח שניים. אחר כך מציבים מקרה מוכר, למשל $30^\circ$ או $60^\circ$ שנותנים משולש שווה צלעות, ובודקים שיוצא מה שצריך. שם גם רואים שהחלפה בין $2\sin\alpha$ ל־$\sin2\alpha$ נותנת תוצאה שגויה.`,
    },
  ],
  takeaways: ['פותרים כמו במספרים, ומשאירים את האותיות.', r`$2\sin\alpha\neq\sin2\alpha$.`, 'ביחס בין אורכים האות מצטמצמת.'],
});
