import type { Answer, Exercise, Part } from '../types';
const r = String.raw;
const num = (value: number, display = String(value), tol?: number): Answer => ({ kind: 'number', value, display, tol });
const cx = (re: number, im: number, display: string): Answer => ({ kind: 'complex', re, im, display });
const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
const open = (display: string): Answer => ({ kind: 'open', display });
const topic = 'complex' as const;
/** Units by lesson number. Exercise 3204 is lesson 3, unit 2, item 04; items from 51 are quiz. */
const UNITS: Record<number, string[]> = {
  1: ['01-powers-of-i', '02-add-multiply', '03-division', '04-equate-parts', '05-square-root', '06-combined'].map((u) => `complex/01-algebraic-form/${u}`),
  2: ['01-points-and-vectors', '02-distance', '03-conjugate-symmetry', '04-areas', '05-rotation-by-i', '06-combined'].map((u) => `complex/02-gauss-plane/${u}`),
};
const unitOf = (n: number) => UNITS[Math.floor(n / 1000)]![Math.floor((n % 1000) / 100) - 1]!;
const part = (prompt: string, answer: Answer, hints: string | string[], ...solution: string[]): Part => ({ prompt, answer, hints: [hints].flat(), solution });
const multi = (n: number, level: Exercise['level'], title: string, stem: string | undefined, ...parts: Part[]): Exercise => {
  const unit = unitOf(n);
  return { id: `complex-${n}`, topic, lesson: unit.split('/').slice(0, 2).join('/'), unit, use: n % 100 > 50 ? 'quiz' : 'practice', level, title, stem, parts };
};
const one = (n: number, level: Exercise['level'], title: string, prompt: string, answer: Answer, hints: string | string[], ...solution: string[]) =>
  multi(n, level, title, undefined, part(prompt, answer, hints, ...solution));
const s2 = Math.SQRT2, s3 = Math.sqrt(3);

