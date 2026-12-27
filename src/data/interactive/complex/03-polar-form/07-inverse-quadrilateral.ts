import { guided, polar } from '../../types';
import { angle, cis, dot, line, miss, near, no, ok, param, plane, sub, tile, vec, why, wrong } from '../kit';
const r = String.raw;

export default guided({
  goal: 'למקם את ההופכי של z ולזהות את המרובע z, 1/z, −z, −1/z',
  minutes: 7,
  steps: [
    {
      kind: 'manipulate', title: 'איפה ההופכי?', text: r`$z=2\,\text{cis}\,40^\circ$. גררו את $p$ אל $\dfrac1z$. המכפלה $z\cdot p$ צריכה להיות $1$.`,
      widget: {
        ...plane(2.7, 'מעגל היחידה, z קבוע מחוץ לו ונקודה p שאפשר לגרור'),
        params: [param('m', r`$|p|$`, 0.5, 2.5, 0.5, 1.5), angle('t', r`$\arg p$`, 0, 350, 10, 100)],
        drag: [{ name: 'p', label: 'p', r: 'm', deg: 't' }],
        draw: ({ m, t }) => [{ m: 'ring', at: [0, 0], r: 1, dash: true }, ...vec(polar(2, 40), 'a', 'z'), { m: 'arrow', a: [0, 0], b: polar(m, t), color: 'b' }],
        read: ({ m, t }) => [`$p=${cis(m, t)}$`],
      },
      goal: ({ m, t }) => m === 0.5 && t === 320, solution: { m: 0.5, t: 320 },
      near: [
        near(({ m, t }) => m === 0.5 && t === 40, r`המרחק נכון, אבל על הקרן של $z$ נמצא $\dfrac1{\overline z}$. כאן $z\cdot p=\text{cis}\,80^\circ$.`),
        near(({ m, t }) => m === 2 && t === 320, r`זה הצמוד $\overline z$. הכיוון נכון, והמכפלה היא $4$.`), near(({ t }) => t === 320, r`הכיוון נכון. עכשיו $2\cdot|p|=1$.`), near(({ t }) => t === 220, r`זה הכיוון של $-z$.`), near(({ m }) => m === 0.5, r`המרחק נכון. איזו זווית מתבטלת עם $40^\circ$?`),
      ],
      help: { nudge: r`מודולים נכפלים ל־$1$, וזוויות מסתכמות ל־$0^\circ$.`, sub: sub(r`$40^\circ+\arg p=0^\circ$ (אפשר גם להוסיף סיבוב שלם). מהו $\arg p$?`, ok(r`$-40^\circ$, כלומר $320^\circ$`, r`והמרחק הוא $\frac12$.`), no(r`$40^\circ$`, r`אז הסכום $80^\circ$.`)), explain: r`$\dfrac1z=\frac12\,\text{cis}(-40^\circ)=\frac12\,\text{cis}\,320^\circ$.` },
      done: r`$\dfrac1z$ על הקרן של **הצמוד**, במרחק $\dfrac1r$. נקודה מחוץ למעגל היחידה עוברת פנימה.`,
    },
    {
      kind: 'blanks', title: 'אותו דבר ב־a+bi', text: r`$z=1+3i$.`,
      lines: [r`$\dfrac1z=\dfrac{\overline z}{|z|^2}$, $\quad\overline z=[[1]]$`, r`$|z|^2=[[2]]$`, r`$\dfrac1{\overline z}=\dfrac1{10}\cdot([[3]])$`],
      blanks: [
        tile('1-3i', ['-1-3i', r`זה $-z$. הצמוד הופך רק את המדומה.`]), tile('10', ['-8', r`$1^2+3^2$, עם פלוס.`], ['4', r`הריבועים: $1+9$.`]),
        tile('1+3i', ['1-3i', r`זה $\frac1z$. ההופכי של הצמוד מחזיר את הסימן.`], ['-1+3i', r`החלק הממשי לא מתהפך באף אחד מהצעדים.`]),
      ],
      help: { nudge: r`$\dfrac1{\overline z}=\dfrac{z}{|z|^2}$, כי הצמוד של $\overline z$ הוא $z$.`, explain: r`$\dfrac1z=\dfrac{1-3i}{10}$ ו־$\dfrac1{\overline z}=\dfrac{1+3i}{10}$.` },
      done: r`$\dfrac1{\overline z}$ הוא $z$ כפול מספר ממשי חיובי, ולכן הוא על אותה קרן כמו $z$.`,
    },
    {
      kind: 'manipulate', title: 'מרובע מ־z אחד', text: r`הקודקודים: $z,\ \dfrac1z,\ -z,\ -\dfrac1z$. גררו את $z$ כך שהמרובע יהיה **מעוין**, כלומר אלכסונים מאונכים.`,
      widget: {
        ...plane(2.7, 'מרובע שקודקודיו z, אחד חלקי z, מינוס z ומינוס אחד חלקי z'),
        params: [param('m', r`$|z|$`, 0.5, 2.5, 0.25, 2), angle('t', r`$\arg z$`, 5, 85, 5, 20)],
        drag: [{ name: 'z', label: 'z', r: 'm', deg: 't' }],
        draw: ({ m, t }) => { const a = polar(m, t), b = polar(1 / m, -t); return [{ m: 'poly', pts: [a, b, [-a[0], -a[1]], [-b[0], -b[1]]], close: true, fill: true, color: 'a' }, line([-a[0], -a[1]], a), line([-b[0], -b[1]], b), dot(b, 'c', '1/z')]; },
        read: ({ m, t }) => [r`זווית בין האלכסונים: $${2 * t}^\circ$`, r`אורכי האלכסונים: $${2 * m}$ ו־$${Math.round(200 / m) / 100}$`],
      },
      goal: ({ t }) => t === 45, solution: { m: 2, t: 45 },
      near: [near(({ m }) => m === 1, r`כאן האלכסונים **שווים**, וזה מלבן. למעוין צריך שיהיו מאונכים.`), near(({ t }) => t < 45, r`הזווית בין האלכסונים חדה מדי. סובבו את $z$ למעלה.`), near(() => true, r`עברתם את הזווית הישרה.`)],
      help: { nudge: r`הזווית בין האלכסונים היא $2\theta$.`, sub: sub(r`$2\theta=90^\circ$. מהי $\theta$?`, ok(r`$45^\circ$`, r`כלומר $z$ על הישר $y=x$.`), no(r`$90^\circ$`, r`אז האלכסונים על אותו ישר.`)), explain: r`$\arg z=45^\circ$: האלכסונים בזוויות $45^\circ$ ו־$-45^\circ$, ולכן מאונכים. המודול לא משנה.` },
      done: r`האלכסונים תמיד נחצים בראשית, ולכן זו תמיד **מקבילית**. $\theta$ קובעת את הזווית ביניהם ו־$r$ את האורכים.`,
    },
    {
      kind: 'choice', title: 'שינוי של r', text: r`$|z|=1$ ו־$\arg z=25^\circ$. איזה מרובע מתקבל?`,
      options: [ok('מלבן שאינו ריבוע', r`אלכסונים שווים, $2$ ו־$2$, ולא מאונכים.`), no('מעוין שאינו ריבוע', r`למעוין צריך $2\theta=90^\circ$. כאן הזווית $50^\circ$.`), no('ריבוע', r`האורכים שווים, אבל האלכסונים לא מאונכים.`), no('מקבילית שאינה מלבן', r`$2r=\frac2r$ כש־$r=1$. מה זה אומר על האלכסונים?`)],
      help: { nudge: r`אורכי האלכסונים: $2r$ ו־$\frac2r$.`, explain: r`$r=1$: האלכסונים שווים, ולכן מלבן. $2\theta=50^\circ$, ולכן לא ריבוע.` },
      done: r`$r=1$ מלבן, $\theta=45^\circ$ מעוין, ושניהם יחד ריבוע.`,
    },
    {
      kind: 'order', title: 'שטח בלי r', text: r`סדרו את החישוב של שטח המרובע עבור $z=r\,\text{cis}\,\theta$, $\ 0^\circ<\theta<90^\circ$. התחילו **מאורכי האלכסונים**, ואחריהם הזווית.`,
      lines: [
        why(r`האלכסונים: $2r$ ו־$\dfrac2r$`, 'שטח דרך אלכסונים מתחיל באורכים שלהם.'), why(r`הזווית ביניהם: $\theta-(-\theta)=2\theta$`, 'הגודל השני שהנוסחה צריכה.'),
        why(r`$\begin{aligned}&S=\tfrac12\cdot2r\\&\cdot\tfrac2r\cdot\sin2\theta\end{aligned}$`, 'חצי מכפלת האלכסונים בסינוס הזווית.'), why(r`$S=2\sin2\theta$, ו־$r$ הצטמצם`, 'הצמצום אפשרי רק אחרי ההצבה.'),
      ],
      help: { nudge: r`מה צריך לדעת לפני שמציבים בנוסחת השטח?`, explain: r`אורכים, זווית, הצבה, צמצום.` },
      done: r`כש־$r$ גדל, אלכסון אחד מתארך והשני מתקצר באותו יחס. לכן השטח קבוע.`,
    },
    {
      kind: 'input', title: 'מציבים', text: r`$z=7\,\text{cis}\,30^\circ$. מהו שטח המרובע $z,\ \dfrac1z,\ -z,\ -\dfrac1z$?`,
      before: 'S=', answer: { kind: 'number', value: Math.sqrt(3), display: 'sqrt(3)' },
      wrong: [miss(1, r`$2\sin30^\circ=1$. הזווית בין האלכסונים כפולה.`), miss(Math.sqrt(3) / 2, r`$\sin60^\circ$ נכון. נשאר לכפול ב־$2$.`), miss(49 * Math.sqrt(3), r`המודול לא נכנס לשטח: $r\cdot\frac1r=1$.`), miss(2, r`זה השטח כשהאלכסונים מאונכים.`)],
      help: { nudge: r`$S=2\sin2\theta$.`, sub: sub(r`מהי הזווית בין האלכסונים?`, ok(r`$60^\circ$`, r`מ־$30^\circ$ עד $-30^\circ$.`), no(r`$30^\circ$`, r`זו הזווית רק עד הציר.`)), explain: r`$S=2\sin60^\circ=\sqrt3$.` },
      done: r`ה־$7$ לא השפיע על התשובה. גם $z=100\,\text{cis}\,30^\circ$ נותן $\sqrt3$.`,
    },
    {
      kind: 'find', title: 'איפה הטעות במרובע?', text: r`$z=3\,\text{cis}\,20^\circ$. תלמיד חיפש את שטח המרובע:`,
      lines: [no(r`$\left|\dfrac1z\right|=\dfrac13$`, 'הופכי של המודול. תקין.'), wrong(r`$\arg\dfrac1z=20^\circ$`, r`כדי שהמכפלה תהיה $1$ הזוויות צריכות להתבטל: $-20^\circ$.`), no('ארבע הנקודות על ישר אחד', r`אם גם $\frac1z$ בכיוון $20^\circ$, זה אכן נכון.`), no('השטח הוא אפס', 'מסקנה נכונה מהשורה הקודמת.')],
      help: { nudge: r`כפלו את $z$ בהופכי שהתלמיד מצא. האם יוצא $1$?`, explain: r`$\frac1z=\frac13\,\text{cis}(-20^\circ)$, והשטח הוא $2\sin40^\circ\approx1.29$.` },
      done: r`מי שנמצא בכיוון $20^\circ$ הוא $\dfrac1{\overline z}$. בשאלות הופכי בדקו אם יש קו מעל $z$.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`תארו איפה נמצא $\dfrac1z$ ביחס ל־$z$, ומתי המרובע $z,\frac1z,-z,-\frac1z$ הוא מלבן, מעוין או ריבוע.`,
      points: [r`מודול $\frac1r$ וזווית $-\theta$`, r`$r=1$: מלבן`, r`$\theta=45^\circ$: מעוין`, 'שניהם יחד: ריבוע'],
      model: r`$\frac1z$ נמצא על הקרן של $\overline z$, במרחק $\frac1r$. ארבע הנקודות הן מקבילית כי האלכסונים נחצים בראשית. אם $r=1$ האלכסונים שווים וזה מלבן. אם $z$ על $y=\pm x$ הם מאונכים וזה מעוין. שני התנאים יחד נותנים ריבוע.`,
    },
  ],
  takeaways: [r`$\dfrac1z=\dfrac1r\,\text{cis}(-\theta)$, $\ \dfrac1{\overline z}=\dfrac1r\,\text{cis}\,\theta$`, r`שטח המרובע: $2|\sin2\theta|$, בלי תלות ב־$r$.`],
});
