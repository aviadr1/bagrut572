import type { Exercise } from '../types';
const r = String.raw;
const A = { circle: 'analytic/01-line-and-circle', parabola: 'analytic/02-parabola', ellipse: 'analytic/03-ellipse', hyperbola: 'analytic/04-hyperbola', loci: 'analytic/05-loci' };

const exercises: Exercise[] = [
  // ---------- 1. line and circle ----------
  {
    id: 'analytic-01', topic: 'analytic', lesson: A.circle, level: 1, title: 'ישר דרך שתי נקודות',
    stem: r`ישר עובר בנקודות $A(1,2)$ ו־$B(4,11)$.`,
    parts: [
      { prompt: r`מצאו את שיפוע הישר.`, answer: { kind: 'number', value: 3, display: '3' }, solution: [r`$m=\frac{11-2}{4-1}=3$.`] },
      { prompt: r`מצאו את שיעור ה־$y$ של נקודת החיתוך עם ציר $y$.`, answer: { kind: 'number', value: -1, display: '-1' },
        solution: [r`$y-2=3(x-1)$, כלומר $y=3x-1$. עבור $x=0$: $y=-1$.`] },
    ],
  },
  {
    id: 'analytic-02', topic: 'analytic', lesson: A.circle, level: 1, title: 'מרכז ורדיוס',
    stem: r`נתון המעגל $x^2+y^2-6x+4y-12=0$.`,
    parts: [
      { prompt: r`מצאו את רדיוס המעגל.`, answer: { kind: 'number', value: 5, display: '5' },
        hints: [r`השלימו לריבוע: $x^2-6x=(x-3)^2-9$.`],
        solution: [r`$(x-3)^2-9+(y+2)^2-4-12=0$.`, r`$(x-3)^2+(y+2)^2=25$, ולכן $R=5$ והמרכז $(3,-2)$.`] },
      { prompt: r`היכן נמצאת הנקודה $(6,1)$?`,
        answer: { kind: 'choice', options: ['על המעגל', 'בתוך המעגל', 'מחוץ למעגל'], correct: 1 },
        solution: [r`המרחק בריבוע מהמרכז: $3^2+3^2=18<25$, ולכן הנקודה בתוך המעגל.`] },
    ],
  },
  {
    id: 'analytic-03', topic: 'analytic', lesson: A.circle, level: 2, title: 'מרחק נקודה מישר',
    parts: [
      { prompt: r`חשבו את המרחק של $P(2,5)$ מהישר $3x-4y+4=0$.`, answer: { kind: 'number', value: 2, display: '2' },
        solution: [r`$d=\frac{|3\cdot2-4\cdot5+4|}{\sqrt{3^2+4^2}}=\frac{10}{5}=2$.`] },
      { prompt: r`מצאו את $c>4$ שעבורו המרחק בין הישרים $3x-4y+4=0$ ו־$3x-4y+c=0$ הוא $3$.`, answer: { kind: 'number', value: 19, display: '19' },
        hints: [r`בחרו נקודה על הישר הראשון, למשל $(0,1)$.`],
        solution: [r`המרחק של $(0,1)$ מהישר השני: $\frac{|-4+c|}{5}=3$.`, r`$|c-4|=15$. נתון $c>4$, ולכן $c=19$.`] },
    ],
  },
  {
    id: 'analytic-04', topic: 'analytic', lesson: A.circle, level: 2, title: 'משיק בנקודה על המעגל',
    stem: r`הנקודה $T(4,6)$ נמצאת על המעגל $(x-1)^2+(y-2)^2=25$.`,
    parts: [
      { prompt: r`מצאו את שיפוע המשיק למעגל בנקודה $T$.`, answer: { kind: 'number', value: -0.75, display: r`-\frac{3}{4}` },
        hints: [r`המשיק מאונך לרדיוס לנקודת ההשקה.`],
        solution: [r`שיפוע הרדיוס: $\frac{6-2}{4-1}=\frac{4}{3}$. שיפוע המשיק: $-\frac{3}{4}$.`] },
      { prompt: r`המשיק חותך את ציר $y$ בנקודה $(0,b)$. מצאו את $b$.`, answer: { kind: 'number', value: 9, display: '9' },
        solution: [r`$y-6=-\frac{3}{4}(x-4)$. עבור $x=0$: $y=9$.`] },
    ],
  },
  {
    id: 'analytic-05', topic: 'analytic', lesson: A.circle, level: 2, title: 'מעגל דרך שלוש נקודות',
    stem: r`מעגל עובר בנקודות $A(1,1)$, $B(9,1)$, $C(1,7)$.`,
    parts: [
      { prompt: r`מצאו את שיעור ה־$x$ של מרכז המעגל.`, answer: { kind: 'number', value: 5, display: '5' },
        hints: [r`המרכז נמצא על האנכים האמצעיים של $AB$ ושל $AC$. מה מיוחד בזווית $A$?`],
        solution: [r`$AB$ אופקי, והאנך האמצעי שלו הוא $x=5$. $AC$ אנכי, והאנך האמצעי שלו הוא $y=4$.`, r`המרכז $(5,4)$. זהו גם אמצע $BC$, כי $\angle A=90^\circ$ ו־$BC$ קוטר.`] },
      { prompt: r`מצאו את הרדיוס.`, answer: { kind: 'number', value: 5, display: '5' }, solution: [r`$R=\sqrt{(5-1)^2+(4-1)^2}=5$.`] },
    ],
  },
  {
    id: 'analytic-06', topic: 'analytic', lesson: A.circle, level: 3, title: 'משיקים מנקודה מחוץ למעגל',
    stem: r`מהנקודה $P(0,10)$ מעבירים שני משיקים למעגל $x^2+y^2=20$.`,
    parts: [
      { prompt: r`מצאו את השיפוע החיובי מבין שיפועי המשיקים.`, answer: { kind: 'number', value: 2, display: '2' },
        hints: [r`המרחק של מרכז המעגל מהישר $y=mx+10$ שווה לרדיוס.`],
        solution: [r`$\frac{|10|}{\sqrt{1+m^2}}=\sqrt{20}$, ולכן $1+m^2=5$ ו־$m=\pm2$.`] },
      { prompt: r`חשבו את אורך הקטע מ־$P$ לנקודת ההשקה.`, answer: { kind: 'number', value: 4 * Math.sqrt(5), tol: 0.01, display: r`4\sqrt{5}` },
        solution: [r`משולש ישר זווית עם המרכז: $\sqrt{10^2-20}=\sqrt{80}=4\sqrt5\approx8.94$.`] },
    ],
  },
  {
    id: 'analytic-07', topic: 'analytic', lesson: A.circle, level: 3, title: 'מעגל שמשיק לשני הצירים',
    parts: [
      { prompt: r`שני מעגלים משיקים לשני הצירים ועוברים בנקודה $(2,1)$. מצאו את הרדיוס של המעגל הגדול.`, answer: { kind: 'number', value: 5, display: '5' },
        hints: [r`המרכז ברביע הראשון ובמרחק $R$ משני הצירים: $(R,R)$.`],
        solution: [r`$(2-R)^2+(1-R)^2=R^2$, כלומר $R^2-6R+5=0$.`, r`$R=1$ או $R=5$. המעגל הגדול: $R=5$.`] },
    ],
  },
  {
    id: 'analytic-08', topic: 'analytic', lesson: A.circle, level: 3, title: 'אורך מיתר',
    stem: r`הישר $y=x+1$ חותך את המעגל $(x-3)^2+y^2=25$ בנקודות $A$ ו־$B$.`,
    parts: [
      { prompt: r`חשבו את המרחק של מרכז המעגל מהישר.`, answer: { kind: 'number', value: 2 * Math.SQRT2, tol: 0.01, display: r`2\sqrt{2}` },
        solution: [r`$x-y+1=0$, המרכז $(3,0)$: $d=\frac{|3+1|}{\sqrt2}=2\sqrt2\approx2.83$.`] },
      { prompt: r`חשבו את אורך המיתר $AB$.`, answer: { kind: 'number', value: 2 * Math.sqrt(17), tol: 0.01, display: r`2\sqrt{17}` },
        hints: [r`האנך מהמרכז למיתר חוצה אותו.`],
        solution: [r`חצי מיתר: $\sqrt{25-8}=\sqrt{17}$. לכן $AB=2\sqrt{17}\approx8.25$.`] },
    ],
  },
  {
    id: 'analytic-09', topic: 'analytic', lesson: A.circle, level: 4, title: 'שני משיקים והמרובע ביניהם',
    stem: r`מרכז המעגל $M$ נמצא על הישר $y=x-1$. המעגל עובר בראשית $O$ ובנקודה $B(1,7)$.`,
    parts: [
      { prompt: r`מצאו את רדיוס המעגל.`, answer: { kind: 'number', value: 5, display: '5' },
        hints: [r`סמנו $M(a,a-1)$ והשוו את $MO$ ל־$MB$.`],
        solution: [r`$a^2+(a-1)^2=(a-1)^2+(a-8)^2$, ולכן $a^2=(a-8)^2$ ו־$a=4$.`, r`$M(4,3)$ ו־$R=\sqrt{16+9}=5$.`] },
      { prompt: r`המשיק למעגל בנקודה $B$ חותך את ציר $y$ בנקודה $(0,b)$. מצאו את $b$.`, answer: { kind: 'number', value: 6.25, display: r`\frac{25}{4}` },
        solution: [r`שיפוע $MB$: $\frac{7-3}{1-4}=-\frac{4}{3}$. שיפוע המשיק: $\frac{3}{4}$.`, r`$y-7=\frac{3}{4}(x-1)$, ולכן $b=7-\frac{3}{4}=\frac{25}{4}$.`] },
      { prompt: r`המשיקים בנקודות $O$ ו־$B$ נחתכים בנקודה $T$. מצאו את שיעור ה־$x$ של $T$.`, answer: { kind: 'number', value: -3, display: '-3' },
        solution: [r`שיפוע $MO$ הוא $\frac{3}{4}$, ולכן המשיק ב־$O$: $y=-\frac{4}{3}x$.`, r`$-\frac{4}{3}x=\frac{3}{4}x+\frac{25}{4}$, כלומר $-\frac{25}{12}x=\frac{25}{4}$ ו־$x=-3$. $T(-3,4)$.`] },
      { prompt: r`חשבו את שטח המרובע $TBMO$.`, answer: { kind: 'number', value: 25, display: '25' },
        hints: [r`מהי הזווית בין שני המשיקים?`],
        solution: [r`מכפלת שיפועי המשיקים היא $-1$, ולכן $\angle T=90^\circ$. גם הזוויות ב־$O$ וב־$B$ ישרות, ולכן $TBMO$ מלבן.`, r`$MO=MB=5$, ולכן זהו ריבוע ששטחו $25$.`] },
    ],
  },
  // ---------- 2. parabola ----------
  {
    id: 'analytic-10', topic: 'analytic', lesson: A.parabola, level: 1, title: 'מוקד ומדריך',
    stem: r`נתונה הפרבולה $y^2=12x$.`,
    parts: [
      { prompt: r`מצאו את שיעור ה־$x$ של המוקד.`, answer: { kind: 'number', value: 3, display: '3' },
        solution: [r`$2p=12$, ולכן $p=6$ והמוקד $F\left(\frac{p}{2},0\right)=(3,0)$.`] },
      { prompt: r`משוואת המדריך היא $x=k$. מצאו את $k$.`, answer: { kind: 'number', value: -3, display: '-3' }, solution: [r`$x=-\frac{p}{2}=-3$.`] },
    ],
  },
  {
    id: 'analytic-11', topic: 'analytic', lesson: A.parabola, level: 1, title: 'פרבולה דרך נקודה',
    parts: [
      { prompt: r`הפרבולה $y^2=2px$ עוברת בנקודה $(3,6)$. מצאו את $p$.`, answer: { kind: 'number', value: 6, display: '6' },
        solution: [r`$36=2p\cdot3$, ולכן $p=6$.`] },
    ],
  },
  {
    id: 'analytic-12', topic: 'analytic', lesson: A.parabola, level: 2, title: 'משיק בנקודה על הפרבולה',
    stem: r`הנקודה $P(4,4)$ נמצאת על הפרבולה $y^2=4x$.`,
    parts: [
      { prompt: r`מצאו את שיפוע המשיק לפרבולה ב־$P$.`, answer: { kind: 'number', value: 0.5, display: r`\frac{1}{2}` },
        hints: [r`משוואת המשיק: $yy_0=p(x+x_0)$. כאן $p=2$.`],
        solution: [r`$4y=2(x+4)$, כלומר $y=\frac{1}{2}x+2$. השיפוע הוא $\frac{1}{2}$.`] },
      { prompt: r`מצאו את שיעור ה־$x$ של נקודת החיתוך של המשיק עם ציר $x$.`, answer: { kind: 'number', value: -4, display: '-4' },
        solution: [r`$0=\frac{1}{2}x+2$, ולכן $x=-4$. זה תמיד הנגדי של $x_0$.`] },
    ],
  },
  {
    id: 'analytic-13', topic: 'analytic', lesson: A.parabola, level: 2, title: 'מרחק מהמוקד',
    stem: r`הנקודה $P$ ברביע הראשון על הפרבולה $y^2=8x$. מרחקה מהמוקד הוא $10$.`,
    parts: [
      { prompt: r`מצאו את שיעור ה־$x$ של $P$.`, answer: { kind: 'number', value: 8, display: '8' },
        hints: [r`המרחק מהמוקד שווה למרחק מהמדריך.`],
        solution: [r`$p=4$, המדריך $x=-2$. המרחק של $P$ ממנו הוא $x+2=10$, ולכן $x=8$.`] },
      { prompt: r`מצאו את שיעור ה־$y$ של $P$.`, answer: { kind: 'number', value: 8, display: '8' }, solution: [r`$y^2=64$ והנקודה ברביע הראשון, ולכן $y=8$.`] },
    ],
  },
  {
    id: 'analytic-14', topic: 'analytic', lesson: A.parabola, level: 3, title: 'מיתר דרך המוקד',
    stem: r`ישר ששיפועו $1$ עובר במוקד הפרבולה $y^2=4x$ וחותך אותה בנקודות $A$ ו־$B$.`,
    parts: [
      { prompt: r`חשבו את $x_A+x_B$.`, answer: { kind: 'number', value: 6, display: '6' },
        hints: [r`הציבו $y=x-1$ והשתמשו בנוסחאות וייטה.`],
        solution: [r`$(x-1)^2=4x$, כלומר $x^2-6x+1=0$, ולכן $x_A+x_B=6$.`] },
      { prompt: r`חשבו את אורך $AB$ בלי למצוא את הנקודות.`, answer: { kind: 'number', value: 8, display: '8' },
        hints: [r`$AB=AF+FB$, וכל אחד מהם שווה למרחק מהמדריך.`],
        solution: [r`$AF=x_A+1$, $BF=x_B+1$.`, r`$AB=x_A+x_B+2=8$.`] },
    ],
  },
  {
    id: 'analytic-15', topic: 'analytic', lesson: A.parabola, level: 3, title: 'משיק בשיפוע נתון',
    stem: r`הישר $y=2x+m$ משיק לפרבולה $y^2=16x$.`,
    parts: [
      { prompt: r`מצאו את $m$.`, answer: { kind: 'number', value: 2, display: '2' },
        hints: [r`למשוואה הריבועית שמתקבלת יש פתרון יחיד.`],
        solution: [r`$(2x+m)^2=16x$, כלומר $4x^2+(4m-16)x+m^2=0$.`, r`$\Delta=(4m-16)^2-16m^2=256-128m=0$, ולכן $m=2$.`] },
      { prompt: r`מצאו את שיעור ה־$y$ של נקודת ההשקה.`, answer: { kind: 'number', value: 4, display: '4' },
        solution: [r`$4x^2-8x+4=0$, ולכן $x=1$ ו־$y=2\cdot1+2=4$.`] },
    ],
  },
  {
    id: 'analytic-16', topic: 'analytic', lesson: A.parabola, level: 3, title: 'משולש המשיק והמוקד',
    stem: r`הנקודה $P(9,12)$ על הפרבולה $y^2=16x$, ו־$F$ הוא מוקד הפרבולה. המשיק ב־$P$ חותך את ציר $x$ בנקודה $T$.`,
    parts: [
      { prompt: r`חשבו את $FP$.`, answer: { kind: 'number', value: 13, display: '13' }, solution: [r`$p=8$, המדריך $x=-4$, ולכן $FP=9+4=13$.`] },
      { prompt: r`הוכיחו ש־$FT=FP$.`, answer: { kind: 'open', display: r`FT=4-(-9)=13=FP` },
        solution: [r`המשיק: $12y=8(x+9)$. עבור $y=0$ מתקבל $x=-9$, כלומר $T(-9,0)$.`, r`$F(4,0)$, ולכן $FT=13=FP$. המשולש $FPT$ שווה שוקיים.`] },
      { prompt: r`חשבו את שטח המשולש $FPT$.`, answer: { kind: 'number', value: 78, display: '78' }, solution: [r`הבסיס $FT=13$ על ציר $x$ והגובה הוא $y_P=12$. $S=\frac{13\cdot12}{2}=78$.`] },
    ],
  },
  {
    id: 'analytic-17', topic: 'analytic', lesson: A.parabola, level: 4, title: 'משולש שווה צלעות בפרבולה',
    stem: r`הנקודות $A$ (ברביע הראשון) ו־$B$ (ברביע הרביעי) נמצאות על הפרבולה $y^2=2px$, $p>0$. המשולש $OAB$ שווה צלעות ($O$ ראשית הצירים), ושטחו $48\sqrt3$.`,
    parts: [
      { prompt: r`מצאו את $p$.`, answer: { kind: 'number', value: 2, display: '2' },
        hints: [r`מסימטריה, הזווית בין $OA$ לציר $x$ היא $30^\circ$.`, r`$\frac{a^2\sqrt3}{4}=48\sqrt3$.`],
        solution: [r`$\frac{a^2\sqrt3}{4}=48\sqrt3$, ולכן $a^2=192$ ו־$a=8\sqrt3$.`, r`$AB$ מאונך לציר $x$, ולכן $y_A=\frac{a}{2}=4\sqrt3$ ו־$x_A=a\cos30^\circ=12$.`, r`$(4\sqrt3)^2=2p\cdot12$, כלומר $48=24p$ ו־$p=2$.`] },
      { prompt: r`מעגל שמרכזו במוקד הפרבולה משיק למדריך. מצאו את שיעור ה־$x$ של נקודות החיתוך שלו עם הפרבולה.`, answer: { kind: 'number', value: 1, display: '1' },
        hints: [r`מהו רדיוס המעגל? מהו המרחק של נקודה על הפרבולה מהמוקד?`],
        solution: [r`$F(1,0)$, המדריך $x=-1$, ולכן $R=2$.`, r`לנקודת חיתוך מתקיים $x+1=2$, ולכן $x=1$. הנקודות: $(1,\pm2)$.`] },
      { prompt: r`המשיקים לפרבולה ב־$A$ וב־$B$ נחתכים בנקודה $T$. חשבו את שטח המשולש $TAB$.`, answer: { kind: 'number', value: 96 * Math.sqrt(3), tol: 0.1, display: r`96\sqrt{3}` },
        solution: [r`המשיק ב־$A(12,4\sqrt3)$: $4\sqrt3\,y=2(x+12)$. מסימטריה $T$ על ציר $x$: $T(-12,0)$.`, r`$S=\frac{8\sqrt3\cdot24}{2}=96\sqrt3\approx166.3$.`] },
      { prompt: r`חשבו את $\angle ATB$ במעלות (דייקו לעשירית המעלה).`, answer: { kind: 'number', value: 32.2042, tol: 0.1, display: r`32.2^\circ` },
        solution: [r`שיפוע $TA$: $\frac{4\sqrt3}{24}=\frac{\sqrt3}{6}$, והזווית שלו עם ציר $x$ היא $16.1^\circ$.`, r`מסימטריה $\angle ATB=2\cdot16.1^\circ=32.2^\circ$.`] },
    ],
  },
  // ---------- 3. ellipse ----------
  {
    id: 'analytic-18', topic: 'analytic', lesson: A.ellipse, level: 1, title: 'לקרוא אליפסה',
    stem: r`נתונה האליפסה $\frac{x^2}{25}+\frac{y^2}{9}=1$.`,
    parts: [
      { prompt: r`מצאו את שיעור ה־$x$ של המוקד הימני.`, answer: { kind: 'number', value: 4, display: '4' }, solution: [r`$c=\sqrt{25-9}=4$.`] },
      { prompt: r`נקודה $P$ על האליפסה. מהו $PF_1+PF_2$?`, answer: { kind: 'number', value: 10, display: '10' }, solution: [r`הסכום קבוע ושווה ל־$2a=10$.`] },
    ],
  },
  {
    id: 'analytic-19', topic: 'analytic', lesson: A.ellipse, level: 1, title: 'מהגדרה למשוואה',
    parts: [
      { prompt: r`מוקדי אליפסה הם $(\pm3,0)$, וסכום המרחקים של כל נקודה שעליה מהמוקדים הוא $10$. מצאו את $b^2$.`, answer: { kind: 'number', value: 16, display: '16' },
        solution: [r`$2a=10$, ולכן $a=5$. $b^2=a^2-c^2=25-9=16$.`] },
    ],
  },
  {
    id: 'analytic-20', topic: 'analytic', lesson: A.ellipse, level: 2, title: 'מעבר לצורה קנונית',
    stem: r`נתונה האליפסה $4x^2+9y^2=36$.`,
    parts: [
      { prompt: r`מצאו את אורך הציר הגדול.`, answer: { kind: 'number', value: 6, display: '6' },
        hints: [r`חלקו את המשוואה ב־$36$.`], solution: [r`$\frac{x^2}{9}+\frac{y^2}{4}=1$, ולכן $a=3$ והציר הגדול הוא $2a=6$.`] },
      { prompt: r`מצאו את המרחק בין המוקדים.`, answer: { kind: 'number', value: 2 * Math.sqrt(5), tol: 0.01, display: r`2\sqrt{5}` },
        solution: [r`$c=\sqrt{9-4}=\sqrt5$, והמרחק הוא $2\sqrt5\approx4.47$.`] },
    ],
  },
  {
    id: 'analytic-21', topic: 'analytic', lesson: A.ellipse, level: 3, title: 'מיתר מאונך דרך המוקד',
    stem: r`מוקדי האליפסה $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ הם $(\pm3,0)$. אורך המיתר שעובר במוקד ומאונך לציר $x$ הוא $6.4$.`,
    parts: [
      { prompt: r`מצאו את $a$.`, answer: { kind: 'number', value: 5, display: '5' },
        hints: [r`הציבו $x=c$ והראו שחצי המיתר הוא $\frac{b^2}{a}$.`],
        solution: [r`$\frac{y^2}{b^2}=1-\frac{c^2}{a^2}=\frac{b^2}{a^2}$, ולכן $y=\frac{b^2}{a}=3.2$.`, r`$b^2=a^2-9$, ולכן $a^2-9=3.2a$, כלומר $a^2-3.2a-9=0$.`, r`$a=5$ (הפתרון השני שלילי).`] },
      { prompt: r`מצאו את $b$.`, answer: { kind: 'number', value: 4, display: '4' }, solution: [r`$b^2=25-9=16$, ולכן $b=4$.`] },
    ],
  },
  {
    id: 'analytic-22', topic: 'analytic', lesson: A.ellipse, level: 3, title: 'זווית ישרה מול המוקדים',
    stem: r`הנקודה $P$ על האליפסה $\frac{x^2}{25}+\frac{y^2}{9}=1$ מקיימת $\angle F_1PF_2=90^\circ$.`,
    parts: [
      { prompt: r`חשבו את $PF_1\cdot PF_2$.`, answer: { kind: 'number', value: 18, display: '18' },
        hints: [r`סמנו $PF_1=m$, $PF_2=n$. מה ידוע על $m+n$ ועל $m^2+n^2$?`],
        solution: [r`$m+n=10$, ולפי פיתגורס $m^2+n^2=(2c)^2=64$.`, r`$2mn=(m+n)^2-(m^2+n^2)=100-64=36$, ולכן $mn=18$.`] },
      { prompt: r`חשבו את $|y_P|$.`, answer: { kind: 'number', value: 2.25, display: r`\frac{9}{4}` },
        hints: [r`חשבו את שטח המשולש $PF_1F_2$ בשתי דרכים.`],
        solution: [r`$S=\frac{mn}{2}=9$, וגם $S=\frac{8\cdot|y_P|}{2}$.`, r`$|y_P|=\frac{9}{4}$.`] },
    ],
  },
  {
    id: 'analytic-23', topic: 'analytic', lesson: A.ellipse, level: 3, title: 'ישר עם פרמטר ואליפסה',
    stem: r`נתונים האליפסה $\frac{x^2}{16}+\frac{y^2}{9}=1$ והישר $y=x+m$.`,
    parts: [
      { prompt: r`מצאו את הערך החיובי של $m$ שעבורו יש לישר ולאליפסה נקודה משותפת אחת.`, answer: { kind: 'number', value: 5, display: '5' },
        hints: [r`הציבו ודרשו $\Delta=0$.`],
        solution: [r`$9x^2+16(x+m)^2=144$, כלומר $25x^2+32mx+16m^2-144=0$.`, r`$\Delta=1024m^2-100(16m^2-144)=14400-576m^2=0$, ולכן $m^2=25$ ו־$m=5$.`] },
      { prompt: r`כמה נקודות משותפות יש כאשר $m=4$?`, answer: { kind: 'number', value: 2, display: '2' },
        solution: [r`$\Delta=14400-576\cdot16=5184>0$, ולכן יש שתי נקודות.`] },
    ],
  },
  {
    id: 'analytic-24', topic: 'analytic', lesson: A.ellipse, level: 4, title: 'אליפסה, מעגל ומשיק',
    stem: r`נתונה האליפסה $\frac{x^2}{45}+\frac{y^2}{20}=1$ ומוקדיה $F_1$ (שמאלי) ו־$F_2$ (ימני). המעגל שקוטרו $F_1F_2$ חותך את האליפסה ברביע הראשון בנקודה $P$.`,
    parts: [
      { prompt: r`מצאו את רדיוס המעגל.`, answer: { kind: 'number', value: 5, display: '5' }, solution: [r`$c=\sqrt{45-20}=5$. המרכז בראשית, והרדיוס הוא $c=5$.`] },
      { prompt: r`מצאו את שיעור ה־$x$ של $P$.`, answer: { kind: 'number', value: 3, display: '3' },
        solution: [r`$x^2+y^2=25$ ו־$4x^2+9y^2=180$.`, r`$4x^2+9(25-x^2)=180$, ולכן $5x^2=45$ ו־$x=3$, $y=4$.`] },
      { prompt: r`חשבו את $PF_1\cdot PF_2$ בלי לחשב כל מרחק בנפרד.`, answer: { kind: 'number', value: 40, display: '40' },
        hints: [r`$\angle F_1PF_2$ היא זווית היקפית שנשענת על קוטר.`],
        solution: [r`הזווית ב־$P$ ישרה, ולכן $PF_1^2+PF_2^2=100$.`, r`$PF_1+PF_2=2\sqrt{45}$, וריבוע הסכום הוא $180$. לכן $PF_1\cdot PF_2=\frac{180-100}{2}=40$.`] },
      { prompt: r`המשיק למעגל בנקודה $P$ יוצר משולש עם הצירים. חשבו את שטחו.`, answer: { kind: 'number', value: 625 / 24, tol: 0.05, display: r`\frac{625}{24}` },
        solution: [r`המשיק: $3x+4y=25$. הוא חותך את הצירים ב־$\left(\frac{25}{3},0\right)$ וב־$\left(0,\frac{25}{4}\right)$.`, r`$S=\frac{1}{2}\cdot\frac{25}{3}\cdot\frac{25}{4}=\frac{625}{24}\approx26.04$.`] },
    ],
  },
  // ---------- 4. hyperbola ----------
  {
    id: 'analytic-25', topic: 'analytic', lesson: A.hyperbola, level: 1, title: 'לקרוא היפרבולה',
    stem: r`נתונה ההיפרבולה $\frac{x^2}{9}-\frac{y^2}{16}=1$.`,
    parts: [
      { prompt: r`מצאו את שיעור ה־$x$ של המוקד הימני.`, answer: { kind: 'number', value: 5, display: '5' }, solution: [r`בהיפרבולה $c=\sqrt{a^2+b^2}=\sqrt{9+16}=5$.`] },
      { prompt: r`מצאו את השיפוע החיובי של אסימפטוטה.`, answer: { kind: 'number', value: 4 / 3, display: r`\frac{4}{3}` }, solution: [r`$y=\pm\frac{b}{a}x$, ולכן השיפוע הוא $\frac{4}{3}$.`] },
      { prompt: r`נקודה $P$ על ההיפרבולה. מהו $|PF_1-PF_2|$?`, answer: { kind: 'number', value: 6, display: '6' }, solution: [r`ההפרש קבוע ושווה ל־$2a=6$.`] },
    ],
  },
  {
    id: 'analytic-26', topic: 'analytic', lesson: A.hyperbola, level: 2, title: 'היפרבולה לפי מוקד ואסימפטוטה',
    parts: [
      { prompt: r`מוקדי היפרבולה קנונית הם $(\pm10,0)$, והאסימפטוטות שלה הן $y=\pm\frac{3}{4}x$. מצאו את $a^2$.`, answer: { kind: 'number', value: 64, display: '64' },
        hints: [r`$\frac{b}{a}=\frac{3}{4}$ וגם $a^2+b^2=100$.`],
        solution: [r`$b=\frac{3}{4}a$, ולכן $a^2+\frac{9}{16}a^2=100$.`, r`$\frac{25}{16}a^2=100$, ולכן $a^2=64$ ו־$b^2=36$.`] },
    ],
  },
  {
    id: 'analytic-27', topic: 'analytic', lesson: A.hyperbola, level: 2, title: 'צורה לא מסודרת',
    stem: r`נתונה ההיפרבולה $9x^2-4y^2=36$.`,
    parts: [
      { prompt: r`מצאו את המרחק בין קודקודי ההיפרבולה.`, answer: { kind: 'number', value: 4, display: '4' }, solution: [r`$\frac{x^2}{4}-\frac{y^2}{9}=1$. הקודקודים $(\pm2,0)$, והמרחק הוא $4$.`] },
      { prompt: r`מצאו את המרחק בין המוקדים.`, answer: { kind: 'number', value: 2 * Math.sqrt(13), tol: 0.01, display: r`2\sqrt{13}` }, solution: [r`$c=\sqrt{4+9}=\sqrt{13}$, והמרחק הוא $2\sqrt{13}\approx7.21$.`] },
    ],
  },
  {
    id: 'analytic-28', topic: 'analytic', lesson: A.hyperbola, level: 3, title: 'היפרבולה דרך נקודה',
    stem: r`האסימפטוטות של היפרבולה קנונית $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$ הן $y=\pm2x$, והיא עוברת בנקודה $(3,2\sqrt5)$.`,
    parts: [
      { prompt: r`מצאו את $a$.`, answer: { kind: 'number', value: 2, display: '2' },
        solution: [r`$b=2a$, ולכן $\frac{x^2}{a^2}-\frac{y^2}{4a^2}=1$, כלומר $4x^2-y^2=4a^2$.`, r`$36-20=4a^2$, ולכן $a=2$.`] },
      { prompt: r`הישר $x=c$ עובר במוקד הימני וחותך את ההיפרבולה בנקודות $A$ ו־$B$. חשבו את $AB$.`, answer: { kind: 'number', value: 16, display: '16' },
        solution: [r`$b=4$, $c^2=4+16=20$.`, r`$\frac{20}{4}-\frac{y^2}{16}=1$, ולכן $y^2=64$, $y=\pm8$ ו־$AB=16$.`] },
    ],
  },
  {
    id: 'analytic-29', topic: 'analytic', lesson: A.hyperbola, level: 3, title: 'מרחקים מהאסימפטוטות',
    stem: r`נתונה ההיפרבולה $\frac{x^2}{9}-\frac{y^2}{16}=1$.`,
    parts: [
      { prompt: r`הנקודה $P\left(5,\frac{16}{3}\right)$ על ההיפרבולה. חשבו את מכפלת מרחקיה משתי האסימפטוטות.`, answer: { kind: 'number', value: 5.76, display: r`\frac{144}{25}` },
        hints: [r`כתבו את האסימפטוטות בצורה $4x-3y=0$ ו־$4x+3y=0$.`],
        solution: [r`המרחקים: $\frac{|20-16|}{5}=\frac{4}{5}$ ו־$\frac{|20+16|}{5}=\frac{36}{5}$.`, r`המכפלה: $\frac{144}{25}=5.76$.`] },
      { prompt: r`הוכיחו שהמכפלה זהה לכל נקודה על ההיפרבולה.`, answer: { kind: 'open', display: r`\frac{|16x^2-9y^2|}{25}=\frac{144}{25}` },
        solution: [r`לנקודה $(x,y)$ המכפלה היא $\frac{|4x-3y|}{5}\cdot\frac{|4x+3y|}{5}=\frac{|16x^2-9y^2|}{25}$.`, r`מכפלת משוואת ההיפרבולה ב־$144$ נותנת $16x^2-9y^2=144$, ולכן המכפלה היא תמיד $\frac{144}{25}$.`] },
    ],
  },
  {
    id: 'analytic-30', topic: 'analytic', lesson: A.hyperbola, level: 3, title: 'ישר מקביל לאסימפטוטה',
    stem: r`נתונים ההיפרבולה $\frac{x^2}{4}-\frac{y^2}{9}=1$ והישר $y=\frac{3}{2}x+3$.`,
    parts: [
      { prompt: r`מצאו את שיעור ה־$x$ של הנקודה המשותפת.`, answer: { kind: 'number', value: -2, display: '-2' },
        solution: [r`$9x^2-4\left(\frac{3}{2}x+3\right)^2=36$, כלומר $9x^2-9x^2-36x-36=36$.`, r`$-36x=72$, ולכן $x=-2$ ו־$y=0$.`] },
      { prompt: r`מדוע יש רק נקודה משותפת אחת?`,
        answer: { kind: 'choice', options: ['הישר משיק להיפרבולה', 'הישר מקביל לאסימפטוטה, ולכן המשוואה ממעלה ראשונה', 'הישר עובר במוקד', 'הישר הוא אסימפטוטה'], correct: 1 },
        hints: [r`מה קרה לאיבר $x^2$?`],
        solution: [r`השיפוע $\frac{3}{2}$ שווה ל־$\frac{b}{a}$, ולכן $x^2$ מתבטל ונשארת משוואה ממעלה ראשונה. הישר חותך ענף אחד בנקודה אחת, ואינו משיק.`] },
    ],
  },
  {
    id: 'analytic-31', topic: 'analytic', lesson: A.hyperbola, level: 4, title: 'אליפסה והיפרבולה עם אותם מוקדים',
    stem: r`נתונות האליפסה $\frac{x^2}{25}+\frac{y^2}{16}=1$ וההיפרבולה $\frac{x^2}{5}-\frac{y^2}{b^2}=1$. לשתיהן אותם מוקדים $F_1$ ו־$F_2$. הן נחתכות ברביע הראשון בנקודה $P$.`,
    parts: [
      { prompt: r`מצאו את $b^2$.`, answer: { kind: 'number', value: 4, display: '4' }, solution: [r`באליפסה $c^2=25-16=9$. בהיפרבולה $c^2=5+b^2$, ולכן $b^2=4$.`] },
      { prompt: r`חשבו את $PF_1\cdot PF_2$, כאשר $F_1$ הוא המוקד השמאלי.`, answer: { kind: 'number', value: 20, display: '20' },
        hints: [r`$P$ נמצאת על שני העקומים, ולכן ידועים גם הסכום וגם ההפרש.`],
        solution: [r`$PF_1+PF_2=10$, $PF_1-PF_2=2\sqrt5$.`, r`$PF_1=5+\sqrt5$, $PF_2=5-\sqrt5$, והמכפלה היא $25-5=20$.`] },
      { prompt: r`חשבו את $\angle F_1PF_2$ במעלות (דייקו לעשירית המעלה).`, answer: { kind: 'number', value: 53.1301, tol: 0.1, display: r`53.1^\circ` },
        hints: [r`משפט הקוסינוסים במשולש $F_1PF_2$.`],
        solution: [r`$PF_1^2+PF_2^2=100-40=60$, $F_1F_2=6$.`, r`$\cos\angle F_1PF_2=\frac{60-36}{40}=0.6$, ומתקבל $53.1^\circ$.`] },
      { prompt: r`חשבו את שטח המשולש $F_1PF_2$.`, answer: { kind: 'number', value: 8, display: '8' }, solution: [r`$\sin\angle F_1PF_2=0.8$, ולכן $S=\frac{1}{2}\cdot20\cdot0.8=8$.`] },
      { prompt: r`מצאו את שיעור ה־$y$ של $P$.`, answer: { kind: 'number', value: 8 / 3, tol: 0.01, display: r`\frac{8}{3}` }, solution: [r`$8=\frac{6\cdot y_P}{2}$, ולכן $y_P=\frac{8}{3}$.`] },
    ],
  },
  // ---------- 5. loci ----------
  {
    id: 'analytic-32', topic: 'analytic', lesson: A.loci, level: 1, title: 'מרחקים שווים משתי נקודות',
    stem: r`המקום הגאומטרי של הנקודות שמרחקיהן מ־$A(1,3)$ ומ־$B(5,1)$ שווים הוא הישר $y=mx+n$.`,
    parts: [
      { prompt: r`מצאו את $m$.`, answer: { kind: 'number', value: 2, display: '2' }, solution: [r`זהו האנך האמצעי ל־$AB$. שיפוע $AB$: $-\frac{1}{2}$, ולכן $m=2$.`] },
      { prompt: r`מצאו את $n$.`, answer: { kind: 'number', value: -4, display: '-4' }, solution: [r`הישר עובר באמצע $(3,2)$: $2=6+n$, ולכן $n=-4$.`] },
    ],
  },
  {
    id: 'analytic-33', topic: 'analytic', lesson: A.loci, level: 2, title: 'יחס מרחקים קבוע',
    stem: r`הנקודה $P$ נעה כך שמרחקה מ־$O(0,0)$ גדול פי $2$ ממרחקה מ־$B(6,0)$. המקום הגאומטרי של $P$ הוא מעגל.`,
    parts: [
      { prompt: r`מצאו את שיעור ה־$x$ של מרכז המעגל.`, answer: { kind: 'number', value: 8, display: '8' },
        hints: [r`$PO^2=4PB^2$.`],
        solution: [r`$x^2+y^2=4\left((x-6)^2+y^2\right)$, כלומר $3x^2+3y^2-48x+144=0$.`, r`$x^2+y^2-16x+48=0$, ולכן $(x-8)^2+y^2=16$. המרכז $(8,0)$.`] },
      { prompt: r`מצאו את הרדיוס.`, answer: { kind: 'number', value: 4, display: '4' }, solution: [r`$R=\sqrt{16}=4$.`] },
    ],
  },
  {
    id: 'analytic-34', topic: 'analytic', lesson: A.loci, level: 2, title: 'אמצעי קטעים אל מעגל',
    stem: r`הנקודה $Q$ נעה על המעגל $x^2+y^2=16$, ו־$A(8,0)$ קבועה. $M$ היא אמצע $AQ$.`,
    parts: [
      { prompt: r`המקום הגאומטרי של $M$ הוא מעגל. מצאו את רדיוסו.`, answer: { kind: 'number', value: 2, display: '2' },
        hints: [r`סמנו $M(x,y)$ והביעו את $Q$: $Q(2x-8,2y)$.`],
        solution: [r`$x=\frac{x_Q+8}{2}$, $y=\frac{y_Q}{2}$, ולכן $x_Q=2x-8$, $y_Q=2y$.`, r`$Q$ על המעגל: $(2x-8)^2+4y^2=16$, כלומר $(x-4)^2+y^2=4$. הרדיוס הוא $2$.`] },
      { prompt: r`מצאו את שיעור ה־$x$ של מרכזו.`, answer: { kind: 'number', value: 4, display: '4' }, solution: [r`המרכז $(4,0)$: אמצע הקטע מ־$A$ למרכז המעגל המקורי.`] },
    ],
  },
  {
    id: 'analytic-35', topic: 'analytic', lesson: A.loci, level: 2, title: 'מרכזי מעגלים שמשיקים לישר',
    parts: [
      { prompt: r`מעגלים עוברים בנקודה $F(3,0)$ ומשיקים לישר $x=-3$. המקום הגאומטרי של מרכזיהם הוא $y^2=2px$. מצאו את $p$.`, answer: { kind: 'number', value: 6, display: '6' },
        hints: [r`המרכז במרחק שווה מ־$F$ ומהישר.`],
        solution: [r`המרחק של המרכז מ־$F$ ומהישר הוא $R$. זו הגדרת הפרבולה שמוקדה $F$ ומדריכה $x=-3$.`, r`$\frac{p}{2}=3$, ולכן $p=6$ והמשוואה היא $y^2=12x$.`] },
    ],
  },
  {
    id: 'analytic-36', topic: 'analytic', lesson: A.loci, level: 3, title: 'השקה פנימית',
    stem: r`מעגל שמרכזו $M$ עובר בנקודה $B(3,0)$ ומשיק מבפנים למעגל $(x+3)^2+y^2=100$. המקום הגאומטרי של $M$ הוא אליפסה $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$.`,
    parts: [
      { prompt: r`מצאו את $a^2$.`, answer: { kind: 'number', value: 25, display: '25' },
        hints: [r`בהשקה פנימית המרחק בין המרכזים הוא הפרש הרדיוסים.`],
        solution: [r`נסמן $K(-3,0)$. $MK=10-R$ ו־$MB=R$, ולכן $MK+MB=10$.`, r`סכום מרחקים קבוע: אליפסה עם $2a=10$, $a^2=25$.`] },
      { prompt: r`מצאו את $b^2$.`, answer: { kind: 'number', value: 16, display: '16' }, solution: [r`$c=3$, ולכן $b^2=25-9=16$.`] },
    ],
  },
  {
    id: 'analytic-37', topic: 'analytic', lesson: A.loci, level: 3, title: 'השקה חיצונית',
    stem: r`מעגל שמרכזו $M$ עובר בנקודה $B(5,0)$ ומשיק מבחוץ למעגל $(x+5)^2+y^2=36$.`,
    parts: [
      { prompt: r`מרכז המעגל נמצא על היפרבולה $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$. מצאו את $b^2$.`, answer: { kind: 'number', value: 16, display: '16' },
        hints: [r`בהשקה חיצונית המרחק בין המרכזים הוא סכום הרדיוסים.`],
        solution: [r`נסמן $K(-5,0)$. $MK=R+6$ ו־$MB=R$, ולכן $MK-MB=6$.`, r`$2a=6$, $c=5$, ולכן $b^2=25-9=16$.`] },
      { prompt: r`איזה חלק של ההיפרבולה מתקבל?`,
        answer: { kind: 'choice', options: ['שני הענפים', 'רק הענף הימני', 'רק הענף השמאלי'], correct: 1 },
        hints: [r`מה הסימן של $MK-MB$?`],
        solution: [r`$MK>MB$, כלומר $M$ קרובה יותר ל־$B(5,0)$. לכן מתקבל רק הענף הימני, $x\ge3$.`] },
    ],
  },
  {
    id: 'analytic-38', topic: 'analytic', lesson: A.loci, level: 3, title: 'קטע שמחליק על הצירים',
    stem: r`קטע $AB$ שאורכו $9$ נע כך ש־$A$ על ציר $x$ ו־$B$ על ציר $y$. הנקודה $P$ על הקטע מקיימת $AP:PB=1:2$. המקום הגאומטרי של $P$ הוא $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$.`,
    parts: [
      { prompt: r`מצאו את $a^2$.`, answer: { kind: 'number', value: 36, display: '36' },
        hints: [r`סמנו $A(s,0)$, $B(0,t)$ עם $s^2+t^2=81$, והביעו את $s,t$ באמצעות שיעורי $P$.`],
        solution: [r`$P\left(\frac{2s}{3},\frac{t}{3}\right)$, ולכן $s=\frac{3x}{2}$, $t=3y$.`, r`$\frac{9x^2}{4}+9y^2=81$, כלומר $\frac{x^2}{36}+\frac{y^2}{9}=1$. $a^2=36$.`] },
      { prompt: r`מצאו את $b^2$.`, answer: { kind: 'number', value: 9, display: '9' }, solution: [r`מהמשוואה שמצאנו $b^2=9$.`] },
    ],
  },
  {
    id: 'analytic-39', topic: 'analytic', lesson: A.loci, level: 4, title: 'שני מקומות גאומטריים מאותה פרבולה',
    stem: r`נתונה הפרבולה $y^2=8x$ ומוקדה $F$.`,
    parts: [
      { prompt: r`הנקודה $P$ נעה על הפרבולה, ו־$M$ היא אמצע $FP$. המקום הגאומטרי של $M$ הוא $y^2=k(x-1)$. מצאו את $k$.`, answer: { kind: 'number', value: 4, display: '4' },
        hints: [r`$F(2,0)$, ולכן $P(2x-2,2y)$.`],
        solution: [r`$(2y)^2=8(2x-2)$, כלומר $4y^2=16(x-1)$ ו־$y^2=4(x-1)$. לכן $k=4$.`] },
      { prompt: r`ישר משתנה דרך $F$ (שאינו מקביל לצירים) חותך את הפרבולה בנקודות $A$ ו־$B$, ו־$N$ היא אמצע $AB$. המקום הגאומטרי של $N$ הוא $y^2=4(x-h)$. מצאו את $h$.`, answer: { kind: 'number', value: 2, display: '2' },
        hints: [r`כתבו את הישר $y=m(x-2)$, הציבו $x=\frac{y}{m}+2$ והשתמשו בסכום השורשים.`],
        solution: [r`$y^2=8\left(\frac{y}{m}+2\right)$, כלומר $y^2-\frac{8}{m}y-16=0$. לכן $y_N=\frac{4}{m}$.`, r`$x_N=\frac{y_N}{m}+2=\frac{4}{m^2}+2$. מ־$y_N^2=\frac{16}{m^2}$ מתקבל $x_N=\frac{y_N^2}{4}+2$.`, r`$y^2=4(x-2)$, ולכן $h=2$.`] },
      { prompt: r`הישר $y=x+b$ משיק למקום הגאומטרי של $N$. מצאו את $b$.`, answer: { kind: 'number', value: -1, display: '-1' },
        solution: [r`$(x+b)^2=4(x-2)$, כלומר $x^2+(2b-4)x+b^2+8=0$.`, r`$\Delta=(2b-4)^2-4(b^2+8)=-16b-16=0$, ולכן $b=-1$.`] },
      { prompt: r`הראו שאותו ישר חותך את המקום הגאומטרי של $M$ בשתי נקודות, וחשבו את אורך המיתר.`, answer: { kind: 'number', value: 4 * Math.SQRT2, tol: 0.01, display: r`4\sqrt{2}` },
        solution: [r`$(x-1)^2=4(x-1)$, ולכן $x=1$ או $x=5$. הנקודות: $(1,0)$ ו־$(5,4)$.`, r`אורך המיתר: $\sqrt{16+16}=4\sqrt2\approx5.66$.`] },
    ],
  },
];
export default exercises;
