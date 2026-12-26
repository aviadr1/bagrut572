import { guided, polar } from '../../types';
import { angle, dot, gauss, miss, near, no, ok, plane, sub, tile, wrong } from '../kit';
const r = String.raw;

export default guided({
  goal: 'לחשב שטח, מרחק וסכום ישירות מתוך מודולים וזוויות',
  minutes: 8,
  steps: [
    {
      kind: 'predict', title: 'צריך מחשבון?', text: r`$z_1=3\,\text{cis}\,17^\circ$, $z_2=5\,\text{cis}\,107^\circ$. האם אפשר לחשב את שטח המשולש $O,z_1,z_2$ בלי מחשבון?`,
      figure: gauss(5.4, 'משולש שקודקודיו הראשית ושתי נקודות בזוויות 17 ו־107 מעלות', [{ m: 'poly', pts: [[0, 0], polar(3, 17), polar(5, 107)], close: true, fill: true, color: 'a' }, dot(polar(3, 17), 'b', 'z_1'), dot(polar(5, 107), 'b', 'z_2')], 0.95),
      options: [{ text: r`לא, $17^\circ$ אינה זווית מיוחדת`, say: r`נכון שהיא לא מיוחדת. אבל האם היא בכלל זווית **במשולש**?` }, { text: 'כן', say: r`מה שחשוב הוא הזווית בין שני החצים.` }, { text: 'רק אם עוברים להצגה אלגברית', say: r`זה דווקא יצריך מחשבון. יש דרך קצרה.` }],
      reveal: r`הזווית בראשית היא $107^\circ-17^\circ=90^\circ$. השטח: $\frac12\cdot3\cdot5=7.5$. הזוויות עצמן לא יפות, וההפרש יפה.`,
    },
    {
      kind: 'input', title: 'מרחק', text: r`$z_1=3\,\text{cis}\,25^\circ$, $z_2=8\,\text{cis}\,85^\circ$. מהו $|z_1-z_2|$?`,
      before: '|z_1-z_2|=', answer: { kind: 'number', value: 7, display: '7' },
      wrong: [miss(49, r`זה המרחק בריבוע.`), miss(5, r`$8-3$ נכון רק אם הן על אותה קרן.`), miss(Math.sqrt(73), r`זה פיתגורס, והוא מתאים ל־$90^\circ$. כאן הזווית $60^\circ$.`), miss(Math.sqrt(97), r`במשפט הקוסינוסים יש מינוס לפני $2ab\cos\gamma$.`)],
      help: { nudge: r`במשולש $O,z_1,z_2$ ידועות שתי צלעות והזווית ביניהן.`, sub: sub(r`מהי הזווית בראשית?`, ok(r`$60^\circ$`, r`$85^\circ-25^\circ$. עכשיו משפט הקוסינוסים.`), no(r`$110^\circ$`, r`חיברתם. הזווית בין שני כיוונים היא ההפרש.`)), explain: r`$9+64-2\cdot3\cdot8\cdot\frac12=49$, והמרחק $7$.` },
      done: r`שני מודולים והפרש זוויות מספיקים. אותו משולש, בכל סיבוב שלו, נותן אותו מרחק.`,
    },
    {
      kind: 'manipulate', title: 'סכום כאלכסון', text: r`$1$ ו־$\text{cis}\,\alpha$ הם שתי צלעות של מעוין, והסכום שלהם הוא האלכסון. מצאו $\alpha$ שעבורה גם **האלכסון** באורך $1$.`,
      widget: {
        ...plane(2.3, 'מעוין שקודקודיו הראשית, 1, הסכום ו־cis אלפא'),
        params: [angle('t', r`$\alpha$`, 10, 170, 10, 40)],
        drag: [{ name: 'z', r: 1, deg: 't' }],
        draw: ({ t }) => { const p = polar(1, t); return [{ m: 'ring', at: [0, 0], r: 1, dash: true }, { m: 'poly', pts: [[0, 0], [1, 0], [1 + p[0], p[1]], p], close: true, fill: true, color: 'a' }, { m: 'arrow', a: [0, 0], b: [1 + p[0], p[1]], color: 'c' }, dot([1, 0], 'a')]; },
        read: ({ t }) => [r`$|1+\text{cis}\,\alpha|=${Math.round(200 * Math.cos((t * Math.PI) / 360)) / 100}$`, r`$\arg(1+\text{cis}\,\alpha)=${t / 2}^\circ$`],
      },
      goal: ({ t }) => t === 120, solution: { t: 120 },
      near: [near(({ t }) => t === 60, r`כאן האלכסון **השני** באורך $1$. אנחנו מסתכלים על זה שיוצא מהראשית.`), near(({ t }) => t === 90, r`זה ריבוע, והאלכסון שלו $\sqrt2$.`), near(({ t }) => t < 120, r`האלכסון עדיין ארוך. פתחו את הזווית.`), near(() => true, r`עכשיו הוא קצר מדי.`)],
      help: { nudge: r`אם האלכסון שווה לצלעות, הוא מחלק את המעוין לשני משולשים מיוחדים.`, sub: sub(r`משולש שכל צלעותיו $1$. מה הזוויות שלו?`, ok(r`$60^\circ$`, r`והאלכסון חוצה את $\alpha$, אז $\alpha=2\cdot60^\circ$.`), no(r`$120^\circ$`, r`שלוש זוויות כאלה מסתכמות ליותר מ־$180^\circ$.`)), explain: r`שני משולשים שווי צלעות צמודים: $\alpha=120^\circ$.` },
      done: r`שימו לב לשורה השנייה: הסכום תמיד בכיוון $\frac\alpha2$, כי אלכסון של מעוין חוצה זווית.`,
    },
    {
      kind: 'blanks', title: 'הנוסחה של הסכום', text: r`$1+\text{cis}\,100^\circ$ בהצגה קוטבית. הכיוון ידוע מהמעוין, והאורך מזהות של חצי זווית.`,
      lines: [r`$\arg=[[1]]$`, r`$1+\cos\alpha=[[2]]$`, r`$|1+\text{cis}\,100^\circ|=[[3]]$`],
      blanks: [
        tile(r`50^\circ`, [r`100^\circ`, r`זה הכיוון של $\text{cis}\,100^\circ$ לבדו. הסכום נמצא בינו לבין $1$.`], [r`101^\circ`, r`$1$ הוא מספר, לא מעלה. הזווית שלו $0^\circ$.`]),
        tile(r`2\cos^2\frac\alpha2`, [r`2\sin^2\frac\alpha2`, r`זה $1-\cos\alpha$. בדקו עם $\alpha=0^\circ$: צריך לצאת $2$.`], [r`\cos^2\frac\alpha2`, r`בדקו עם $\alpha=0^\circ$: אגף שמאל $2$.`]),
        tile(r`2\cos50^\circ`, [r`2\cos100^\circ`, r`זה מספר שלילי. מודול חיובי, והזווית היא חצי.`], ['2', r`זה היה קורה רק אם שני החצים היו באותו כיוון.`]),
      ],
      help: { nudge: r`חצי האלכסון הוא ניצב במשולש ישר זווית שהיתר שלו $1$ והזווית $\frac\alpha2$.`, explain: r`$1+\text{cis}\,\alpha=2\cos\frac\alpha2\,\text{cis}\,\frac\alpha2$, ולכן $2\cos50^\circ\,\text{cis}\,50^\circ$.` },
      done: r`$1+\text{cis}\,\alpha=2\cos\frac\alpha2\;\text{cis}\,\frac\alpha2$, כל עוד $\cos\frac\alpha2>0$.`,
    },
    {
      kind: 'choice', title: 'שני מספרי יחידה', text: r`למה שווה $\text{cis}\,10^\circ+\text{cis}\,70^\circ$?`,
      options: [ok(r`$\sqrt3\,\text{cis}\,40^\circ$`, r`כיוון באמצע, ואורך $2\cos30^\circ$.`), no(r`$\text{cis}\,80^\circ$`, r`זו המכפלה. בסכום הזוויות לא מתחברות.`), no(r`$2\,\text{cis}\,40^\circ$`, r`הכיוון נכון. האורך היה $2$ רק אם שני החצים היו מתלכדים.`), no(r`$2\cos40^\circ\,\text{cis}\,40^\circ$`, r`באורך מופיעה חצי מהזווית **ביניהם**, ולא הזווית של הסכום.`)],
      help: { nudge: r`הוציאו גורם משותף: $\text{cis}\,10^\circ(1+\text{cis}\,60^\circ)$.`, explain: r`$$\begin{aligned}1+\text{cis}\,60^\circ&=2\cos30^\circ\,\text{cis}\,30^\circ\\&=\sqrt3\,\text{cis}\,30^\circ\end{aligned}$$ כפול $\text{cis}\,10^\circ$: $\ \sqrt3\,\text{cis}\,40^\circ$.` },
      done: r`הוצאת גורם היא סיבוב של כל הציור, כך שאחד החצים יהיה על הציר.`,
    },
    {
      kind: 'find', title: 'מתי הנוסחה מטעה', text: r`תלמיד הביא את $z=1+\text{cis}\,240^\circ$ להצגה קוטבית:`,
      lines: [no(r`$z=2\cos120^\circ\,\text{cis}\,120^\circ$`, r`הזהות נכונה לכל $\alpha$.`), no(r`$2\cos120^\circ=-1$`, r`$\cos120^\circ=-\frac12$. תקין.`), wrong(r`לכן $|z|=1$ ו־$\arg z=120^\circ$`, r`המודול אכן $1$, אבל המינוס לא נעלם. הוא חצי סיבוב.`), no(r`$z$ ברביע השני`, r`$120^\circ$ אכן ברביע השני.`)],
      help: { nudge: r`$1+\cos240^\circ$ חיובי. האם רביע שני אפשרי?`, explain: r`$-\text{cis}\,120^\circ=\text{cis}\,300^\circ$. לכן $\arg z=300^\circ$, רביע רביעי.` },
      done: r`$z=\frac12-\frac{\sqrt3}2i=\text{cis}\,300^\circ$. לפני שקוראים ל־$2\cos\frac\alpha2$ מודול, בודקים שהוא חיובי.`,
    },
    {
      kind: 'input', title: 'שטח', text: r`$z_1=4\,\text{cis}\,35^\circ$, $z_2=7\,\text{cis}\,155^\circ$. מהו שטח המשולש $O,z_1,z_2$?`,
      before: 'S=', answer: { kind: 'number', value: 7 * Math.sqrt(3), display: '7sqrt(3)' },
      wrong: [miss(14 * Math.sqrt(3), r`זה שטח המקבילית. חסר חצי.`), miss(14, r`$\frac12\cdot4\cdot7$ מתאים לזווית ישרה. כאן חסר הסינוס.`), miss(7, r`$\sin120^\circ=\frac{\sqrt3}2$, ולא $\frac12$.`), miss(-7, r`השתמשתם בקוסינוס. בשטח מופיע סינוס.`)],
      help: { nudge: r`חצי מכפלת הצלעות בסינוס הזווית שביניהן.`, sub: sub(r`כמה הוא $\sin120^\circ$?`, ok(r`$\frac{\sqrt3}2$`, r`כמו $\sin60^\circ$.`), no(r`$-\frac12$`, r`זה הקוסינוס.`)), explain: r`$\frac12\cdot4\cdot7\cdot\frac{\sqrt3}2=7\sqrt3$.` },
      done: r`הנתונים נראו מסובכים, וכל מה שנדרש היה $155^\circ-35^\circ$.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`נתונים שני מספרים בהצגה קוטבית. איך מוצאים מהם שטח, מרחק וסכום, בלי לעבור ל־$a+bi$?`,
      points: ['הזווית בראשית היא הפרש הארגומנטים', 'שטח: חצי מכפלה כפול סינוס. מרחק: משפט הקוסינוסים', 'סכום של מודולים שווים: אלכסון של מעוין, באמצע הזווית'],
      model: r`המודולים הם שתי צלעות, והפרש הארגומנטים הוא הזווית ביניהן. שטח מוצאים עם סינוס ומרחק עם משפט הקוסינוסים. אם המודולים שווים, הסכום הוא אלכסון של מעוין: הכיוון שלו באמצע, והאורך הוא פעמיים הצלע כפול קוסינוס של חצי הזווית. בודקים שהוא חיובי.`,
    },
  ],
  takeaways: [r`$S=\frac12r_1r_2\,|\sin(\theta_2-\theta_1)|$`, r`$1+\text{cis}\,\alpha=2\cos\frac\alpha2\,\text{cis}\,\frac\alpha2$, ובודקים סימן.`],
});
