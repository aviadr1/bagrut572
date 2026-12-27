import { guided, polar } from '../../types';
import { angle, line, miss, near, no, ok, pair, plane, sub, tile, wrong } from '../kit';
const r = String.raw;

export default guided({
  goal: 'לעבור מהצגה קוטבית ל־a+bi בלי מחשבון, עם הסימנים הנכונים',
  minutes: 6,
  steps: [
    {
      kind: 'manipulate', title: 'החלק הממשי והחלק המדומה', text: r`הנקודה $\text{cis}\,\theta$ על מעגל היחידה. מצאו זווית שבה החלק הממשי הוא $-\frac12$ והחלק המדומה **שלילי**.`,
      widget: {
        ...plane(1.45, 'מעגל היחידה עם נקודה שמסתובבת וקווים ממנה אל הצירים'),
        params: [angle('t', r`$\theta$`, 0, 345, 15, 30)],
        drag: [{ name: 'z', label: 'z', r: 1, deg: 't' }],
        draw: ({ t }) => { const p = polar(1, t); return [{ m: 'ring', at: [0, 0], r: 1, dash: true }, { m: 'arrow', a: [0, 0], b: p, color: 'b' }, line([p[0], 0], p, 'c'), { m: 'seg', a: [0, 0], b: [p[0], 0], color: 'a', width: 4 }]; },
        read: ({ t }) => { const p = polar(1, t).map((v) => Math.round(v * 1000) / 1000 || 0); return [`$\\cos\\theta=${p[0]}$, $\\quad \\sin\\theta=${p[1]}$`]; },
      },
      goal: ({ t }) => t === 240, solution: { t: 240 },
      near: [near(({ t }) => t === 120, r`החלק הממשי נכון. עכשיו רדו אל מתחת לציר.`), near(({ t }) => t === 210, r`כאן $\sin\theta=-\frac12$. התפקידים התחלפו: ממשי הוא $\cos$.`), near(({ t }) => t === 300, r`הגובה מתאים, אבל החלק הממשי חיובי. עברו לצד שמאל.`), near(({ t }) => t > 180 && t < 270, r`הרביע נכון. עכשיו כוונו עד שהחלק הממשי יהיה $-\frac12$.`)],
      help: { nudge: r`ממשי שלילי וגם מדומה שלילי: איזה רביע? ואיזו זווית חדה נותנת $\cos=\frac12$?`, sub: sub(r`לאיזו זווית חדה $\cos\alpha=\frac12$?`, ok(r`$60^\circ$`, r`עכשיו רביע שלישי: $180^\circ+60^\circ$.`), no(r`$30^\circ$`, r`$\sin30^\circ=\frac12$. הקוסינוס שלה $\frac{\sqrt3}2$.`)), explain: r`$\theta=180^\circ+60^\circ=240^\circ$.` },
      done: r`$\text{cis}\,240^\circ=-\frac12-\frac{\sqrt3}2i$. הסימנים יצאו מהמקום במעגל, ולא היה צריך לנחש אותם.`,
    },
    {
      kind: 'blanks', title: 'שלושה חלקים', text: r`$z=8\,\text{cis}\,210^\circ$. רביע שלישי, זווית חדה $30^\circ$.`,
      lines: [r`$\cos210^\circ=[[1]]$`, r`$\sin210^\circ=[[2]]$`, r`$z=[[3]]$`],
      blanks: [
        tile(r`-\frac{\sqrt3}2`, [r`\frac{\sqrt3}2`, r`הגודל נכון. ברביע השלישי הנקודה משמאל.`], [r`-\frac12`, r`$\frac12$ הוא הסינוס של $30^\circ$, לא הקוסינוס.`]),
        tile(r`-\frac12`, [r`\frac12`, r`הנקודה מתחת לציר.`], [r`-\frac{\sqrt3}2`, r`כבר השתמשתם בו לקוסינוס.`]),
        tile(r`-4\sqrt3-4i`, [r`-4-4\sqrt3\,i`, r`החלקים התחלפו. הממשי הוא $8\cos\theta$.`], [r`-8\sqrt3-8i`, r`$8\cdot\frac12=4$.`]),
      ],
      help: { nudge: r`$\cos$ לממשי, $\sin$ למדומה, וסימנים לפי הרביע.`, explain: r`$8\left(-\frac{\sqrt3}2-\frac12i\right)=-4\sqrt3-4i$.` },
      done: r`$210^\circ$ קרובה לציר האופקי, ולכן החלק הממשי צריך להיות הגדול. $4\sqrt3>4$, מתאים.`,
    },
    {
      kind: 'match', title: 'סימנים בלי חישוב', text: r`הזוויות לא מיוחדות, אבל הסימנים ברורים. $z=a+bi=\text{cis}\,\theta$.`,
      pairs: [
        pair(r`$\theta=80^\circ$`, r`$a>0,\ b>0$`, 'רבע ראשון של הסיבוב.'), pair(r`$\theta=100^\circ$`, r`$a<0,\ b>0$`, r`עברנו את $90^\circ$ במעט.`),
        pair(r`$\theta=190^\circ$`, r`$a<0,\ b<0$`, r`עברנו את $180^\circ$ במעט.`), pair(r`$\theta=350^\circ$`, r`$a>0,\ b<0$`, r`עשר מעלות לפני סיבוב שלם.`),
      ],
      help: { nudge: 'סמנו כל זווית על המעגל, בערך.', explain: r`רביע ראשון $+,+$. שני $-,+$. שלישי $-,-$. רביעי $+,-$.` },
      done: r`הצצה כזאת לפני החישוב תופסת כמעט כל טעות סימן.`,
    },
    {
      kind: 'input', title: 'שורש במודול', text: r`כתבו את $6\sqrt2\,\text{cis}\,135^\circ$ בצורה $a+bi$.`,
      before: 'z=', answer: { kind: 'complex', re: -6, im: 6, display: '-6+6i' },
      wrong: [miss([6, 6], r`$135^\circ$ ברביע השני, ושם החלק הממשי שלילי.`), miss([6, -6], r`זה הרביע הרביעי, הכיוון ההפוך.`), miss([-12, 12], r`$6\sqrt2\cdot\frac{\sqrt2}2$: המכנה $2$ נשאר.`), miss([-3, 3], r`$\sqrt2\cdot\sqrt2=2$, והוא מצטמצם עם המכנה.`)],
      help: { nudge: r`זווית חדה $45^\circ$, רביע שני.`, sub: sub(r`כמה הוא $\sqrt2\cdot\frac{\sqrt2}2$?`, ok('$1$', r`לכן כל חלק הוא $6$ בגודלו.`), no(r`$\frac12$`, r`$\sqrt2\cdot\sqrt2=2$, ואז חלקי $2$.`)), explain: r`$6\sqrt2\left(-\frac{\sqrt2}2+\frac{\sqrt2}2i\right)=-6+6i$.` },
      done: r`מודול עם $\sqrt2$ וזווית של $45^\circ$ תמיד נגמרים במספרים שלמים או יפים.`,
    },
    {
      kind: 'choice', title: 'חיבור', text: r`למה שווה $3\,\text{cis}\,0^\circ+4\,\text{cis}\,90^\circ$?`,
      options: [ok('$3+4i$', r`$3$ ימינה ו־$4$ למעלה.`), no(r`$7\,\text{cis}\,90^\circ$`, r`חיברתם מודולים וזוויות. בציור: שלושה ימינה וארבעה למעלה לא מגיעים אל $7i$.`), no(r`$12\,\text{cis}\,90^\circ$`, r`זו המכפלה שלהם.`), no(r`$5\,\text{cis}\,45^\circ$`, r`המודול $5$ נכון. הזווית הייתה $45^\circ$ רק אם שני החצים היו שווים.`)],
      help: { nudge: r`כתבו כל אחד מהם בצורה $a+bi$.`, explain: r`$3\,\text{cis}\,0^\circ=3$ ו־$4\,\text{cis}\,90^\circ=4i$, והסכום $3+4i$.` },
      done: r`לחיבור תמיד עוברים להצגה אלגברית. אין חוק קיצור לסכום של $\text{cis}$.`,
    },
    {
      kind: 'input', title: 'סכום עם זוויות', text: r`חשבו את $4\,\text{cis}\,60^\circ+4\,\text{cis}\,180^\circ$.`,
      before: '', answer: { kind: 'complex', re: -2, im: 2 * Math.sqrt(3), display: '-2+2sqrt(3)i' },
      wrong: [miss([2, 2 * Math.sqrt(3)], r`זה רק המחובר הראשון.`), miss([6, 2 * Math.sqrt(3)], r`$\text{cis}\,180^\circ=-1$, ולכן המחובר השני הוא $-4$.`), miss([-4, -4 * Math.sqrt(3)], r`זה $8\,\text{cis}\,240^\circ$. זוויות ומודולים לא מתחברים בסכום.`)],
      help: { nudge: r`המחובר השני נמצא על הציר הממשי.`, sub: sub(r`מהו $4\,\text{cis}\,180^\circ$?`, ok('$-4$', r`ארבעה צעדים שמאלה.`), no('$4$', r`$180^\circ$ הוא הכיוון השלילי.`)), explain: r`$(2+2\sqrt3\,i)-4=-2+2\sqrt3\,i$.` },
      done: r`התוצאה היא $4\,\text{cis}\,120^\circ$: שני חצים שווים, והסכום בדיוק באמצע הזווית ביניהם.`,
    },
    {
      kind: 'find', title: 'זווית שמוגדרת דרך הקוסינוס', text: r`$|z|=17$, הארגומנט $\theta$ ברביע השלישי ו־$\cos\theta=-\frac8{17}$. כך מצאה תלמידה את $z$:`,
      lines: [no(r`$\sin^2\theta=1-\frac{64}{289}=\frac{225}{289}$`, r`$\sin^2\theta+\cos^2\theta=1$. תקין.`), wrong(r`$\sin\theta=\frac{15}{17}$`, r`לשורש יש שני סימנים, והרביע בוחר. ברביע השלישי הסינוס שלילי.`), no(r`$z=17\left(-\frac8{17}+\frac{15}{17}i\right)$`, r`הצבה נכונה של מה שהתקבל.`), no(r`$z=-8+15i$`, r`הכפל נכון. בדקו באיזה רביע יצאה התוצאה.`)],
      help: { nudge: r`השוו את התוצאה לנתון על הרביע.`, explain: r`$\sin\theta=-\frac{15}{17}$, ולכן $z=-8-15i$.` },
      done: r`בכל פעם שמוציאים שורש כדי למצוא $\sin$ או $\cos$, הנתון על הרביע קובע סימן.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`איך עוברים מ־$r\,\text{cis}\,\theta$ ל־$a+bi$, ולמה בכיוון הזה אין בעיה של רביע?`,
      points: [r`$a=r\cos\theta$, $\ b=r\sin\theta$`, 'זווית חדה נותנת גודל, הרביע נותן סימן', 'לחיבור חייבים הצגה אלגברית'],
      model: r`מוצאים זווית חדה ורביע, רושמים $\cos$ ו־$\sin$ עם הסימנים, וכופלים ב־$r$. הזווית עצמה כבר אומרת באיזה רביע הנקודה, ולכן אין שתי אפשרויות. את המעבר הזה עושים תמיד לפני חיבור או חיסור.`,
    },
  ],
  takeaways: [r`$r\,\text{cis}\,\theta=r\cos\theta+i\,r\sin\theta$`, r`סכום של $\text{cis}$ מחשבים רק בהצגה אלגברית.`],
});