const items: Exercise[] = [
  // ---------- 01-algebraic-form ----------
  {
    id: 'complex-01', topic, lesson: 'complex/01-algebraic-form', unit: 'complex/01-algebraic-form/02-add-multiply', level: 1, title: 'פעולות בסיסיות',
    stem: r`נתונים $z=4-3i$ ו־$w=-2+5i$.`,
    parts: [
      { prompt: r`חשבו את $z+2w$.`, answer: cx(0, 7, '7i'), hints: [r`$2w=-4+10i$.`], solution: [r`$z+2w=4-3i-4+10i=7i$.`] },
      { prompt: r`חשבו את $z\cdot w$.`, answer: cx(7, 26, '7+26i'), hints: [r`פתחו סוגריים, ארבע מכפלות.`, r`$-15i^2=+15$.`], solution: [r`$(4-3i)(-2+5i)=-8+20i+6i-15i^2$.`, r`$i^2=-1$, ולכן $-15i^2=15$, והתוצאה $7+26i$.`] },
    ],
  },
  {
    id: 'complex-02', topic, lesson: 'complex/01-algebraic-form', unit: 'complex/01-algebraic-form/01-powers-of-i', level: 1, title: 'חזקות של i',
    parts: [
      { prompt: r`חשבו את $i^{58}$.`, answer: num(-1), hints: [r`מה השארית של $58$ בחלוקה ב־$4$?`], solution: [r`$58=4\cdot14+2$, ולכן $i^{58}=i^2=-1$.`] },
      { prompt: r`חשבו את $i+i^2+i^3+\cdots+i^{10}$.`, answer: cx(-1, 1, '-1+i'), hints: [r`מהו הסכום של ארבע חזקות עוקבות?`, r`$i-1-i+1=0$.`], solution: [r`כל ארבע חזקות עוקבות מסתכמות ל־$0$, ולכן שמונה הראשונות נותנות $0$.`, r`נשארים $i^9+i^{10}=i+i^2=-1+i$.`] },
    ],
  },
  {
    id: 'complex-03', topic, lesson: 'complex/01-algebraic-form', unit: 'complex/01-algebraic-form/03-division', level: 1, title: 'חילוק',
    parts: [{ prompt: r`חשבו את $\dfrac{7-i}{3+i}$.`, answer: cx(2, -1, '2-i'), hints: [r`הכפילו מונה ומכנה בצמוד של המכנה, $3-i$.`], solution: [r`$\dfrac{(7-i)(3-i)}{(3+i)(3-i)}=\dfrac{21-7i-3i+i^2}{10}$.`, r`$=\dfrac{20-10i}{10}=2-i$.`, r`בדיקה: $(2-i)(3+i)=6+2i-3i+1=7-i$.`] }],
  },
  {
    id: 'complex-04', topic, lesson: 'complex/01-algebraic-form', unit: 'complex/01-algebraic-form/04-equate-parts', level: 2, title: 'משוואה עם צמוד',
    parts: [{ prompt: r`פתרו: $3z-2\overline z=4+15i$.`, answer: cx(4, 3, '4+3i'), hints: [r`הציבו $z=a+bi$, $\overline z=a-bi$.`, r`השוו חלקים ממשיים ומדומים בנפרד.`], solution: [r`$3a+3bi-2a+2bi=a+5bi$.`, r`$a=4$ ו־$5b=15$, כלומר $b=3$.`, r`$z=4+3i$.`] }],
  },
  {
    id: 'complex-05', topic, lesson: 'complex/01-algebraic-form', unit: 'complex/01-algebraic-form/05-square-root', level: 2, title: 'שורש ריבועי',
    parts: [{ prompt: r`למשוואה $z^2=-15-8i$ יש שני פתרונות. מצאו את זה שהחלק הממשי שלו חיובי.`, answer: cx(1, -4, '1-4i'), hints: [r`$a^2-b^2=-15$, $2ab=-8$.`, r`משוואה נוספת: $a^2+b^2=|-15-8i|=17$.`], solution: [r`מחיבור: $2a^2=2$, $a^2=1$, ולכן $b^2=16$.`, r`$ab=-4<0$, ולכן הסימנים הפוכים: $1-4i$ או $-1+4i$.`, r`החלק הממשי חיובי: $z=1-4i$.`] }],
  },
  {
    id: 'complex-06', topic, lesson: 'complex/01-algebraic-form', unit: 'complex/01-algebraic-form/06-combined', level: 3, title: 'ממשי או מדומה, עם פרמטר',
    stem: r`נתון $w=\dfrac{m+6i}{2-3i}$, כאשר $m$ ממשי.`,
    parts: [
      { prompt: r`עבור איזה $m$ המספר $w$ ממשי?`, answer: num(-4), hints: [r`הביאו את $w$ לצורה $a+bi$.`, r`המונה אחרי הכפלה בצמוד: $(2m-18)+(3m+12)i$.`], solution: [r`$w=\dfrac{(m+6i)(2+3i)}{13}=\dfrac{(2m-18)+(3m+12)i}{13}$.`, r`$w$ ממשי כאשר $3m+12=0$, כלומר $m=-4$.`] },
      { prompt: r`מהו $w$ במקרה הזה?`, answer: num(-2), hints: [r`הציבו $m=-4$.`], solution: [r`$w=\dfrac{-8-18}{13}=-2$. ואכן $-4+6i=-2(2-3i)$.`] },
      { prompt: r`עבור איזה $m$ המספר $w$ מדומה טהור?`, answer: num(9), hints: [r`החלק הממשי צריך להתאפס, והמדומה לא.`], solution: [r`$2m-18=0\Rightarrow m=9$, ואז $w=\dfrac{39i}{13}=3i\ne0$.`] },
    ],
  },
  {
    id: 'complex-07', topic, lesson: 'complex/01-algebraic-form', unit: 'complex/01-algebraic-form/06-combined', level: 3, title: 'על מעגל היחידה',
    stem: r`$z$ הוא מספר מרוכב המקיים $|z|=1$.`,
    parts: [
      { prompt: r`הוכיחו ש־$z+\dfrac1z$ הוא מספר ממשי.`, answer: open(r`z+\frac1z=z+\overline z=2\,\text{Re}(z)`), hints: [r`$z\overline z=|z|^2=1$. מה זה אומר על $\dfrac1z$?`], solution: [r`$z\overline z=|z|^2=1$, ו־$z\ne0$, ולכן $\dfrac1z=\overline z$.`, r`$z+\dfrac1z=z+\overline z=2\,\text{Re}(z)$, וזה מספר ממשי.`] },
      { prompt: r`חשבו את $z+\dfrac1z$ עבור $z=\dfrac{5-12i}{13}$.`, answer: num(10 / 13, r`\frac{10}{13}`), hints: [r`בדקו ש־$|z|=1$ והשתמשו בסעיף הקודם.`], solution: [r`$|z|=\dfrac{\sqrt{25+144}}{13}=1$, ולכן $z+\dfrac1z=2\cdot\dfrac5{13}=\dfrac{10}{13}$.`] },
      { prompt: r`מצאו את $z$ שעבורו $z+\dfrac1z=1$ והחלק המדומה שלו חיובי.`, answer: cx(0.5, s3 / 2, r`\frac{1}{2}+\frac{\sqrt{3}}{2}i`), hints: [r`$2\,\text{Re}(z)=1$ וגם $|z|=1$.`], solution: [r`$a=\frac12$.`, r`$a^2+b^2=1\Rightarrow b^2=\frac34\Rightarrow b=\frac{\sqrt3}2$.`, r`$z=\frac12+\frac{\sqrt3}2i=\text{cis}\,60^\circ$.`] },
    ],
  },
  // ---------- 02-gauss-plane ----------
  {
    id: 'complex-08', topic, lesson: 'complex/02-gauss-plane', unit: 'complex/02-gauss-plane/02-distance', level: 1, title: 'מרחק ואמצע',
    stem: r`הנקודות $A$ ו־$B$ מייצגות את המספרים $-1+2i$ ו־$5-6i$.`,
    parts: [
      { prompt: r`מהו אורך הקטע $AB$?`, answer: num(10), hints: [r`$|z_B-z_A|$.`], solution: [r`$z_B-z_A=6-8i$, ולכן $AB=\sqrt{36+64}=10$.`] },
      { prompt: r`איזה מספר מייצג את אמצע הקטע?`, answer: cx(2, -2, '2-2i'), hints: [r`ממוצע של שני המספרים.`], solution: [r`$\dfrac{(-1+2i)+(5-6i)}2=\dfrac{4-4i}2=2-2i$.`] },
    ],
  },
  {
    id: 'complex-09', topic, lesson: 'complex/02-gauss-plane', unit: 'complex/02-gauss-plane/05-rotation-by-i', level: 2, title: 'סיבוב סביב נקודה',
    parts: [
      { prompt: r`מסובבים את הנקודה $4+2i$ ב־$90^\circ$ נגד כיוון השעון סביב הנקודה $1+i$. לאיזה מספר היא עוברת?`, answer: cx(0, 4, '4i'), hints: [r`מסובבים את הווקטור מהמרכז אל הנקודה, לא את הנקודה.`, r`$z'=c+i(z-c)$.`], solution: [r`הווקטור מהמרכז: $(4+2i)-(1+i)=3+i$.`, r`אחרי סיבוב: $i(3+i)=-1+3i$.`, r`מחזירים למרכז: $1+i-1+3i=4i$.`] },
    ],
  },
  {
    id: 'complex-10', topic, lesson: 'complex/02-gauss-plane', unit: 'complex/02-gauss-plane/04-areas', level: 2, title: 'שטחי משולשים',
    parts: [
      { prompt: r`מהו שטח המשולש שקודקודיו $0,\ 5+i,\ 2+4i$?`, answer: num(9), hints: [r`$S=\frac12|a_1b_2-a_2b_1|$.`], solution: [r`$S=\frac12|5\cdot4-2\cdot1|=9$.`] },
      { prompt: r`מהו שטח המשולש שקודקודיו $2-i,\ 5+3i,\ -1+4i$?`, answer: num(13.5, r`\frac{27}{2}`), hints: [r`הזיזו קודקוד אחד לראשית.`], solution: [r`נחסר $2-i$: הווקטורים הם $3+4i$ ו־$-3+5i$.`, r`$S=\frac12|3\cdot5-(-3)\cdot4|=\frac{27}2$.`] },
    ],
  },
  {
    id: 'complex-11', topic, lesson: 'complex/02-gauss-plane', unit: 'complex/02-gauss-plane/06-combined', level: 3, title: 'ריבוע לפי אלכסון',
    stem: r`$A=1+2i$ ו־$C=7+4i$ הם קודקודים **נגדיים** של ריבוע.`,
    parts: [
      { prompt: r`מהו שטח הריבוע?`, answer: num(20), hints: [r`שטח ריבוע הוא מחצית ריבוע האלכסון.`], solution: [r`$|C-A|^2=|6+2i|^2=40$.`, r`$S=\dfrac{40}2=20$.`] },
      { prompt: r`מצאו את הקודקוד שהחלק המדומה שלו הוא הגדול ביותר.`, answer: cx(3, 6, '3+6i'), hints: [r`מצאו את מרכז הריבוע ואת הווקטור מהמרכז ל־$C$.`, r`סובבו אותו ב־$90^\circ$.`], solution: [r`המרכז: $M=4+3i$. הווקטור $\overrightarrow{MC}=3+i$.`, r`סיבוב ב־$90^\circ$: $i(3+i)=-1+3i$.`, r`שני הקודקודים הנותרים הם $M\pm(-1+3i)$, כלומר $3+6i$ ו־$5$. המבוקש: $3+6i$.`] },
    ],
  },
  {
    id: 'complex-12', topic, lesson: 'complex/02-gauss-plane', unit: 'complex/02-gauss-plane/04-areas', level: 2, title: 'מקבילית',
    stem: r`$ABCD$ מקבילית שבה $A=1+i$, $B=6+2i$, $C=8+6i$.`,
    parts: [
      { prompt: r`מצאו את $D$.`, answer: cx(3, 5, '3+5i'), hints: [r`$\overrightarrow{AD}=\overrightarrow{BC}$.`], solution: [r`$D-A=C-B=2+4i$.`, r`$D=1+i+2+4i=3+5i$.`] },
      { prompt: r`מהו שטח המקבילית?`, answer: num(18), hints: [r`פעמיים שטח המשולש $ABD$.`], solution: [r`$B-A=5+i$, $D-A=2+4i$.`, r`שטח המקבילית: $|5\cdot4-2\cdot1|=18$.`] },
    ],
  },
  {
    id: 'complex-13', topic, lesson: 'complex/02-gauss-plane', unit: 'complex/02-gauss-plane/06-combined', level: 3, title: 'משולש שבנוי מ־z אחד',
    stem: r`הנקודות $z,\ iz,\ -z$ הן קודקודי משולש ששטחו $25$.`,
    parts: [
      { prompt: r`מצאו את $|z|$.`, answer: num(5), hints: [r`ציירו. מה הזווית שבין $Oz$ ל־$O(iz)$?`, r`הצלע שבין $z$ ל־$-z$ עוברת בראשית.`], solution: [r`הבסיס בין $z$ ל־$-z$ אורכו $2|z|$ ועובר בראשית.`, r`$iz$ מתקבל מסיבוב ב־$90^\circ$, ולכן הגובה לבסיס הוא $|iz|=|z|$.`, r`$S=\dfrac{2|z|\cdot|z|}2=|z|^2=25$, ולכן $|z|=5$.`] },
      { prompt: r`נתון ש־$\text{Re}(z)=3$ ו־$z$ ברביע הרביעי. מצאו את $iz$.`, answer: cx(4, 3, '4+3i'), hints: [r`מצאו קודם את $z$ מתוך $|z|=5$.`], solution: [r`$9+b^2=25$ ו־$b<0$, ולכן $z=3-4i$.`, r`$iz=3i-4i^2=4+3i$.`] },
    ],
  },
  // ---------- 03-polar-form ----------
  {
    id: 'complex-14', topic, lesson: 'complex/03-polar-form', level: 1, title: 'מקוטבית לאלגברית',
    parts: [
      { prompt: r`כתבו את $4\,\text{cis}\,300^\circ$ בהצגה אלגברית.`, answer: cx(2, -2 * s3, r`2-2\sqrt{3}i`), hints: [r`$\cos300^\circ=\frac12$. ומה הסימן של $\sin300^\circ$?`], solution: [r`$4\left(\frac12-\frac{\sqrt3}2i\right)=2-2\sqrt3i$.`] },
      { prompt: r`כתבו את $10\,\text{cis}\,225^\circ$ בהצגה אלגברית.`, answer: cx(-5 * s2, -5 * s2, r`-5\sqrt{2}-5\sqrt{2}i`), hints: [r`רביע שלישי: שני הסימנים שליליים.`], solution: [r`$\cos225^\circ=\sin225^\circ=-\frac{\sqrt2}2$.`, r`$10\left(-\frac{\sqrt2}2-\frac{\sqrt2}2i\right)=-5\sqrt2-5\sqrt2i$.`] },
    ],
  },
  {
    id: 'complex-15', topic, lesson: 'complex/03-polar-form', level: 1, title: 'מאלגברית לקוטבית',
    stem: r`בכל סעיף כתבו ארגומנט בתחום $0^\circ\le\theta<360^\circ$, במעלות.`,
    parts: [
      { prompt: r`מהו הארגומנט של $-2+2\sqrt3i$?`, answer: num(120), hints: [r`באיזה רביע הנקודה?`, r`$\tan\alpha=\sqrt3$, $\alpha=60^\circ$.`], solution: [r`רביע שני, זווית חדה $60^\circ$.`, r`$\theta=180^\circ-60^\circ=120^\circ$. (המודול הוא $4$.)`] },
      { prompt: r`מהו הארגומנט של $-3-3i$?`, answer: num(225), hints: [r`רביע שלישי.`], solution: [r`$\alpha=45^\circ$, רביע שלישי: $\theta=180^\circ+45^\circ=225^\circ$.`] },
      { prompt: r`מהו הארגומנט של $-6i$?`, answer: num(270), hints: [r`הנקודה על ציר. אין צורך בטנגנס.`], solution: [r`הנקודה $(0,-6)$ על החלק התחתון של הציר המדומה, ולכן $\theta=270^\circ$.`] },
    ],
  },
  {
    id: 'complex-16', topic, lesson: 'complex/03-polar-form', level: 2, title: 'תחפושות של הצגה קוטבית',
    stem: r`הביטויים הבאים אינם בהצגה קוטבית תקינה. מצאו את הארגומנט של כל מספר, בתחום $0^\circ\le\theta<360^\circ$.`,
    parts: [
      { prompt: r`$-4(\cos50^\circ+i\sin50^\circ)$`, answer: num(230), hints: [r`מודול חייב להיות חיובי. מה עושה הכפל ב־$-1$ לכיוון?`], solution: [r`כפל ב־$-1$ מסובב ב־$180^\circ$, ולכן המספר הוא $4\,\text{cis}\,230^\circ$.`] },
      { prompt: r`$\cos70^\circ-i\sin70^\circ$`, answer: num(290), hints: [r`זה הצמוד של $\text{cis}\,70^\circ$.`], solution: [r`$\text{cis}(-70^\circ)=\text{cis}\,290^\circ$.`] },
      { prompt: r`$\sin10^\circ+i\cos10^\circ$`, answer: num(80), hints: [r`$\sin\alpha=\cos(90^\circ-\alpha)$.`], solution: [r`$\sin10^\circ=\cos80^\circ$, $\cos10^\circ=\sin80^\circ$, ולכן המספר הוא $\text{cis}\,80^\circ$.`] },
    ],
  },
  {
    id: 'complex-17', topic, lesson: 'complex/03-polar-form', level: 2, title: 'טריגונומטריה במישור גאוס',
    parts: [
      { prompt: r`$z_1=5\,\text{cis}\,40^\circ$, $z_2=8\,\text{cis}\,190^\circ$. מהו שטח המשולש $Oz_1z_2$?`, answer: num(10), hints: [r`הזווית בראשית היא הפרש הארגומנטים.`], solution: [r`הזווית היא $190^\circ-40^\circ=150^\circ$.`, r`$S=\frac12\cdot5\cdot8\cdot\sin150^\circ=20\cdot\frac12=10$.`] },
      { prompt: r`$z_1=3\,\text{cis}\,50^\circ$, $z_2=5\,\text{cis}\,170^\circ$. מהו המרחק $|z_1-z_2|$?`, answer: num(7), hints: [r`משפט הקוסינוסים עם זווית של $120^\circ$.`], solution: [r`$|z_1-z_2|^2=9+25-2\cdot3\cdot5\cdot\cos120^\circ=34+15=49$.`, r`המרחק הוא $7$.`] },
    ],
  },
  {
    id: 'complex-18', topic, lesson: 'complex/03-polar-form', level: 3, title: 'אלכסוני מעוין',
    stem: r`נתון $w=\text{cis}\,80^\circ$.`,
    parts: [
      { prompt: r`מהו הארגומנט של $1+w$? (במעלות)`, answer: num(40), hints: [r`$O,1,1+w,w$ הם קודקודי מעוין.`, r`או: $1+\cos80^\circ=2\cos^240^\circ$.`], solution: [r`$|1|=|w|=1$, ולכן $O,1,1+w,w$ הם קודקודי מעוין, והאלכסון מ־$O$ חוצה את הזווית.`, r`הארגומנט הוא $\dfrac{80^\circ}2=40^\circ$.`] },
      { prompt: r`מהו $|1+w|$? רשמו מספר עשרוני.`, answer: num(2 * Math.cos((40 * Math.PI) / 180), r`2\cos(40)`), hints: [r`אלכסוני מעוין מאונכים וחוצים זה את זה.`], solution: [r`חצי האלכסון הוא $1\cdot\cos40^\circ$, ולכן $|1+w|=2\cos40^\circ\approx1.532$.`] },
      { prompt: r`מהו הארגומנט של $1-w$ בתחום $0^\circ\le\theta<360^\circ$?`, answer: num(310), hints: [r`$1-w$ הוא האלכסון השני, מ־$w$ אל $1$.`, r`הוא מאונך לאלכסון הראשון.`], solution: [r`$1-w$ הוא הווקטור מ־$w$ אל $1$, כלומר האלכסון השני. הוא מאונך לכיוון $40^\circ$, ולכן כיוונו $130^\circ$ או $-50^\circ$.`, r`החלק המדומה הוא $-\sin80^\circ<0$, ולכן הכיוון $-50^\circ$, כלומר $310^\circ$.`] },
    ],
  },
  {
    id: 'complex-19', topic, lesson: 'complex/03-polar-form', level: 3, title: 'מספר והצמוד שלו',
    stem: r`$z$ נמצא ברביע הראשון, $|z|=6$, והשטח של המשולש שקודקודיו $O,\ z,\ \overline z$ הוא $9\sqrt3$. ידוע גם ש־$\text{Re}(z)>\text{Im}(z)$.`,
    parts: [{ prompt: r`מצאו את $z$.`, answer: cx(3 * s3, 3, r`3\sqrt{3}+3i`), hints: [r`הזווית בראשית היא $2\theta$.`, r`$\frac12\cdot36\cdot\sin2\theta=9\sqrt3$.`, r`יש שתי זוויות מתאימות. הנתון האחרון מבדיל ביניהן.`], solution: [r`$\overline z=6\,\text{cis}(-\theta)$, ולכן הזווית בראשית היא $2\theta$.`, r`$18\sin2\theta=9\sqrt3\Rightarrow\sin2\theta=\frac{\sqrt3}2\Rightarrow2\theta=60^\circ$ או $120^\circ$.`, r`$\theta=30^\circ$ או $60^\circ$. מאחר ש־$\text{Re}(z)>\text{Im}(z)$, $\theta<45^\circ$ ולכן $\theta=30^\circ$.`, r`$z=6\,\text{cis}\,30^\circ=3\sqrt3+3i$.`] }],
  },
  // ---------- 04-de-moivre ----------
  {
    id: 'complex-20', topic, lesson: 'complex/04-de-moivre', level: 1, title: 'כפל וחילוק קוטביים',
    parts: [
      { prompt: r`חשבו: $2\,\text{cis}\,25^\circ\cdot3\,\text{cis}\,65^\circ$.`, answer: cx(0, 6, '6i'), hints: [r`כופלים מודולים, מחברים זוויות.`], solution: [r`$6\,\text{cis}\,90^\circ=6i$.`] },
      { prompt: r`חשבו: $\dfrac{8\,\text{cis}\,200^\circ}{2\,\text{cis}\,80^\circ}$.`, answer: cx(-2, 2 * s3, r`-2+2\sqrt{3}i`), hints: [r`מחלקים מודולים, מחסרים זוויות.`], solution: [r`$4\,\text{cis}\,120^\circ=4\left(-\frac12+\frac{\sqrt3}2i\right)=-2+2\sqrt3i$.`] },
    ],
  },
  {
    id: 'complex-21', topic, lesson: 'complex/04-de-moivre', level: 2, title: 'חזקה שביעית',
    parts: [{ prompt: r`חשבו את $(1-\sqrt3i)^7$.`, answer: cx(64, -64 * s3, r`64-64\sqrt{3}i`), hints: [r`רביע רביעי: $2\,\text{cis}\,300^\circ$.`, r`$7\cdot300^\circ=2100^\circ$. הורידו כפולות של $360^\circ$.`], solution: [r`$1-\sqrt3i=2\,\text{cis}\,300^\circ$.`, r`$2^7=128$, $2100^\circ-5\cdot360^\circ=300^\circ$.`, r`$128\,\text{cis}\,300^\circ=64-64\sqrt3i$.`] }],
  },
  {
    id: 'complex-22', topic, lesson: 'complex/04-de-moivre', level: 2, title: 'מעריך שלילי',
    parts: [{ prompt: r`חשבו את $(-1+i)^{-6}$.`, answer: cx(0, -1 / 8, r`-\frac{1}{8}i`), hints: [r`$-1+i=\sqrt2\,\text{cis}\,135^\circ$.`, r`$(\sqrt2)^{-6}=\frac18$.`], solution: [r`$-1+i=\sqrt2\,\text{cis}\,135^\circ$.`, r`$(\sqrt2)^{-6}=2^{-3}=\frac18$, והזווית $-810^\circ+3\cdot360^\circ=270^\circ$.`, r`$\frac18\,\text{cis}\,270^\circ=-\frac18i$.`] }],
  },
  {
    id: 'complex-23', topic, lesson: 'complex/04-de-moivre', level: 2, title: 'מתי ממשי?',
    stem: r`נתון $z=2\,\text{cis}\,20^\circ$.`,
    parts: [
      { prompt: r`מהו ה־$n$ הטבעי הקטן ביותר שעבורו $z^n$ ממשי?`, answer: num(9), hints: [r`$20n=180k$.`], solution: [r`$20n=180k\Rightarrow n=9k$. הקטן ביותר: $n=9$.`] },
      { prompt: r`מהו $z^n$ עבור ה־$n$ הזה?`, answer: num(-512), hints: [r`$9\cdot20^\circ=180^\circ$. מה הסימן?`], solution: [r`$z^9=512\,\text{cis}\,180^\circ=-512$.`] },
      { prompt: r`עבור איזה $n$ טבעי $z^n$ מדומה טהור?`, answer: pick(3, r`$n=4$`, r`$n=9$`, r`$n=18$`, 'אין כזה'), hints: [r`$20n=90+180k$. חלקו ב־$10$ ובדקו זוגיות.`], solution: [r`$20n=90+180k\Rightarrow2n=9+18k$.`, r`צד שמאל זוגי, וצד ימין אי־זוגי לכל $k$ שלם. לכן אין $n$ מתאים.`] },
    ],
  },
  {
    id: 'complex-24', topic, lesson: 'complex/04-de-moivre', level: 3, title: 'מנה בחזקה',
    stem: r`נתון $z=\dfrac{1+i}{\sqrt3-i}$.`,
    parts: [
      { prompt: r`מהו הארגומנט של $z$, בתחום $0^\circ\le\theta<360^\circ$?`, answer: num(75), hints: [r`עברו לקוטבית במונה ובמכנה בנפרד.`, r`$\sqrt3-i=2\,\text{cis}(-30^\circ)$.`], solution: [r`$1+i=\sqrt2\,\text{cis}\,45^\circ$, $\sqrt3-i=2\,\text{cis}(-30^\circ)$.`, r`$z=\dfrac{\sqrt2}2\,\text{cis}\,75^\circ$.`] },
      { prompt: r`מצאו את $n$ הטבעי הקטן ביותר שעבורו $z^n$ ממשי.`, answer: num(12), hints: [r`$75n=180k\Rightarrow5n=12k$.`], solution: [r`$75n=180k\Rightarrow5n=12k$. $5$ ו־$12$ זרים, ולכן $n$ מתחלק ב־$12$.`, r`$n=12$.`] },
      { prompt: r`חשבו את $z^{12}$.`, answer: num(-1 / 64, r`-\frac{1}{64}`), hints: [r`$\left(\frac{\sqrt2}2\right)^{12}=\left(\frac12\right)^6$.`], solution: [r`המודול: $\left(\frac12\right)^6=\frac1{64}$. הזווית: $900^\circ=2\cdot360^\circ+180^\circ$.`, r`$z^{12}=-\frac1{64}$.`] },
    ],
  },
  {
    id: 'complex-25', topic, lesson: 'complex/04-de-moivre', level: 3, title: 'חזקה וצמוד יחד',
    parts: [{ prompt: r`$z$ ברביע הראשון (לא על הצירים) ומקיים $\dfrac{z^5}{\overline z}=-16$. מצאו את $z$.`, answer: cx(s3, 1, r`\sqrt{3}+i`), hints: [r`כתבו $z=r\,\text{cis}\,\theta$, $\overline z=r\,\text{cis}(-\theta)$.`, r`מתקבל $r^4\,\text{cis}\,6\theta=16\,\text{cis}\,180^\circ$.`], solution: [r`$\dfrac{r^5\text{cis}\,5\theta}{r\,\text{cis}(-\theta)}=r^4\text{cis}\,6\theta$.`, r`$r^4=16\Rightarrow r=2$. $\ 6\theta=180^\circ+360^\circ k\Rightarrow\theta=30^\circ+60^\circ k$.`, r`הערכים הם $30^\circ, 90^\circ, 150^\circ,\ldots$ רק $30^\circ$ בתוך הרביע הראשון.`, r`$z=2\,\text{cis}\,30^\circ=\sqrt3+i$.`] }],
  },
  {
    id: 'complex-26', topic, lesson: 'complex/04-de-moivre', level: 4, title: 'טנגנס בהצגה קוטבית',
    stem: r`נתון $z=\dfrac{1+i\tan\theta}{1-i\tan\theta}$, כאשר $0^\circ<\theta<90^\circ$.`,
    parts: [
      { prompt: r`הוכיחו ש־$z=\text{cis}\,2\theta$.`, answer: open(r`z=\text{cis}\,2\theta`), hints: [r`כפלו מונה ומכנה ב־$\cos\theta$.`, r`$\cos\theta-i\sin\theta=\text{cis}(-\theta)$.`], solution: [r`$\cos\theta\ne0$ בתחום. נכפול בו מונה ומכנה: $z=\dfrac{\cos\theta+i\sin\theta}{\cos\theta-i\sin\theta}$.`, r`$z=\dfrac{\text{cis}\,\theta}{\text{cis}(-\theta)}=\text{cis}\,2\theta$.`] },
      { prompt: r`חשבו את $z^6$ עבור $\theta=15^\circ$.`, answer: num(-1), hints: [r`$z=\text{cis}\,30^\circ$.`], solution: [r`$z^6=\text{cis}\,180^\circ=-1$.`] },
      { prompt: r`כמה זוויות $\theta$ בתחום הנתון מקיימות $z^5=1$?`, answer: num(2), hints: [r`$10\theta=360^\circ k$.`], solution: [r`$z^5=\text{cis}\,10\theta=1\Rightarrow\theta=36^\circ k$.`, r`בתחום $0^\circ<\theta<90^\circ$: $36^\circ$ ו־$72^\circ$. שתי זוויות.`] },
      { prompt: r`מצאו את $\theta$ (במעלות) שעבורה $z$ ו־$z^2$ צמודים זה לזה.`, answer: num(60), hints: [r`$\text{cis}\,4\theta=\text{cis}(-2\theta)$.`], solution: [r`$4\theta=-2\theta+360^\circ k\Rightarrow\theta=60^\circ k$.`, r`בתחום רק $\theta=60^\circ$. ואכן $\text{cis}\,120^\circ$ ו־$\text{cis}\,240^\circ$ צמודים.`] },
    ],
  },
  // ---------- 05-roots ----------
  {
    id: 'complex-27', topic, lesson: 'complex/05-roots', level: 1, title: 'שורש שלישי של מספר שלילי',
    stem: r`נתונה המשוואה $z^3=-27$.`,
    parts: [
      { prompt: r`כמה פתרונות יש למשוואה במספרים מרוכבים?`, answer: num(3), hints: [r`מעלה $n$ וצד ימין שונה מאפס.`], solution: [r`ל־$z^n=w$ עם $w\ne0$ יש בדיוק $n$ פתרונות, ולכן $3$.`] },
      { prompt: r`מצאו את הפתרון שהחלק המדומה שלו חיובי.`, answer: cx(1.5, (3 * s3) / 2, r`\frac{3}{2}+\frac{3\sqrt{3}}{2}i`), hints: [r`$-27=27\,\text{cis}\,180^\circ$.`, r`הזוויות: $60^\circ+120^\circ k$.`], solution: [r`$z=3\,\text{cis}(60^\circ+120^\circ k)$: הזוויות $60^\circ,180^\circ,300^\circ$.`, r`חלק מדומה חיובי רק ב־$60^\circ$: $3\,\text{cis}\,60^\circ=\frac32+\frac{3\sqrt3}2i$.`] },
    ],
  },
  {
    id: 'complex-28', topic, lesson: 'complex/05-roots', level: 2, title: 'ריבוע של שורשים',
    stem: r`נתונה המשוואה $z^4=-4$.`,
    parts: [
      { prompt: r`מצאו את הפתרון ברביע הראשון.`, answer: cx(1, 1, '1+i'), hints: [r`$-4=4\,\text{cis}\,180^\circ$, $\sqrt[4]4=\sqrt2$.`], solution: [r`$z_0=\sqrt2\,\text{cis}\,45^\circ=1+i$. יתר הפתרונות: $-1+i,-1-i,1-i$.`] },
      { prompt: r`מהו שטח המרובע שקודקודיו הם כל הפתרונות?`, answer: num(4), hints: [r`האלכסון הוא $2\sqrt2$.`], solution: [r`זה ריבוע שצלעו $|(1+i)-(-1+i)|=2$, ושטחו $4$.`] },
    ],
  },
  {
    id: 'complex-29', topic, lesson: 'complex/05-roots', level: 2, title: 'שורשים בזווית לא שגרתית',
    stem: r`נתונה המשוואה $z^3=4\sqrt2(-1+i)$.`,
    parts: [
      { prompt: r`מצאו את הפתרון ברביע הראשון.`, answer: cx(s2, s2, r`\sqrt{2}+\sqrt{2}i`), hints: [r`$|-1+i|=\sqrt2$, ולכן המודול של צד ימין הוא $8$.`, r`הארגומנט הוא $135^\circ$.`], solution: [r`$4\sqrt2(-1+i)=8\,\text{cis}\,135^\circ$.`, r`$z_0=2\,\text{cis}\,45^\circ=\sqrt2+\sqrt2i$.`] },
      { prompt: r`מהו הארגומנט של הפתרון ברביע הרביעי, בתחום $0^\circ\le\theta<360^\circ$?`, answer: num(285), hints: [r`הוסיפו $120^\circ$ פעמיים.`], solution: [r`הארגומנטים: $45^\circ, 165^\circ, 285^\circ$. ברביע הרביעי: $285^\circ$.`] },
    ],
  },
  {
    id: 'complex-30', topic, lesson: 'complex/05-roots', level: 3, title: 'מפתרון אחד לכל הפתרונות',
    stem: r`$3-i$ הוא אחד מפתרונות המשוואה $z^4=w$.`,
    parts: [
      { prompt: r`מצאו את הפתרון שנמצא ברביע הראשון.`, answer: cx(1, 3, '1+3i'), hints: [r`עוברים מפתרון לפתרון בסיבוב של $90^\circ$, כלומר בכפל ב־$i$.`], solution: [r`הפתרונות: $3-i,\ i(3-i)=1+3i,\ -3+i,\ -1-3i$.`, r`ברביע הראשון: $1+3i$.`] },
      { prompt: r`מצאו את $w$.`, answer: cx(28, -96, '28-96i'), hints: [r`$(3-i)^4=\left((3-i)^2\right)^2$.`], solution: [r`$(3-i)^2=8-6i$.`, r`$(8-6i)^2=64-36-96i=28-96i$.`] },
      { prompt: r`מהו שטח המרובע שקודקודיו הם ארבעת הפתרונות?`, answer: num(20), hints: [r`הריבוע חסום במעגל שרדיוסו $|3-i|$.`], solution: [r`$r^2=10$. שטח ריבוע שאלכסונו $2r$ הוא $2r^2=20$.`] },
    ],
  },
  {
    id: 'complex-31', topic, lesson: 'complex/05-roots', level: 3, title: 'משושה מוזז',
    stem: r`נתונה המשוואה $(z-2+i)^6=64$.`,
    parts: [
      { prompt: r`מהו סכום כל הפתרונות?`, answer: cx(12, -6, '12-6i'), hints: [r`הציבו $u=z-2+i$. מהו סכום פתרונות $u^6=64$?`], solution: [r`$z=u+(2-i)$, וסכום ששת ערכי $u$ הוא $0$.`, r`לכן סכום הפתרונות הוא $6(2-i)=12-6i$.`] },
      { prompt: r`מהו הפתרון שהחלק הממשי שלו הגדול ביותר?`, answer: cx(4, -1, '4-i'), hints: [r`$u=2\,\text{cis}(60^\circ k)$.`], solution: [r`החלק הממשי של $u$ גדול ביותר עבור $u=2$, ולכן $z=2+2-i=4-i$.`] },
      { prompt: r`כמה מהפתרונות ממשיים?`, answer: num(0), hints: [r`$\text{Im}(z)=\text{Im}(u)-1$. אילו ערכים מקבל $\text{Im}(u)$?`], solution: [r`$\text{Im}(u)\in\{0,\sqrt3,-\sqrt3\}$, ולכן $\text{Im}(z)\in\{-1,\sqrt3-1,-\sqrt3-1\}$. אף אחד מהם אינו $0$.`] },
    ],
  },
  {
    id: 'complex-32', topic, lesson: 'complex/05-roots', level: 4, title: 'מחומש משוכלל',
    stem: r`נתונה המשוואה $z^5=-32$. פתרונותיה הם $z_1,\ldots,z_5$.`,
    parts: [
      { prompt: r`מהו הארגומנט החיובי הקטן ביותר של פתרון? (במעלות)`, answer: num(36), hints: [r`$-32=32\,\text{cis}\,180^\circ$.`], solution: [r`$z=2\,\text{cis}(36^\circ+72^\circ k)$, והקטן ביותר הוא $36^\circ$.`] },
      { prompt: r`מהי מכפלת כל הפתרונות?`, answer: num(-32), hints: [r`חברו את כל הארגומנטים: $36+108+180+252+324$.`], solution: [r`מכפלת המודולים: $2^5=32$. סכום הזוויות: $900^\circ=2\cdot360^\circ+180^\circ$.`, r`המכפלה: $32\,\text{cis}\,180^\circ=-32$.`] },
      { prompt: r`הוכיחו ש־$z_1^2+z_2^2+\cdots+z_5^2=0$.`, answer: open(r`z_1^2+\cdots+z_5^2=0`), hints: [r`מהם המודול והארגומנט של כל $z_k^2$?`, r`הפתרונות הם סדרה הנדסית. מהי מנת סדרת הריבועים?`], solution: [r`הפתרונות הם סדרה הנדסית עם מנה $q=\text{cis}\,72^\circ$, ולכן הריבועים הם סדרה הנדסית עם מנה $q^2=\text{cis}\,144^\circ\neq1$.`, r`הסכום הוא $\dfrac{z_1^2\left((q^2)^5-1\right)}{q^2-1}$, ו־$(q^2)^5=\text{cis}\,720^\circ=1$.`, r`המונה מתאפס, ולכן הסכום $0$.`] },
      { prompt: r`מהו שטח המחומש שקודקודיו הם הפתרונות? עגלו לשתי ספרות אחרי הנקודה.`, answer: num(10 * Math.sin((72 * Math.PI) / 180), r`10\sin(72)`, 0.01), hints: [r`חמישה משולשים שווי שוקיים עם זווית ראש $72^\circ$.`], solution: [r`$S=5\cdot\frac12\cdot2^2\cdot\sin72^\circ=10\sin72^\circ\approx9.51$.`] },
    ],
  },
  // ---------- 06-equations ----------
  {
    id: 'complex-33', topic, lesson: 'complex/06-equations', level: 1, title: 'ריבועית בלי פתרון ממשי',
    parts: [{ prompt: r`פתרו $z^2+6z+25=0$ וכתבו את הפתרון שהחלק המדומה שלו חיובי.`, answer: cx(-3, 4, '-3+4i'), hints: [r`$\Delta=36-100=-64$.`], solution: [r`$z=\dfrac{-6\pm\sqrt{-64}}2=\dfrac{-6\pm8i}2=-3\pm4i$.`, r`המבוקש: $-3+4i$. בדיקה: הסכום $-6$, המכפלה $9+16=25$.`] }],
  },
  {
    id: 'complex-34', topic, lesson: 'complex/06-equations', level: 2, title: 'ריבועית עם מקדמים מרוכבים',
    stem: r`נתונה המשוואה $z^2-(4-i)z+5-5i=0$.`,
    parts: [
      { prompt: r`מצאו את הפתרון שהחלק המדומה שלו חיובי.`, answer: cx(3, 1, '3+i'), hints: [r`$\Delta=(4-i)^2-4(5-5i)=-5+12i$.`, r`$\sqrt{-5+12i}=\pm(2+3i)$.`], solution: [r`$\Delta=15-8i-20+20i=-5+12i$.`, r`$(a+bi)^2=-5+12i$: $a^2-b^2=-5$, $a^2+b^2=13$, $ab=6$, ולכן $\pm(2+3i)$.`, r`$z=\dfrac{4-i\pm(2+3i)}2$, כלומר $3+i$ או $1-2i$. המבוקש: $3+i$.`] },
      { prompt: r`מהו הפתרון השני?`, answer: cx(1, -2, '1-2i'), hints: [r`סכום הפתרונות הוא $4-i$.`], solution: [r`$4-i-(3+i)=1-2i$. בדיקת מכפלה: $(3+i)(1-2i)=5-5i$.`] },
    ],
  },
  {
    id: 'complex-35', topic, lesson: 'complex/06-equations', level: 2, title: 'דו־ריבועית',
    stem: r`נתונה המשוואה $z^4+3z^2-4=0$.`,
    parts: [
      { prompt: r`כמה פתרונות שונים יש למשוואה?`, answer: num(4), hints: [r`הציבו $t=z^2$.`], solution: [r`$t^2+3t-4=0\Rightarrow t=1$ או $t=-4$.`, r`$z^2=1\Rightarrow z=\pm1$; $z^2=-4\Rightarrow z=\pm2i$. ארבעה פתרונות.`] },
      { prompt: r`מהו שטח המרובע שקודקודיו הם הפתרונות?`, answer: num(4), hints: [r`האלכסונים מונחים על הצירים.`], solution: [r`זה מעוין שאלכסוניו $2$ ו־$4$, ולכן $S=\dfrac{2\cdot4}2=4$.`] },
    ],
  },
  {
    id: 'complex-36', topic, lesson: 'complex/06-equations', level: 3, title: 'מעלה שלישית עם שורש נתון',
    stem: r`למשוואה $z^3+pz+20=0$, שבה $p$ ממשי, יש פתרון $1-3i$.`,
    parts: [
      { prompt: r`מצאו את הפתרון הממשי.`, answer: num(-2), hints: [r`המקדמים ממשיים, ולכן גם $1+3i$ פתרון.`, r`אין איבר $z^2$, ולכן סכום הפתרונות הוא $0$.`], solution: [r`גם $1+3i$ פתרון. סכום שלושת הפתרונות הוא מינוס המקדם של $z^2$, כלומר $0$.`, r`$2+z_3=0\Rightarrow z_3=-2$. בדיקה: המכפלה $10\cdot(-2)=-20$, כנדרש.`] },
      { prompt: r`מצאו את $p$.`, answer: num(6), hints: [r`הציבו את הפתרון הממשי במשוואה.`], solution: [r`$-8-2p+20=0\Rightarrow p=6$.`] },
    ],
  },
  {
    id: 'complex-37', topic, lesson: 'complex/06-equations', level: 3, title: 'ריבוע מול צמוד',
    stem: r`נתונה המשוואה $z^2+2\overline z=0$.`,
    parts: [
      { prompt: r`כמה פתרונות יש למשוואה?`, answer: num(4), hints: [r`העבירו אגף והשוו מודולים.`, r`אם $|z|=2$ אז $\overline z=\dfrac4z$.`], solution: [r`$z^2=-2\overline z\Rightarrow|z|^2=2|z|\Rightarrow|z|=0$ או $|z|=2$.`, r`$|z|=0$ נותן $z=0$. אם $|z|=2$, אז $\overline z=\dfrac4z$ והמשוואה היא $z^3=-8$, עם שלושה פתרונות.`, r`בסך הכול $4$.`] },
      { prompt: r`מצאו את הפתרון ברביע הראשון.`, answer: cx(1, s3, r`1+\sqrt{3}i`), hints: [r`$z^3=8\,\text{cis}\,180^\circ$.`], solution: [r`$z=2\,\text{cis}(60^\circ+120^\circ k)$. ברביע הראשון: $2\,\text{cis}\,60^\circ=1+\sqrt3i$.`] },
    ],
  },
  {
    id: 'complex-38', topic, lesson: 'complex/06-equations', level: 3, title: 'משוואה עם מודול',
    stem: r`למשוואה $2|z|-z=7-4i$ יש שני פתרונות.`,
    parts: [
      { prompt: r`מהו החלק המדומה של שני הפתרונות?`, answer: num(4), hints: [r`$|z|$ ממשי. השוו חלקים מדומים.`], solution: [r`$-b=-4\Rightarrow b=4$.`] },
      { prompt: r`מצאו את הפתרון שהחלק הממשי שלו שלם.`, answer: cx(3, 4, '3+4i'), hints: [r`$2\sqrt{a^2+16}=7+a$. העלו בריבוע.`, r`$3a^2-14a+15=0$.`], solution: [r`$4(a^2+16)=(7+a)^2\Rightarrow3a^2-14a+15=0$.`, r`$a=3$ או $a=\frac53$. בשניהם $7+a>0$, ולכן שניהם תקפים.`, r`הפתרון עם חלק ממשי שלם: $3+4i$.`] },
      { prompt: r`מהו המודול של הפתרון השני?`, answer: num(13 / 3, r`\frac{13}{3}`), hints: [r`$z=\frac53+4i$.`], solution: [r`$|z|=\sqrt{\frac{25}9+16}=\sqrt{\frac{169}9}=\frac{13}3$.`] },
    ],
  },
  {
    id: 'complex-39', topic, lesson: 'complex/06-equations', level: 4, title: 'סכום הנדסי עם סימנים מתחלפים',
    stem: r`נתונה המשוואה $1-z+z^2-z^3+z^4-z^5=0$.`,
    parts: [
      { prompt: r`הוכיחו שכל פתרון של המשוואה מקיים $z^6=1$.`, answer: open(r`\frac{1-z^6}{1+z}=0`), hints: [r`זה סכום של סדרה הנדסית. מהי המנה?`, r`המנה היא $-z$ ויש $6$ איברים.`], solution: [r`הצד השמאלי הוא סכום $6$ איברים של סדרה הנדסית עם $a_1=1$, $q=-z$.`, r`$z=-1$ נותן $6\ne0$, ולכן אינו פתרון, ומותר להשתמש בנוסחה: $\dfrac{1-(-z)^6}{1+z}=\dfrac{1-z^6}{1+z}=0$.`, r`לכן $z^6=1$.`] },
      { prompt: r`כמה פתרונות יש למשוואה?`, answer: num(5), hints: [r`איזה שורש של $z^6=1$ נפסל?`], solution: [r`ל־$z^6=1$ יש $6$ פתרונות. פוסלים את $z=-1$, ונשארים $5$.`] },
      { prompt: r`מהו סכום הפתרונות?`, answer: num(1), hints: [r`סכום ששת השורשים הוא $0$.`], solution: [r`סכום כל שורשי $z^6=1$ הוא $0$. הורדנו את $-1$, ולכן הסכום הוא $0-(-1)=1$.`] },
      { prompt: r`מהו שטח המצולע שקודקודיו הם הפתרונות?`, answer: num((5 * s3) / 4, r`\frac{5\sqrt{3}}{4}`), hints: [r`זה משושה משוכלל שנחתך ממנו משולש אחד בקודקוד $-1$.`, r`במשולש שנחתך שתי צלעות באורך $1$ וזווית $120^\circ$.`], solution: [r`שטח המשושה: $\dfrac62\cdot1\cdot\sin60^\circ=\dfrac{3\sqrt3}2$.`, r`שטח המשולש שנחתך: $\dfrac12\cdot1\cdot1\cdot\sin120^\circ=\dfrac{\sqrt3}4$.`, r`$\dfrac{3\sqrt3}2-\dfrac{\sqrt3}4=\dfrac{5\sqrt3}4$.`] },
    ],
  },
  // ---------- 07-loci ----------
  {
    id: 'complex-40', topic, lesson: 'complex/07-loci', level: 1, title: 'קריאת מעגל',
    stem: r`נתון המקום הגאומטרי $|z+3-2i|=4$.`,
    parts: [
      { prompt: r`איזה מספר מרוכב מייצג את מרכז המעגל?`, answer: cx(-3, 2, '-3+2i'), hints: [r`כתבו בצורה $|z-(\ldots)|$.`], solution: [r`$|z-(-3+2i)|=4$, ולכן המרכז הוא $-3+2i$.`] },
      { prompt: r`כמה נקודות של המעגל נמצאות על הציר הממשי?`, answer: num(2), hints: [r`השוו את הרדיוס למרחק המרכז מהציר.`], solution: [r`המרחק של המרכז מהציר הממשי הוא $2$, קטן מהרדיוס $4$. לכן יש $2$ נקודות חיתוך.`] },
    ],
  },
  {
    id: 'complex-41', topic, lesson: 'complex/07-loci', level: 2, title: 'אנך אמצעי',
    stem: r`נתון המקום הגאומטרי $|z-6|=|z+2i|$.`,
    parts: [
      { prompt: r`מהי משוואתו?`, answer: pick(1, r`$y=3x-8$`, r`$y=-3x+8$`, r`$y=-\frac13x+8$`, r`$(x-6)^2+(y+2)^2=4$`), hints: [r`הנקודות הן $(6,0)$ ו־$(0,-2)$.`], solution: [r`$(x-6)^2+y^2=x^2+(y+2)^2$.`, r`$-12x+36=4y+4\Rightarrow y=-3x+8$.`, r`בדיקה: אמצע הקטע $(3,-1)$ מקיים $-1=-9+8$.`] },
      { prompt: r`מהו הערך הקטן ביותר של $|z|$ עבור $z$ על המקום הגאומטרי?`, answer: num(8 / Math.sqrt(10), r`\frac{4\sqrt{10}}{5}`), hints: [r`זה המרחק של הראשית מהישר.`], solution: [r`הישר $3x+y-8=0$, והמרחק מהראשית $\dfrac{8}{\sqrt{10}}=\dfrac{4\sqrt{10}}5\approx2.53$.`] },
    ],
  },
  {
    id: 'complex-42', topic, lesson: 'complex/07-loci', level: 2, title: 'מודול קיצוני',
    stem: r`$z$ מקיים $|z-12-5i|=3$.`,
    parts: [
      { prompt: r`מהו הערך הקטן ביותר של $|z|$?`, answer: num(10), hints: [r`מרחק המרכז מהראשית פחות הרדיוס.`], solution: [r`המרכז $(12,5)$ במרחק $13$ מהראשית, ולכן המינימום $13-3=10$.`] },
      { prompt: r`מהו הערך הגדול ביותר של $|z-12|$?`, answer: num(8), hints: [r`עכשיו מודדים מרחק מהנקודה $(12,0)$.`], solution: [r`המרחק מ־$(12,0)$ למרכז הוא $5$, ולכן המקסימום $5+3=8$.`] },
    ],
  },
  {
    id: 'complex-43', topic, lesson: 'complex/07-loci', level: 3, title: 'סכום מרחקים',
    stem: r`נתון המקום הגאומטרי $|z-4|+|z+4|=12$.`,
    parts: [
      { prompt: r`מהי משוואתו?`, answer: pick(2, r`$\dfrac{x^2}{144}+\dfrac{y^2}{16}=1$`, r`$\dfrac{x^2}{36}+\dfrac{y^2}{16}=1$`, r`$\dfrac{x^2}{36}+\dfrac{y^2}{20}=1$`, r`$\dfrac{x^2}{36}-\dfrac{y^2}{20}=1$`), hints: [r`$2a=12$, $c=4$.`, r`$b^2=a^2-c^2$.`], solution: [r`אליפסה שמוקדיה $(\pm4,0)$, עם $a=6$ ו־$b^2=36-16=20$.`, r`$\dfrac{x^2}{36}+\dfrac{y^2}{20}=1$.`] },
      { prompt: r`מהו השטח הגדול ביותר של משולש שקודקודיו $4,\ -4,\ z$?`, answer: num(8 * Math.sqrt(5), r`8\sqrt{5}`), hints: [r`הבסיס קבוע, $8$. מתי הגובה גדול ביותר?`], solution: [r`הגובה הוא $|y|$, והגדול ביותר הוא $b=\sqrt{20}=2\sqrt5$.`, r`$S=\frac12\cdot8\cdot2\sqrt5=8\sqrt5$.`] },
    ],
  },
  {
    id: 'complex-44', topic, lesson: 'complex/07-loci', level: 3, title: 'יחס מרחקים',
    stem: r`נתון המקום הגאומטרי $|z+6|=2|z|$.`,
    parts: [
      { prompt: r`זהו מעגל. איזה מספר מייצג את מרכזו?`, answer: num(2), hints: [r`העלו בריבוע. גם את ה־$2$.`, r`$3x^2+3y^2-12x-36=0$.`], solution: [r`$(x+6)^2+y^2=4x^2+4y^2\Rightarrow x^2+y^2-4x-12=0$.`, r`$(x-2)^2+y^2=16$. המרכז $2$.`] },
      { prompt: r`מהו הרדיוס?`, answer: num(4), hints: [r`השלימו לריבוע.`], solution: [r`מהמשוואה $(x-2)^2+y^2=16$ הרדיוס הוא $4$.`] },
    ],
  },
  {
    id: 'complex-45', topic, lesson: 'complex/07-loci', level: 4, title: 'זווית ישרה והעתקה של מעגל',
    stem: r`$z$ הוא מספר מרוכב שעבורו $\dfrac{z-8}{z}$ מדומה טהור.`,
    parts: [
      { prompt: r`הוכיחו ש־$z$ נמצא על מעגל, וכתבו את משוואתו.`, answer: open(r`(x-4)^2+y^2=16`), hints: [r`הכפילו מונה ומכנה ב־$\overline z$.`, r`החלק הממשי של $|z|^2-8\overline z$ מתאפס.`], solution: [r`$\dfrac{z-8}z=\dfrac{(z-8)\overline z}{|z|^2}=\dfrac{|z|^2-8\overline z}{|z|^2}$. המכנה ממשי.`, r`החלק הממשי של המונה מתאפס: $x^2+y^2-8x=0$.`, r`$(x-4)^2+y^2=16$.`] },
      { prompt: r`אילו נקודות של המעגל אינן שייכות למקום הגאומטרי?`, answer: pick(2, r`אין כאלה`, r`רק $0$`, r`$0$ ו־$8$`, r`$4+4i$ ו־$4-4i$`), hints: [r`מתי המכנה מתאפס? מתי הביטוי שווה $0$?`], solution: [r`$z=0$ מאפס את המכנה. $z=8$ נותן $0$, שאינו מדומה טהור. לכן שתי הנקודות יוצאות.`] },
      { prompt: r`$w=\dfrac{iz}2+1$. המספר $w$ נע על מעגל. מהו מרכזו?`, answer: cx(1, 2, '1+2i'), hints: [r`מה קורה למרכז, $4$, תחת אותה פעולה?`, r`או בודדו את $z$ והציבו ב־$|z-4|=4$.`], solution: [r`$z=\dfrac{2(w-1)}i$, ולכן $\left|\dfrac{2(w-1)-4i}i\right|=4$.`, r`$|2(w-1)-4i|=4\Rightarrow|w-1-2i|=2$. המרכז $1+2i$ והרדיוס $2$.`] },
      { prompt: r`מהו הערך הגדול ביותר של $|w|$?`, answer: num(2 + Math.sqrt(5), r`2+\sqrt{5}`), hints: [r`מרחק המרכז מהראשית ועוד הרדיוס. ודאו שהנקודה אינה אחת מאלה שיצאו.`], solution: [r`$|1+2i|=\sqrt5$, ולכן המקסימום $\sqrt5+2\approx4.24$.`, r`הנקודות שיצאו הן $z=0\to w=1$ ו־$z=8\to w=1+4i$. $|1+4i|=\sqrt{17}\approx4.12$, ולכן זו לא נקודת המקסימום, והערך מתקבל.`] },
    ],
  },
  {
    id: 'complex-46', topic, lesson: 'complex/07-loci', level: 3, title: 'פרבולה במישור גאוס',
    stem: r`נתון המקום הגאומטרי $|z-3|=\text{Re}(z)+3$.`,
    parts: [
      { prompt: r`מהי משוואתו?`, answer: pick(0, r`$y^2=12x$`, r`$y^2=6x$`, r`$x^2=12y$`, r`$(x-3)^2+y^2=9$`), hints: [r`העלו בריבוע: $(x-3)^2+y^2=(x+3)^2$.`], solution: [r`$x^2-6x+9+y^2=x^2+6x+9\Rightarrow y^2=12x$.`, r`פרבולה שמוקדה $(3,0)$ ומדריכה $x=-3$.`] },
      { prompt: r`מצאו את $z$ על המקום הגאומטרי, ברביע הראשון, שעבורו $|z-3|=6$.`, answer: cx(3, 6, '3+6i'), hints: [r`לפי המשוואה הנתונה, $\text{Re}(z)+3=6$.`], solution: [r`$x+3=6\Rightarrow x=3$.`, r`$y^2=36$ ו־$y>0$, ולכן $z=3+6i$.`] },
    ],
  },
  // ---------- lesson 01-algebraic-form: units ----------
  one(1101, 1, 'חזקה אחת', r`חשבו את $i^{27}$.`, cx(0, -1, '-i'), r`מה השארית של $27$ בחלוקה ב־$4$?`, r`$27=4\cdot6+3$, ולכן $i^{27}=i^3=-i$.`),
  one(1102, 1, 'שתי חזקות', r`חשבו את $3i^8-2i^{13}$.`, cx(3, -2, '3-2i'), r`$8$ מתחלק ב־$4$, ולכן $i^8=1$.`, r`$i^8=1$, $i^{13}=i^{12}\cdot i=i$.`, r`$3\cdot1-2\cdot i=3-2i$.`),
  one(1103, 2, 'מעריך שלילי', r`חשבו את $i^{-5}$.`, cx(0, -1, '-i'), r`הוסיפו למעריך כפולה של $4$.`, r`$i^{-5}=i^{-5+8}=i^3=-i$.`),
  one(1104, 2, 'שורשים של שליליים', r`חשבו את $\sqrt{-49}\cdot\sqrt{-4}$.`, num(-14), r`עברו קודם ל־$i$ בכל שורש בנפרד.`, r`$7i\cdot2i=14i^2=-14$.`),
  one(1105, 3, 'מעריך עם פרמטר', r`$n$ הוא מספר טבעי. חשבו את $i^{4n+2}+3i^{8n}$.`, num(2), r`$i^{4n}=(i^4)^n$.`, r`$i^{4n+2}=(i^4)^n\cdot i^2=-1$, ו־$i^{8n}=(i^4)^{2n}=1$.`, r`$-1+3=2$.`),
  one(1106, 3, 'מוצאים את המעריך', r`מהו המספר הטבעי הקטן ביותר $n$, הגדול מ־$50$, שעבורו $i^n=-i$?`, num(51), r`צריך שארית $3$ בחלוקה ב־$4$.`, r`$i^n=-i$ כאשר $n=4k+3$.`, r`$51=4\cdot12+3$, ולכן $n=51$.`),
  one(1151, 1, 'חזקה של i', r`למה שווה $i^{103}$?`, pick(2, '$i$', '$-1$', '$-i$', '$1$'), r`הסתכלו על השארית של $103$ בחלוקה ב־$4$.`, r`$103=4\cdot25+3$, ולכן $i^{103}=i^3=-i$.`),
  one(1152, 1, 'ארבע חזקות עוקבות', r`חשבו את $i^{12}+i^{13}+i^{14}+i^{15}$.`, num(0), r`$i^{12}=1$. מה שלוש החזקות הבאות?`, r`$1+i-1-i=0$.`),
  one(1153, 1, 'חלק מדומה', r`מהו $\text{Im}(5-8i)$?`, num(-8), r`החלק המדומה הוא מספר ממשי, בלי $i$.`, r`$5-8i=5+(-8)i$, ולכן החלק המדומה הוא $-8$.`),
  one(1154, 2, 'שורש, ריבוע וחזקה', r`חשבו את $(\sqrt{-9})^2\cdot i^2$.`, num(9), r`$\sqrt{-9}=3i$.`, r`$(3i)^2=-9$ ו־$i^2=-1$, ולכן המכפלה היא $9$.`),
  one(1201, 1, 'חיסור', r`חשבו את $(5-2i)-(3-7i)$.`, cx(2, 5, '2+5i'), r`המינוס פועל על שני האיברים בסוגריים.`, r`$5-2i-3+7i=2+5i$.`),
  one(1202, 1, 'ריבוע', r`חשבו את $(2-3i)^2$.`, cx(-5, -12, '-5-12i'), r`$(a-b)^2=a^2-2ab+b^2$.`, r`$4-12i+9i^2=4-12i-9=-5-12i$.`),
  one(1203, 2, 'מכפלה של שלושה', r`חשבו את $i(1+2i)(3-i)$.`, cx(-5, 5, '-5+5i'), r`כפלו קודם את שני הסוגריים.`, r`$(1+2i)(3-i)=3-i+6i-2i^2=5+5i$.`, r`$i(5+5i)=5i-5=-5+5i$.`),
  one(1204, 2, 'חזקה שלישית', r`חשבו את $(1+i)^3$.`, cx(-2, 2, '-2+2i'), r`$(1+i)^2=2i$.`, r`$(1+i)^2=1+2i-1=2i$.`, r`$2i(1+i)=2i-2=-2+2i$.`),
  one(1205, 3, 'חזקה רביעית', r`חשבו את $(2-i)^4$.`, cx(-7, -24, '-7-24i'), r`ריבוע של ריבוע.`, r`$(2-i)^2=4-4i-1=3-4i$.`, r`$(3-4i)^2=9-24i-16=-7-24i$.`),
  one(1206, 3, 'הצבה בביטוי', r`חשבו את ערך הביטוי $z^2-4z+20$ עבור $z=2+i$.`, num(15), r`חשבו קודם את $z^2$.`, r`$z^2=3+4i$, $\ -4z=-8-4i$.`, r`$3+4i-8-4i+20=15$.`),
  one(1251, 1, 'מכפלה', r`חשבו את $(3+i)(2-5i)$.`, cx(11, -13, '11-13i'), r`ארבע מכפלות, ו־$-5i^2=5$.`, r`$6-15i+2i-5i^2=11-13i$.`),
  one(1252, 1, 'ריבוע מוכר', r`למה שווה $(1-i)^2$?`, pick(1, '$2$', '$-2i$', '$0$', '$2-2i$'), r`אל תשכחו את האיבר האמצעי.`, r`$1-2i+i^2=1-2i-1=-2i$.`),
  one(1253, 2, 'רק החלק המדומה', r`מהו החלק המדומה של $(4+i)(1+3i)$?`, num(13), r`רק שתיים מארבע המכפלות תורמות לחלק המדומה.`, r`$4\cdot3i+i\cdot1=13i$, ולכן החלק המדומה הוא $13$.`),
  one(1254, 1, 'צירוף', r`נתונים $z=1+4i$ ו־$w=3-i$. חשבו את $z-2w$.`, cx(-5, 6, '-5+6i'), r`$2w=6-2i$.`, r`$1+4i-6+2i=-5+6i$.`),
  one(1301, 1, 'מונה ממשי', r`חשבו את $\dfrac{10}{1+3i}$.`, cx(1, -3, '1-3i'), r`הצמוד של המכנה הוא $1-3i$.`, r`$\dfrac{10(1-3i)}{1+9}=1-3i$.`),
  one(1302, 1, 'חילוק ב־i', r`חשבו את $\dfrac{5+i}{i}$.`, cx(1, -5, '1-5i'), r`$\dfrac1i=-i$.`, r`$-i(5+i)=-5i-i^2=1-5i$.`),
  one(1303, 2, 'תוצאה שאינה שלמה', r`חשבו את $\dfrac{3+4i}{2-i}$.`, cx(0.4, 2.2, r`\frac{2}{5}+\frac{11}{5}i`), r`הכפילו ב־$2+i$. המכנה הוא $5$.`, r`$(3+4i)(2+i)=6+3i+8i-4=2+11i$.`, r`התוצאה: $\dfrac25+\dfrac{11}5i$.`),
  one(1304, 2, 'משוואה עם מקדם מרוכב', r`פתרו: $(2+i)z=5+10i$.`, cx(4, 3, '4+3i'), r`$z=\dfrac{5+10i}{2+i}$.`, r`$z=\dfrac{(5+10i)(2-i)}5=(1+2i)(2-i)$.`, r`$=2-i+4i+2=4+3i$.`),
  one(1305, 3, 'סכום של הופכיים', r`חשבו את $\dfrac1{1+2i}+\dfrac1{1-2i}$.`, num(0.4, r`\frac{2}{5}`), r`המכנה המשותף הוא מכפלה של מספר בצמוד שלו.`, r`$\dfrac{(1-2i)+(1+2i)}{(1+2i)(1-2i)}=\dfrac25$.`),
  one(1306, 3, 'מנה בחזקה גבוהה', r`חשבו את $\left(\dfrac{1+i}{1-i}\right)^{2026}$.`, num(-1), r`פשטו קודם את השבר.`, r`$\dfrac{1+i}{1-i}=\dfrac{(1+i)^2}2=\dfrac{2i}2=i$.`, r`$2026=4\cdot506+2$, ולכן $i^{2026}=-1$.`),
  one(1307, 3, 'נעלם במונה ובמכנה', r`פתרו: $\dfrac{z+1}{z-1}=i$.`, cx(0, -1, '-i'), r`כפלו ב־$z-1$ והעבירו את $z$ לאגף אחד.`, r`$z+1=iz-i\Rightarrow z(1-i)=-1-i$.`, r`$z=-\dfrac{1+i}{1-i}=-i$.`),
  one(1351, 1, 'מנה', r`חשבו את $\dfrac{6-2i}{1+i}$.`, cx(2, -4, '2-4i'), r`הכפילו מונה ומכנה ב־$1-i$.`, r`$\dfrac{(6-2i)(1-i)}2=\dfrac{4-8i}2=2-4i$.`),
  one(1352, 1, 'מספר כפול הצמוד', r`נתון $z=-3+7i$. חשבו את $z\cdot\overline z$.`, num(58), r`$z\overline z=a^2+b^2$.`, r`$9+49=58$.`),
  one(1353, 1, 'במה כופלים?', r`כדי לחשב את $\dfrac3{4-5i}$, במה נכפול?`, pick(3, r`רק את המכנה ב־$4+5i$`, r`מונה ומכנה ב־$4-5i$`, r`מונה ומכנה ב־$-4+5i$`, r`מונה ומכנה ב־$4+5i$`), r`רק הסימן של החלק המדומה מתהפך.`, r`הצמוד של $4-5i$ הוא $4+5i$. כופלים בו גם את המונה, כדי שערך השבר לא ישתנה.`),
  one(1354, 2, 'מכנה מדומה טהור', r`חשבו את $\dfrac{1}{2i}$.`, cx(0, -0.5, r`-\frac{1}{2}i`), r`הכפילו מונה ומכנה ב־$i$.`, r`$\dfrac{i}{2i^2}=-\dfrac12i$.`),
  one(1401, 1, 'שוויון ישיר', r`$x,y$ ממשיים ומתקיים $(x+2)+(y-1)i=5+3i$. מהו $x+y$?`, num(7), r`שתי משוואות: $x+2=5$, $y-1=3$.`, r`$x=3$, $y=4$, ולכן $x+y=7$.`),
  one(1402, 1, 'שתי משוואות', r`$x,y$ ממשיים ומתקיים $(2x-y)+(x+3y)i=1+11i$. מהו $x$?`, num(2), r`$2x-y=1$ וגם $x+3y=11$.`, r`$y=2x-1$, ולכן $x+6x-3=11$ ו־$x=2$ (ואז $y=3$).`),
  one(1403, 2, 'z ועוד פעמיים הצמוד', r`פתרו: $z+2\overline z=9-4i$.`, cx(3, 4, '3+4i'), r`אגף שמאל הוא $3a-bi$.`, r`$a+bi+2a-2bi=3a-bi$.`, r`$3a=9$, $-b=-4$, ולכן $z=3+4i$.`),
  one(1404, 2, 'מדומה טהור', r`עבור איזה $m$ ממשי המספר $(m^2-9)+(m-3)i$ מדומה טהור?`, num(-3), r`החלק הממשי מתאפס, אבל החלק המדומה לא.`, r`$m^2=9$ נותן $m=\pm3$.`, r`עבור $m=3$ גם החלק המדומה מתאפס, ולכן $m=-3$.`),
  one(1405, 3, 'מקדם i לפני z', r`פתרו: $iz+2\overline z=5+i$.`, cx(3, 1, '3+i'), r`$i(a+bi)=-b+ai$.`, r`$-b+ai+2a-2bi=(2a-b)+(a-2b)i$.`, r`$2a-b=5$, $a-2b=1$. מכאן $a=3$, $b=1$.`),
  one(1406, 3, 'מכפלה ממשית', r`עבור איזה $k$ ממשי המכפלה $(k+2i)(3-i)$ ממשית?`, num(6), r`פתחו סוגריים ואספו את המקדם של $i$.`, r`$(3k+2)+(6-k)i$.`, r`$6-k=0\Rightarrow k=6$.`),
  one(1451, 1, 'משווים חלקים', r`$a,b$ ממשיים ומתקיים $(a-1)+4i=3+2bi$. מהו $b$?`, num(2), r`השוו רק את החלקים המדומים.`, r`$4=2b\Rightarrow b=2$.`),
  one(1452, 2, 'סכום והפרש עם הצמוד', r`נתון $z+\overline z=8$ ו־$z-\overline z=6i$. מצאו את $z$.`, cx(4, 3, '4+3i'), r`חברו את שתי המשוואות.`, r`$2z=8+6i\Rightarrow z=4+3i$.`),
  one(1453, 1, 'תמיד ממשי', r`איזה ביטוי ממשי לכל $z$ מרוכב?`, pick(1, r`$z-\overline z$`, r`$z\cdot\overline z$`, r`$iz$`, r`$z^2$`), r`הציבו $z=a+bi$ בכל ביטוי, או נסו $z=1+i$.`, r`$z\overline z=a^2+b^2$ ממשי. עבור $z=1+i$ שלושת האחרים נותנים $2i,\ -1+i,\ 2i$.`),
  one(1454, 1, 'מתי ממשי', r`עבור איזה $m$ ממשי המספר $(m-5)+(m+1)i$ ממשי?`, num(-1), r`איזה חלק צריך להתאפס?`, r`$m+1=0\Rightarrow m=-1$.`),
  one(1501, 1, 'ריבוע ממשי שלילי', r`למשוואה $z^2=-16$ שני פתרונות. מצאו את זה שהחלק המדומה שלו חיובי.`, cx(0, 4, '4i'), r`$(4i)^2=-16$.`, r`$z=\pm4i$, והמבוקש $4i$.`),
  one(1502, 2, 'שלוש משוואות', r`מצאו את הפתרון של $z^2=3+4i$ שהחלק הממשי שלו חיובי.`, cx(2, 1, '2+i'), r`$a^2-b^2=3$, $a^2+b^2=5$.`, r`$a^2=4$, $b^2=1$, ו־$2ab=4>0$.`, r`$z=\pm(2+i)$, והמבוקש $2+i$.`),
  one(1503, 2, 'סימנים הפוכים', r`מצאו את הפתרון של $z^2=21-20i$ שהחלק הממשי שלו חיובי.`, cx(5, -2, '5-2i'), r`$\sqrt{21^2+20^2}=29$.`, r`$a^2=\dfrac{29+21}2=25$, $b^2=4$.`, r`$2ab=-20<0$, ולכן הסימנים הפוכים: $5-2i$.`),
  one(1504, 2, 'שורש של מדומה טהור', r`מצאו את הפתרון של $z^2=8i$ שהחלק הממשי שלו חיובי.`, cx(2, 2, '2+2i'), r`$a^2-b^2=0$ ו־$2ab=8$.`, r`$a^2=b^2$ ו־$ab=4>0$, ולכן $a=b$ ו־$a^2=4$.`, r`$z=2+2i$.`),
  one(1505, 3, 'שורשים לא רציונליים', r`מצאו את הפתרון של $z^2=2+2\sqrt3i$ שהחלק הממשי שלו חיובי.`, cx(s3, 1, r`\sqrt{3}+i`), r`המודול הוא $\sqrt{4+12}=4$.`, r`$a^2=\dfrac{4+2}2=3$, $b^2=1$, והסימנים שווים.`, r`$z=\sqrt3+i$.`),
  one(1506, 3, 'ריבוע מוזז', r`מצאו את הפתרון של $(z-1)^2=-7+24i$ שהחלק הממשי שלו חיובי.`, cx(4, 4, '4+4i'), r`הציבו $u=z-1$ ופתרו קודם עבור $u$.`, r`$a^2-b^2=-7$, $a^2+b^2=25$, ולכן $a^2=9$, $b^2=16$ והסימנים שווים: $u=\pm(3+4i)$.`, r`$z=4+4i$ או $z=-2-4i$. המבוקש: $4+4i$.`),
  one(1551, 2, 'מוצאים שורש', r`מצאו את הפתרון של $z^2=-7-24i$ שהחלק הממשי שלו חיובי.`, cx(3, -4, '3-4i'), r`המודול הוא $25$.`, r`$a^2=9$, $b^2=16$, $2ab<0$, ולכן $3-4i$.`),
  one(1552, 1, 'השורש השני', r`$4-i$ הוא פתרון של $z^2=w$. מהו הפתרון השני?`, cx(-4, 1, '-4+i'), r`$(-z)^2=z^2$.`, r`הפתרונות נגדיים, ולכן השני הוא $-4+i$. שימו לב: זה לא הצמוד.`),
  one(1553, 1, 'המכפלה ab', r`$z=a+bi$ מקיים $z^2=-5-12i$. מהי המכפלה $ab$?`, num(-6), r`החלק המדומה של $z^2$ הוא $2ab$.`, r`$2ab=-12\Rightarrow ab=-6$.`),
  one(1554, 1, 'המשוואה השלישית', r`$z=a+bi$ מקיים $z^2=9-40i$. מהו $a^2+b^2$?`, num(41), r`$a^2+b^2=|z|^2=|z^2|$.`, r`$\sqrt{81+1600}=\sqrt{1681}=41$.`),
  one(1601, 2, 'חילוק ואז ריבוע', r`נתון $z=\dfrac{3+i}{1-i}$. חשבו את $z^2$.`, cx(-3, 4, '-3+4i'), r`פשטו קודם את $z$.`, r`$z=\dfrac{(3+i)(1+i)}2=\dfrac{2+4i}2=1+2i$.`, r`$z^2=1+4i-4=-3+4i$.`),
  one(1602, 2, 'z לפי תכונות', r`נתון $z\overline z=25$, $\ z+\overline z=6$, והחלק המדומה של $z$ שלילי. מצאו את $z$.`, cx(3, -4, '3-4i'), r`$z+\overline z=2a$ ו־$z\overline z=a^2+b^2$.`, r`$a=3$, $b^2=25-9=16$, $b<0$.`, r`$z=3-4i$.`),
  multi(1603, 3, 'סכום ריבועים של z ושל הצמוד', undefined,
    part(r`הוכיחו ש־$z^2+\overline z^2$ ממשי לכל $z$.`, open(r`z^2+\overline z^2=2\,\text{Re}(z^2)`), r`$\overline z^2=\overline{z^2}$.`, r`הצמוד עובר דרך כפל, ולכן $\overline z^2=\overline{z^2}$.`, r`סכום של מספר והצמוד שלו הוא פעמיים החלק הממשי: $z^2+\overline{z^2}=2\,\text{Re}(z^2)$.`),
    part(r`חשבו את $\dfrac{z}{\overline z}+\dfrac{\overline z}{z}$ עבור $z=2+i$.`, num(1.2, r`\frac{6}{5}`), r`מכנה משותף: $z\overline z$.`, r`$\dfrac{z^2+\overline z^2}{z\overline z}=\dfrac{2\,\text{Re}(3+4i)}5=\dfrac65$.`)),
  multi(1604, 4, 'מהשורש אל החזקה', r`$w$ הוא הפתרון של $w^2=-8+6i$ שהחלק הממשי שלו חיובי, ו־$z$ מקיים $z(1-i)=w$.`,
    part(r`מצאו את $w$.`, cx(1, 3, '1+3i'), r`$a^2-b^2=-8$, $a^2+b^2=10$.`, r`$a^2=1$, $b^2=9$, $2ab=6>0$, ולכן $w=1+3i$.`),
    part(r`מצאו את $z$.`, cx(-1, 2, '-1+2i'), r`חלקו את $w$ ב־$1-i$.`, r`$z=\dfrac{(1+3i)(1+i)}2=\dfrac{-2+4i}2=-1+2i$.`),
    part(r`מהו $n$ הטבעי הקטן ביותר שעבורו $\left(\dfrac wz\right)^n$ ממשי?`, num(4), r`$\dfrac wz=1-i$. חשבו ריבוע, ואז ריבוע של ריבוע.`, r`$(1-i)^2=-2i$, $\ (1-i)^3=-2-2i$, $\ (1-i)^4=-4$.`, r`החזקה הראשונה שהיא ממשית היא $n=4$.`),
    part(r`$k$ ממשי ושונה מאפס, ו־$z+\dfrac kz$ ממשי. מצאו את $k$.`, num(5), r`$\dfrac1z=\dfrac{\overline z}{|z|^2}$, ו־$|z|^2=5$.`, r`$z+\dfrac kz=-1+2i+\dfrac{k(-1-2i)}5$.`, r`החלק המדומה: $2-\dfrac{2k}5=0\Rightarrow k=5$.`)),
  one(1651, 2, 'מנה', r`פתרו: $(1+i)z=4-2i$.`, cx(1, -3, '1-3i'), r`בודדו את $z$ והכפילו בצמוד.`, r`$z=\dfrac{(4-2i)(1-i)}2=\dfrac{2-6i}2=1-3i$.`),
  one(1652, 2, 'מנה ממשית', r`עבור איזה $t$ ממשי המנה $\dfrac{t+2i}{1+i}$ ממשית?`, num(2), r`החלק המדומה של $(t+2i)(1-i)$ מתאפס.`, r`$(t+2i)(1-i)=(t+2)+(2-t)i$, ולכן $t=2$.`),
  one(1653, 2, 'חזקה וכפל', r`חשבו את $i^{15}(2-3i)$.`, cx(-3, -2, '-3-2i'), r`$i^{15}=i^3$.`, r`$-i(2-3i)=-2i+3i^2=-3-2i$.`),
  one(1654, 2, 'מודול 1', r`אם $|z|=1$, למה שווה $\dfrac1z$ תמיד?`, pick(2, '$z$', '$-z$', r`$\overline z$`, '$1$'), r`$z\overline z=|z|^2$.`, r`$z\overline z=1$, ולכן $\dfrac1z=\overline z$.`),
  // ---------- lesson 02-gauss-plane: units ----------
  one(2101, 1, 'אמצע קטע', r`הנקודות $3-2i$ ו־$7+6i$ הן קצות קטע. איזה מספר מייצג את אמצעו?`, cx(5, 2, '5+2i'), r`ממוצע של שני המספרים.`, r`$\dfrac{10+4i}2=5+2i$.`),
  one(2102, 1, 'חץ בין נקודות', r`איזה מספר מייצג את הווקטור מהנקודה $2-i$ אל הנקודה $-1+4i$?`, cx(-3, 5, '-3+5i'), r`סוף פחות התחלה.`, r`$(-1+4i)-(2-i)=-3+5i$.`),
  one(2103, 2, 'מקבילית מהראשית', r`$z=3+i$ ו־$w=1+4i$. $O,z,w$ הם קודקודי מקבילית, והקודקוד הרביעי נמצא מול הראשית $O$. מהו?`, cx(4, 5, '4+5i'), r`הקודקוד שמול הראשית הוא הסכום.`, r`$z+w=4+5i$.`),
  one(2104, 2, 'קודקוד רביעי', r`$ABCD$ מקבילית: $A=-1+2i$, $B=3+i$, $C=5+5i$. מצאו את $D$.`, cx(1, 6, '1+6i'), r`$D=A+C-B$.`, r`$D=4+7i-3-i=1+6i$.`),
  one(2105, 2, 'קצה חסר', r`$2+3i$ הוא אמצע הקטע $AB$, ו־$A=-1+5i$. מצאו את $B$.`, cx(5, 1, '5+i'), r`$B=2M-A$.`, r`$B=4+6i+1-5i=5+i$.`),
  one(2106, 3, 'מפגש התיכונים', r`מפגש התיכונים של משולש הוא הממוצע של שלושת קודקודיו. שני קודקודים הם $1+2i$ ו־$4-i$, ומפגש התיכונים הוא $3+i$. מצאו את הקודקוד השלישי.`, cx(4, 2, '4+2i'), r`סכום הקודקודים הוא $3(3+i)$.`, r`$9+3i-(1+2i)-(4-i)=4+2i$.`),
  one(2151, 1, 'באיזה רביע', r`באיזה רביע נמצאת הנקודה $-3+2i$?`, pick(1, 'ראשון', 'שני', 'שלישי', 'רביעי'), r`$a<0$ ו־$b>0$.`, r`שמאלה ולמעלה: הרביע השני.`),
  one(2152, 1, 'אמצע', r`מהו אמצע הקטע שקצותיו $1+i$ ו־$-5+3i$?`, cx(-2, 2, '-2+2i'), r`חברו וחלקו ב־$2$.`, r`$\dfrac{-4+4i}2=-2+2i$.`),
  one(2153, 1, 'משמעות החיסור', r`מה מייצג המספר $z-w$?`, pick(3, r`את אמצע הקטע $zw$`, r`את הווקטור מ־$z$ אל $w$`, r`את המרחק בין $z$ ל־$w$`, r`את הווקטור מ־$w$ אל $z$`), r`בדקו: $w+(z-w)=z$.`, r`אם יוצאים מ־$w$ ומוסיפים $z-w$ מגיעים ל־$z$.`),
  one(2154, 2, 'קודקוד נגדי', r`מרכזו של ריבוע הוא הראשית, ואחד מקודקודיו הוא $2-5i$. מהו הקודקוד שמולו?`, cx(-2, 5, '-2+5i'), r`הראשית היא אמצע האלכסון.`, r`הקודקוד הנגדי הוא $-z=-2+5i$.`),
  one(2201, 1, 'מודול', r`חשבו את $|-5+12i|$.`, num(13), r`$\sqrt{a^2+b^2}$.`, r`$\sqrt{25+144}=13$.`),
  one(2202, 1, 'מרחק', r`מהו המרחק בין $2+3i$ ל־$5-i$?`, num(5), r`חסרו ואז חשבו מודול.`, r`$|(2+3i)-(5-i)|=|-3+4i|=5$.`),
  one(2203, 2, 'היקף משולש', r`מהו היקף המשולש שקודקודיו $1+i,\ 5+4i,\ 1+4i$?`, num(12), r`שתי צלעות מקבילות לצירים.`, r`$|4+3i|=5$, $|{-4}|=4$, $|3i|=3$.`, r`$5+4+3=12$.`),
  one(2204, 2, 'מרחק נתון', r`$z=x+3i$, $x>0$, והמרחק של $z$ מהנקודה $1$ הוא $5$. מהו $x$?`, num(5), r`$(x-1)^2+9=25$.`, r`$x-1=\pm4$, ו־$x>0$ נותן $x=5$.`),
  one(2205, 3, 'סוג המשולש', r`מהו סוג המשולש שקודקודיו $1+i,\ 4+2i,\ 3+5i$?`, pick(1, 'שווה צלעות', 'ישר זווית ושווה שוקיים', 'ישר זווית שאינו שווה שוקיים', 'שווה שוקיים שאינו ישר זווית'), r`חשבו את ריבועי שלוש הצלעות.`, r`$|3+i|^2=10$, $|-1+3i|^2=10$, $|2+4i|^2=20$.`, r`$10+10=20$, ולכן המשולש ישר זווית ושווה שוקיים.`),
  one(2206, 3, 'נקודה על הציר הממשי', r`מצאו את הנקודה על הציר הממשי שמרחקיה מ־$1+3i$ ומ־$5+i$ שווים.`, num(2), r`סמנו את הנקודה ב־$x$ והשוו ריבועי מרחקים.`, r`$(x-1)^2+9=(x-5)^2+1$.`, r`$8x=16\Rightarrow x=2$.`),
  one(2251, 1, 'מרחק בין נקודות', r`חשבו את המרחק בין $1-7i$ ל־$4-3i$.`, num(5), r`ההפרש הוא $-3-4i$.`, r`$\sqrt{9+16}=5$.`),
  one(2252, 1, 'נקודות על הצירים', r`מהו $|6-8i|$?`, num(10), r`החלק המדומה הוא $-8$ וריבועו $64$.`, r`$\sqrt{36+64}=10$.`),
  one(2253, 2, 'הרחוקה ביותר', r`איזו נקודה רחוקה ביותר מהראשית?`, pick(2, r`$4+4i$`, r`$5-2i$`, r`$-6+i$`, r`$-3-5i$`), r`השוו את $a^2+b^2$.`, r`הריבועים: $32,\ 29,\ 37,\ 34$. הגדול הוא $37$.`),
  one(2254, 2, 'מודול של מכפלה', r`נתון $|z|=4$. מהו $|-3iz|$?`, num(12), r`$|zw|=|z||w|$.`, r`$|-3i|\cdot|z|=3\cdot4=12$.`),
  one(2301, 1, 'שיקוף בציר הממשי', r`לאיזה מספר עוברת הנקודה $4-7i$ בשיקוף ביחס לציר הממשי?`, cx(4, 7, '4+7i'), r`זה הצמוד.`, r`$\overline{4-7i}=4+7i$.`),
  one(2302, 1, 'שיקוף בציר המדומה', r`לאיזה מספר עוברת הנקודה $3+2i$ בשיקוף ביחס לציר המדומה?`, cx(-3, 2, '-3+2i'), r`הגובה נשמר, והחלק הממשי מחליף סימן.`, r`$-\overline z=-3+2i$.`),
  one(2303, 2, 'היקף המלבן', r`$z=4+3i$. מהו היקף המרובע שקודקודיו $z,\overline z,-z,-\overline z$?`, num(28), r`זה מלבן שצלעותיו $2a$ ו־$2b$.`, r`הצלעות $8$ ו־$6$, וההיקף $28$.`),
  one(2304, 2, 'שטח עם הצמוד', r`$z=5+2i$. מהו שטח המשולש שקודקודיו $0,\ z,\ \overline z$?`, num(10), r`הבסיס אנכי ואורכו $4$.`, r`$S=\dfrac{4\cdot5}2=10$.`),
  one(2305, 3, 'מהשטח אל z', r`$z$ ברביע הראשון ו־$\text{Re}(z)=3$. שטח המרובע שקודקודיו $z,\overline z,-z,-\overline z$ הוא $48$. מצאו את $z$.`, cx(3, 4, '3+4i'), r`השטח הוא $2a\cdot2b$.`, r`$4\cdot3\cdot b=48\Rightarrow b=4$, ולכן $z=3+4i$.`),
  one(2306, 3, 'משולש שווה צלעות', r`$z$ ברביע הראשון, $|z|=4$, והמשולש שקודקודיו $0,z,\overline z$ שווה צלעות. מצאו את $z$.`, cx(2 * s3, 2, r`2\sqrt{3}+2i`), r`$|z-\overline z|=2b$ שווה גם הוא ל־$4$.`, r`$2b=4\Rightarrow b=2$.`, r`$a^2=16-4=12\Rightarrow a=2\sqrt3$.`),
  one(2351, 1, 'איזה שיקוף', r`מה עושה המעבר מ־$z$ ל־$-\overline z$?`, pick(0, 'שיקוף ביחס לציר המדומה', 'שיקוף ביחס לציר הממשי', 'שיקוף ביחס לראשית', r`סיבוב ב־$90^\circ$`), r`בדקו עם $z=1+2i$.`, r`$-\overline z=-a+bi$: רק החלק הממשי מחליף סימן.`),
  one(2352, 1, 'מרחק מהצמוד', r`$z=-2+5i$. מהו המרחק בין $z$ ל־$\overline z$?`, num(10), r`$z-\overline z=2bi$.`, r`$|10i|=10$.`),
  one(2353, 2, 'סוג המרובע', r`$z$ אינו על הצירים ו־$|\text{Re}(z)|\ne|\text{Im}(z)|$. איזה מרובע יוצרים $z,\overline z,-z,-\overline z$?`, pick(2, 'ריבוע', 'מעוין שאינו ריבוע', 'מלבן שאינו ריבוע', 'דלתון שאינו מעוין'), r`הצלעות מקבילות לצירים.`, r`הצלעות מאונכות זו לזו ואורכיהן $2|a|\ne2|b|$, ולכן זה מלבן שאינו ריבוע.`),
  one(2354, 2, 'מיקום לפי שוויון', r`$z\ne0$ מקיים $\overline z=-z$. היכן נמצאת הנקודה $z$?`, pick(1, 'על הציר הממשי', 'על הציר המדומה', r`על הישר $y=x$`, 'אין נקודה כזאת'), r`הציבו $z=a+bi$.`, r`$a-bi=-a-bi\Rightarrow a=0$, ולכן $z$ על הציר המדומה.`),
  one(2401, 1, 'צלע על הציר', r`מהו שטח המשולש שקודקודיו $0,\ 4,\ 3+5i$?`, num(10), r`הבסיס על הציר הממשי.`, r`$S=\dfrac{4\cdot5}2=10$.`),
  one(2402, 1, 'הנוסחה', r`מהו שטח המשולש שקודקודיו $0,\ 2+3i,\ -1+4i$?`, num(5.5, r`\frac{11}{2}`), r`$\frac12|a_1b_2-a_2b_1|$.`, r`$\frac12|2\cdot4-(-1)\cdot3|=\frac{11}2$.`),
  one(2403, 2, 'פרמטר מתוך שטח', r`$k>0$, ושטח המשולש שקודקודיו $0,\ 3+ki,\ 5-i$ הוא $9$. מצאו את $k$.`, num(3), r`$\frac12|-3-5k|=9$.`, r`$3+5k=18\Rightarrow k=3$.`),
  one(2404, 3, 'נקודות על ישר אחד', r`עבור איזה $t$ ממשי הנקודות $1+2i,\ 3+5i,\ 7+ti$ נמצאות על ישר אחד?`, num(11), r`שטח המשולש צריך להתאפס.`, r`ההפרשים מהנקודה הראשונה: $2+3i$ ו־$6+(t-2)i$.`, r`$2(t-2)-18=0\Rightarrow t=11$.`),
  one(2405, 3, 'שטח מרובע', r`מהו שטח המרובע שקודקודיו, לפי הסדר, $0,\ 6+i,\ 5+5i,\ 1+4i$?`, num(20), r`חלקו באלכסון מהראשית לשני משולשים.`, r`$\frac12|6\cdot5-5\cdot1|=12.5$.`, r`$\frac12|5\cdot4-1\cdot5|=7.5$. הסכום: $20$.`),
  one(2451, 1, 'משולש פשוט', r`מהו שטח המשולש שקודקודיו $0,\ 3,\ 3+4i$?`, num(6), r`יש זווית ישרה בקודקוד $3$.`, r`$\dfrac{3\cdot4}2=6$.`),
  one(2452, 1, 'שלוש נקודות', r`מה אפשר לומר על הנקודות $0,\ 1+i,\ 2+2i$?`, pick(1, 'הן קודקודי משולש ישר זווית', 'הן על ישר אחד', r`הן קודקודי משולש ששטחו $2$`, 'הן במרחקים שונים זו מזו ואינן על ישר'), r`חשבו $a_1b_2-a_2b_1$.`, r`$1\cdot2-2\cdot1=0$, ולכן השטח $0$ והנקודות על ישר אחד.`),
  one(2453, 1, 'משולש מהראשית', r`מהו שטח המשולש שקודקודיו $0,\ 2+i,\ 1+3i$?`, num(2.5, r`\frac{5}{2}`), r`$\frac12|2\cdot3-1\cdot1|$.`, r`$\frac12\cdot5=\frac52$.`),
  one(2454, 2, 'מקבילית ומשולש', r`שטח המשולש $O,z_1,z_2$ הוא $7$. מהו שטח המקבילית $O,\ z_1,\ z_1+z_2,\ z_2$?`, num(14), r`האלכסון מחלק מקבילית לשני משולשים חופפים.`, r`$2\cdot7=14$.`),
  one(2501, 1, 'נגד כיוון השעון', r`מסובבים את $3-2i$ ב־$90^\circ$ נגד כיוון השעון סביב הראשית. לאן מגיעים?`, cx(2, 3, '2+3i'), r`כפלו ב־$i$.`, r`$i(3-2i)=3i+2=2+3i$.`),
  one(2502, 1, 'עם כיוון השעון', r`מסובבים את $1+5i$ ב־$90^\circ$ **עם** כיוון השעון סביב הראשית. לאן מגיעים?`, cx(5, -1, '5-i'), r`כפלו ב־$-i$.`, r`$-i(1+5i)=-i+5=5-i$.`),
  one(2503, 2, 'השלמת ריבוע', r`$ABCD$ ריבוע שקודקודיו מסומנים נגד כיוון השעון. $A=1+i$, $B=4+2i$. מצאו את $C$.`, cx(3, 5, '3+5i'), r`$\overrightarrow{BC}$ הוא $\overrightarrow{AB}$ אחרי סיבוב של $90^\circ$.`, r`$i(B-A)=i(3+i)=-1+3i$.`, r`$C=4+2i-1+3i=3+5i$.`),
  one(2504, 2, 'חצי סיבוב', r`מסובבים את $2+6i$ ב־$180^\circ$ סביב הנקודה $1+2i$. לאן מגיעים?`, cx(0, -2, '-2i'), r`כפל ב־$i$ פעמיים הוא כפל ב־$-1$.`, r`החץ מהמרכז: $1+4i$. אחרי חצי סיבוב: $-1-4i$.`, r`$1+2i-1-4i=-2i$.`),
  one(2505, 3, 'משולש ישר זווית ושווה שוקיים', r`$ABC$ משולש שווה שוקיים שהזווית הישרה שלו בקודקוד $C=2+i$. נתון $A=6+2i$, והחלק המדומה של $B$ חיובי. מצאו את $B$.`, cx(1, 5, '1+5i'), [r`$B=C\pm i(A-C)$.`, r`מצאו את שתי האפשרויות ובחרו.`], r`$A-C=4+i$, ולכן $i(A-C)=-1+4i$.`, r`$B=1+5i$ או $B=3-3i$. המבוקש: $1+5i$.`),
  one(2506, 3, 'פרמטר לזווית ישרה', r`$A=4+2i$, $B=1+i$, $C=t+7i$. עבור איזה $t$ ממשי הזווית $ABC$ ישרה?`, num(-1), r`$C-B$ הוא כפולה ממשית של $i(A-B)$.`, r`$A-B=3+i$, $\ i(A-B)=-1+3i$, $\ C-B=(t-1)+6i$.`, r`הכפולה היא $2$: $t-1=-2\Rightarrow t=-1$.`),
  one(2551, 1, 'מרביע לרביע', r`$z$ ברביע הראשון. באיזה רביע נמצא $iz$?`, pick(1, 'ראשון', 'שני', 'שלישי', 'רביעי'), r`כפל ב־$i$ מוסיף $90^\circ$ לכיוון.`, r`כיוון בין $0^\circ$ ל־$90^\circ$ עובר לכיוון בין $90^\circ$ ל־$180^\circ$: רביע שני.`),
  one(2552, 1, 'נקודה על הציר', r`לאן עוברת הנקודה $4i$ בסיבוב של $90^\circ$ נגד כיוון השעון סביב הראשית?`, num(-4), r`$i\cdot4i$.`, r`$4i^2=-4$.`),
  one(2553, 2, 'שלושה רבעי סיבוב', r`מסובבים את $2-3i$ ב־$270^\circ$ נגד כיוון השעון סביב הראשית. לאן מגיעים?`, cx(-3, -2, '-3-2i'), r`$i^3=-i$.`, r`$-i(2-3i)=-2i+3i^2=-3-2i$.`),
  one(2554, 2, 'שטח עם iz', r`$|z|=6$. מהו שטח המשולש שקודקודיו $0,\ z,\ iz$?`, num(18), r`הזווית בראשית ישרה.`, r`$\dfrac{6\cdot6}2=18$.`),
  one(2601, 2, 'קודקוד לפי זווית ישרה', r`המשולש שקודקודיו $0,\ 4+2i,\ z$ ישר זווית ושווה שוקיים, הזווית הישרה בראשית ו־$z$ ברביע השני. מצאו את $z$.`, cx(-2, 4, '-2+4i'), r`$z=\pm i(4+2i)$.`, r`$i(4+2i)=-2+4i$ ברביע השני. האפשרות השנייה, $2-4i$, ברביע הרביעי.`),
  multi(2602, 3, 'קטע אמצעים', r`$A,B,C$ הן שלוש נקודות במישור גאוס. $M$ אמצע $AB$ ו־$N$ אמצע $AC$.`,
    part(r`הוכיחו ש־$MN$ מקביל ל־$BC$ ושווה למחציתו.`, open(r`N-M=\tfrac12(C-B)`), r`רשמו את $M$ ואת $N$ כממוצעים וחסרו.`, r`$N-M=\dfrac{A+C}2-\dfrac{A+B}2=\dfrac{C-B}2$.`, r`$N-M$ הוא מכפלה של $C-B$ במספר ממשי חיובי $\frac12$. לכן הכיוון זהה והאורך חצי.`),
    part(r`מהו האורך של $MN$ כאשר $B=6+2i$ ו־$C=4+8i$?`, num(Math.sqrt(10), r`\sqrt{10}`), r`אין צורך ב־$A$.`, r`$\frac12|C-B|=\frac12|-2+6i|=\frac12\sqrt{40}=\sqrt{10}$.`)),
  multi(2603, 4, 'ריבוע שלם', r`$ABCD$ ריבוע שקודקודיו מסומנים נגד כיוון השעון, $A=1+2i$ ו־$B=5+4i$.`,
    part(r`מצאו את $D$.`, cx(-1, 6, '-1+6i'), r`$D=A+i(B-A)$.`, r`$i(4+2i)=-2+4i$, ולכן $D=-1+6i$.`),
    part(r`מצאו את מרכז הריבוע.`, cx(2, 5, '2+5i'), r`אמצע האלכסון $BD$.`, r`$\dfrac{(5+4i)+(-1+6i)}2=2+5i$.`),
    part(r`מהו שטח המשולש $OBD$, כאשר $O$ הראשית?`, num(17), r`נוסחת השטח עם קודקוד בראשית.`, r`$\frac12|5\cdot6-(-1)\cdot4|=17$.`),
    part(r`מסובבים את כל הריבוע ב־$90^\circ$ נגד כיוון השעון סביב הראשית. לאן עובר מרכזו?`, cx(-5, 2, '-5+2i'), r`כל הנקודות נכפלות ב־$i$, גם המרכז.`, r`$i(2+5i)=-5+2i$.`)),
  multi(2604, 4, 'שני ריבועים על צלעות', r`$O$ היא הראשית, והמשולש $Oab$ מסומן נגד כיוון השעון. בונים עליו מבחוץ שני ריבועים, אחד על הצלע $Oa$ ואחד על הצלע $Ob$. $p$ הוא הקודקוד של הריבוע הראשון שסמוך ל־$O$ ושונה מ־$a$, ו־$q$ הוא הקודקוד של הריבוע השני שסמוך ל־$O$ ושונה מ־$b$. לכן $p=-ia$ ו־$q=ib$.`,
    part(r`עבור $a=4$ ו־$b=2+3i$ מצאו את $q$.`, cx(-3, 2, '-3+2i'), r`כפלו את $b$ ב־$i$.`, r`$q=i(2+3i)=-3+2i$.`),
    part(r`עבור אותם מספרים, מהו אורך הקטע $pb$?`, num(Math.sqrt(53), r`\sqrt{53}`), r`$p=-4i$.`, r`$|b-p|=|2+3i+4i|=|2+7i|=\sqrt{53}$.`),
    part(r`הוכיחו שלכל $a,b$ הקטעים $pb$ ו־$aq$ שווים ומאונכים.`, open(r`q-a=i(b-p)`), r`רשמו את החץ מ־$p$ אל $b$ ואת החץ מ־$a$ אל $q$. כפלו את הראשון ב־$i$.`, r`$b-p=b+ia$, $\ q-a=ib-a$.`, r`$i(b-p)=ib+i^2a=ib-a=q-a$.`, r`החץ $aq$ מתקבל מהחץ $pb$ בסיבוב של $90^\circ$. לכן הם שווים ומאונכים.`)),
  one(2651, 2, 'ריבוע על z', r`$z=2+i$. מהו שטח הריבוע שקודקודיו $0,\ z,\ z+iz,\ iz$?`, num(5), r`הצלע היא $|z|$.`, r`$|z|^2=4+1=5$.`),
  one(2652, 2, 'מלבן', r`$0,\ 3+i,\ w,\ -2+6i$ הם קודקודי מלבן, לפי הסדר. מהו $w$?`, cx(1, 7, '1+7i'), r`הקודקוד שמול הראשית הוא הסכום.`, r`$3+i-2+6i=1+7i$.`),
  one(2653, 2, 'מנה מדומה', r`$A,B,C$ נקודות שונות ומתקיים $C-B=2i(A-B)$. מהי הזווית $ABC$?`, pick(2, r`$45^\circ$`, r`$60^\circ$`, r`$90^\circ$`, r`$180^\circ$`), r`מה עושה כפל ב־$i$? ומה עושה כפל ב־$2$?`, r`כפל ב־$2$ מאריך וכפל ב־$i$ מסובב ב־$90^\circ$, ולכן הזווית ישרה.`),
  one(2654, 2, 'שני מודולים שווים', r`$|z|=|w|$, והנקודות $0,z,w$ אינן על ישר אחד ואינן יוצרות זווית ישרה בראשית. איזה מרובע הוא $0,\ z,\ z+w,\ w$?`, pick(0, 'מעוין שאינו ריבוע', 'מלבן שאינו ריבוע', 'ריבוע', 'טרפז שאינו מקבילית'), r`זו מקבילית. מה אורכי הצלעות הסמוכות?`, r`מקבילית ששתי צלעות סמוכות בה שוות היא מעוין. הזווית אינה ישרה, ולכן אינו ריבוע.`),
  // ---------- new ----------
];
/** Order on the page: by unit, then rising level. */
const key = (e: Exercise) => `${e.unit ?? e.lesson}|${e.use === 'quiz' ? 1 : 0}${e.level}`;
export default [...items].sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0));
