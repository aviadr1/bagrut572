import type { Answer, Exercise, Part } from './types';

/** Points of one part. The parts of a question add up to 33⅓. */
export interface ExamPart extends Part { points: number; /** lesson or unit id to review if this part went wrong; defaults to the question's lesson */ review?: string }
export interface ExamQuestion extends Omit<Exercise, 'parts'> { number: 1 | 2 | 3 | 4 | 5; chapter: 'א' | 'ב'; parts: ExamPart[] }
export interface MockExam { id: string; title: string; blurb: string; questions: ExamQuestion[] }

const n = (value: number, display: string, tol?: number): Answer => (tol === undefined ? { kind: 'number', value, display } : { kind: 'number', value, display, tol });
const z = (re: number, im: number, display: string): Answer => ({ kind: 'complex', re, im, display });
const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
const open = (display: string): Answer => ({ kind: 'open', display });
const { E, LN2, log, exp, sqrt, PI, asin, acos, atan, tan, cos, sin } = Math;
const deg = (r: number) => (r * 180) / PI, rad = (d: number) => (d * PI) / 180;
const R = String.raw;

/** Whole points are written in the data and add up to 33; the last part gets the extra third. */
function question(number: ExamQuestion['number'], q: Omit<ExamQuestion, 'number' | 'chapter' | 'level'>): ExamQuestion {
  return { ...q, number, level: 4, chapter: number <= 3 ? 'א' : 'ב', parts: q.parts.map((p, i) => (i === q.parts.length - 1 ? { ...p, points: p.points + 1 / 3 } : p)) };
}

export const MOCK_EXAMS: MockExam[] = [
  {
    id: 'mock-1', title: 'מתכונת 1', blurb: 'אליפסה ופרבולה, פירמידה בהצגה אלגברית, סדרה הנדסית מרוכבת, גדילה ודעיכה, פונקציה מעריכית זוגית.',
    questions: [
      question(1, { id: 'mock-1-q1', topic: 'analytic', lesson: 'analytic/03-ellipse', title: 'אליפסה, מקום גאומטרי ופרבולה',
        stem: R`נתונה האליפסה $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$. $F_1$ ו־$F_2$ הם המוקדים שלה, ו־$F_2$ הוא המוקד הימני.`, parts: [
          { points: 4, prompt: R`מהו שיעור ה־$x$ של $F_2$?`, answer: n(4, '4'), hints: [R`$c^2=a^2-b^2$`], solution: [R`$c=\sqrt{25-9}=4$, ולכן $F_2(4,0)$ ו־$F_1(-4,0)$.`] },
          { points: 6, prompt: R`דרך $F_2$ העבירו ישר המאונך לציר $x$. הוא חותך את האליפסה בנקודות $A$ ו־$B$. מהו אורך $AB$?`, answer: n(3.6, '3.6'), hints: [R`הציבו $x=4$ במשוואת האליפסה.`], solution: [R`$\dfrac{16}{25}+\dfrac{y^2}{9}=1$, ולכן $y^2=\dfrac{81}{25}$ ו־$y=\pm1.8$.`, R`$AB=3.6$.`] },
          { points: 5, prompt: R`חשבו את היקף המשולש $F_1AB$.`, answer: n(20, '20'), hints: [R`לכל נקודה על האליפסה סכום המרחקים מהמוקדים קבוע.`], solution: [R`$AF_1+AF_2=2a=10$ וגם $BF_1+BF_2=10$.`, R`$F_2$ נמצאת על $AB$, ולכן ההיקף הוא $AF_1+BF_1+AF_2+BF_2=20$.`] },
          { points: 8, review: 'analytic/05-loci', prompt: R`$P$ היא נקודה כלשהי על האליפסה. מצאו את משוואת המקום הגאומטרי של אמצעי הקטעים $PF_2$, וקבעו איזו צורה הוא.`, answer: open(R`$\dfrac{(x-2)^2}{6.25}+\dfrac{y^2}{2.25}=1$, אליפסה שמרכזה $(2,0)$`), hints: [R`סמנו את האמצע $M(x,y)$ והביעו באמצעותו את שיעורי $P$.`],
            solution: [R`אם $M(x,y)$ אמצע $PF_2$, אז $P(2x-4,\,2y)$.`, R`$P$ על האליפסה: $\dfrac{(2x-4)^2}{25}+\dfrac{4y^2}{9}=1$.`, R`$\dfrac{(x-2)^2}{6.25}+\dfrac{y^2}{2.25}=1$. זו אליפסה שמרכזה $(2,0)$: האליפסה המקורית בקנה מידה $\frac12$.`] },
          { points: 10, review: 'analytic/02-parabola', prompt: R`$F_2$ הוא גם המוקד של פרבולה קנונית $y^2=2px$. דרך נקודת הפרבולה שמעל $F_2$ העבירו משיק לפרבולה. באיזה $x$ חותך המשיק את ציר $x$?`, answer: n(-4, '-4'), hints: [R`$\frac p2=4$.`, R`משוואת המשיק: $y\,y_0=p(x+x_0)$.`],
            solution: [R`$\frac p2=4$, ולכן $p=8$ והפרבולה היא $y^2=16x$.`, R`מעל $F_2$: $x=4$, $y=8$.`, R`המשיק: $8y=8(x+4)$, כלומר $y=x+4$. הוא חותך את ציר $x$ ב־$(-4,0)$, שהיא בדיוק $F_1$.`] },
        ] }),
      question(2, { id: 'mock-1-q2', topic: 'vectors', lesson: 'vectors/03-lines-and-planes', title: 'פירמידה משולשת בהצגה אלגברית',
        stem: R`בפירמידה $SABC$ נתונים קודקודי הבסיס $A(1,0,2)$, $B(3,1,0)$, $C(2,3,1)$. המקצוע $SA$ מאונך לבסיס.`, parts: [
          { points: 7, prompt: R`מצאו את משוואת המישור $ABC$.`, answer: open(R`$x+z-3=0$`), hints: [R`מצאו וקטור המאונך גם ל־$\overrightarrow{AB}$ וגם ל־$\overrightarrow{AC}$.`],
            solution: [R`$\overrightarrow{AB}=(2,1,-2)$, $\overrightarrow{AC}=(1,3,-1)$.`, R`עבור $\underline n=(a,b,c)$: $2a+b-2c=0$ וגם $a+3b-c=0$. מכאן $b=0$ ו־$a=c$, ולכן $\underline n=(1,0,1)$.`, R`הצבת $A$: $x+z-3=0$.`] },
          { points: 6, review: 'vectors/02-dot-product', prompt: R`חשבו את שטח המשולש $ABC$.`, answer: n(5 * sqrt(2) / 2, R`\frac{5\sqrt2}{2}`), hints: [R`מצאו את $\angle BAC$ בעזרת מכפלה סקלרית, או השתמשו ב־$S=\frac12\sqrt{|\underline u|^2|\underline v|^2-(\underline u\cdot\underline v)^2}$.`],
            solution: [R`$|\overrightarrow{AB}|=3$, $|\overrightarrow{AC}|=\sqrt{11}$, $\overrightarrow{AB}\cdot\overrightarrow{AC}=2+3+2=7$.`, R`$S=\frac12\sqrt{9\cdot11-49}=\frac{\sqrt{50}}2=\frac{5\sqrt2}2\approx3.54$.`] },
          { points: 7, prompt: R`נתון שנפח הפירמידה הוא $5$ ושיעור ה־$x$ של $S$ חיובי. מצאו את שיעור ה־$z$ של $S$.`, answer: n(5, '5'), hints: [R`$S=A+t(1,0,1)$. מהו אורך $SA$ כתלות ב־$t$?`],
            solution: [R`$SA$ מאונך לבסיס, ולכן $S(1+t,\,0,\,2+t)$ ו־$SA=|t|\sqrt2$.`, R`$\frac13\cdot\frac{5\sqrt2}2\cdot|t|\sqrt2=\frac{5|t|}3=5$, ולכן $t=\pm3$.`, R`$t=-3$ נותן $x=-2$, נפסל. $S(4,0,5)$.`] },
          { points: 6, review: 'vectors/04-relations-and-angles', prompt: R`מהי הזווית בין הישר $SB$ לבסיס? (במעלות)`, answer: n(deg(asin(sqrt(2 / 3))), R`54.74`, 0.1), hints: [R`ההיטל של $SB$ על הבסיס הוא $AB$.`],
            solution: [R`הזווית היא $\angle SBA$. $SA=3\sqrt2$, $AB=3$.`, R`$\tan\angle SBA=\sqrt2$, ולכן הזווית היא $54.74^\circ$.`] },
          { points: 7, review: 'vectors/05-distances', prompt: R`חשבו את המרחק בין הישרים המצטלבים $SA$ ו־$BC$.`, answer: n(5 / sqrt(3), R`\frac{5}{\sqrt3}`), hints: [R`$SA$ מאונך לבסיס. איזה קטע בבסיס מאונך לשני הישרים?`],
            solution: [R`הגובה מ־$A$ ל־$BC$ במשולש $ABC$ מאונך ל־$BC$, וגם ל־$SA$ (כי $SA$ מאונך למישור הבסיס).`, R`$\overrightarrow{BC}=(-1,2,1)$, $|BC|=\sqrt6$.`, R`$h=\dfrac{2S}{|BC|}=\dfrac{5\sqrt2}{\sqrt6}=\dfrac{5}{\sqrt3}\approx2.89$.`] },
        ] }),
      question(3, { id: 'mock-1-q3', topic: 'complex-sequences', lesson: 'complex-sequences/01-spirals', title: 'סדרה הנדסית של מספרים מרוכבים',
        stem: R`בסדרה הנדסית של מספרים מרוכבים $a_1=1+\sqrt3\,i$ ו־$a_2=4i$. במישור גאוס $A_n$ היא הנקודה המייצגת את $a_n$, ו־$O$ ראשית הצירים.`, parts: [
          { points: 6, prompt: R`מצאו את מנת הסדרה $q$.`, answer: z(sqrt(3), 1, R`\sqrt3+i`), hints: ['עברו להצגה קוטבית.'], solution: [R`$a_1=2\,\text{cis}\,60^\circ$, $a_2=4\,\text{cis}\,90^\circ$.`, R`$q=\dfrac{a_2}{a_1}=2\,\text{cis}\,30^\circ=\sqrt3+i$.`] },
          { points: 7, prompt: R`מהו האיבר הראשון בסדרה שהוא מספר ממשי? רשמו את ערכו.`, answer: n(-32, '-32'), hints: [R`רשמו את הארגומנט של $a_n$ כתלות ב־$n$.`],
            solution: [R`$a_n=2\cdot2^{n-1}\,\text{cis}\left(60^\circ+30^\circ(n-1)\right)=2^n\,\text{cis}(30^\circ+30^\circ n)$.`, R`ממשי כאשר $30+30n=180k$. ה־$n$ הטבעי הקטן ביותר הוא $n=5$.`, R`$a_5=32\,\text{cis}\,180^\circ=-32$.`] },
          { points: 7, prompt: R`עבור איזה $n$ שטח המשולש $OA_nA_{n+1}$ הוא $2048$?`, answer: n(6, '6'), hints: [R`הזווית $\angle A_nOA_{n+1}$ קבועה. מהי?`],
            solution: [R`$S=\frac12|a_n||a_{n+1}|\sin30^\circ=\frac14\cdot2^n\cdot2^{n+1}=2^{2n-1}$.`, R`$2^{2n-1}=2^{11}$, ולכן $n=6$.`] },
          { points: 6, review: 'complex-sequences/02-sums', prompt: R`חשבו את הסכום האינסופי $\left|\dfrac1{a_1}\right|+\left|\dfrac1{a_2}\right|+\left|\dfrac1{a_3}\right|+\dots$`, answer: n(1, '1'), hints: [R`זו סדרה הנדסית של מספרים ממשיים.`], solution: [R`$\left|\frac1{a_n}\right|=\frac1{2^n}$, סדרה הנדסית עם איבר ראשון $\frac12$ ומנה $\frac12$.`, R`$S=\dfrac{\frac12}{1-\frac12}=1$.`] },
          { points: 7, review: 'complex/05-roots', prompt: R`פתרונות המשוואה $z^5=a_5$ הם קודקודי מצולע. חשבו את שטחו.`, answer: n(10 * sin(rad(72)), R`10\sin72^\circ\approx9.51`, 0.03), hints: [R`מהו המודול של כל פתרון, ומה הזווית בין שכנים?`],
            solution: [R`$z^5=32\,\text{cis}\,180^\circ$, ולכן $|z|=2$ והזווית בין פתרונות סמוכים היא $72^\circ$.`, R`המחומש המשוכלל מורכב מ־$5$ משולשים: $5\cdot\frac12\cdot2\cdot2\cdot\sin72^\circ=10\sin72^\circ\approx9.51$.`] },
        ] }),
      question(4, { id: 'mock-1-q4', topic: 'growth', lesson: 'growth/01-models', title: 'שתי אפליקציות',
        stem: R`לאפליקציה א היו בתחילת השנה $40$ אלף משתמשים, ומספרם גדל באופן מעריכי. כעבור חודשיים היו לה $57.6$ אלף. לאפליקציה ב היו בתחילת השנה $200$ אלף משתמשים, ומספרם קטן ב־$10\%$ בכל חודש.`, parts: [
          { points: 5, review: 'growth/01-models/05-two-measurements', prompt: 'בכמה אחוזים גדל מספר המשתמשים של אפליקציה א בכל חודש?', answer: n(20, R`20\%`), hints: [R`$40q^2=57.6$`], solution: [R`$q^2=1.44$, ולכן $q=1.2$: גידול של $20\%$ בחודש.`] },
          { points: 6, review: 'growth/01-models/04-half-life', prompt: 'כעבור כמה חודשים מתחילת השנה יוכפל מספר המשתמשים של אפליקציה א?', answer: n(LN2 / log(1.2), R`\frac{\ln2}{\ln1.2}\approx3.80`, 0.02), hints: [R`$1.2^t=2$`], solution: [R`$t=\dfrac{\ln2}{\ln1.2}\approx3.80$ חודשים.`] },
          { points: 7, review: 'growth/01-models/06-compare', prompt: 'כעבור כמה חודשים מתחילת השנה יהיה מספר המשתמשים בשתי האפליקציות שווה?', answer: n(log(5) / log(4 / 3), R`\frac{\ln5}{\ln\frac43}\approx5.59`, 0.03), hints: ['רכזו את החזקות באגף אחד.'], solution: [R`$40\cdot1.2^t=200\cdot0.9^t$.`, R`$\left(\dfrac{1.2}{0.9}\right)^t=5$, ולכן $t=\dfrac{\ln5}{\ln\frac43}\approx5.59$.`] },
          { points: 6, review: 'growth/01-models/07-rate-of-change', prompt: R`מהו קצב הגידול הרגעי של אפליקציה א כעבור חודשיים? (באלפי משתמשים לחודש)`, answer: n(57.6 * log(1.2), R`57.6\ln1.2\approx10.5`, 0.05), hints: [R`$f'(t)=f(t)\ln q$`], solution: [R`$f'(2)=57.6\cdot\ln1.2\approx10.5$ אלף משתמשים לחודש.`] },
          { points: 9, review: 'growth/01-models/08-bagrut', prompt: 'כעבור כמה חודשים יהיה הסכום של מספרי המשתמשים בשתי האפליקציות הקטן ביותר?', answer: n(log((-5 * log(0.9)) / log(1.2)) / log(4 / 3), R`3.69`, 0.03), hints: ['כתבו את פונקציית הסכום וגזרו.', R`$\ln0.9$ שלילי.`],
            solution: [R`$S(t)=40\cdot1.2^t+200\cdot0.9^t$.`, R`$S'(t)=40\cdot1.2^t\ln1.2+200\cdot0.9^t\ln0.9=0$.`, R`$\left(\dfrac43\right)^t=\dfrac{-5\ln0.9}{\ln1.2}\approx2.889$, ולכן $t\approx3.69$.`, R`לפני הרגע הזה $S'\lt0$ ואחריו $S'>0$, ולכן זה מינימום.`] },
        ] }),
      question(5, { id: 'mock-1-q5', topic: 'exp-log', lesson: 'exp-log/03-investigation', title: 'פונקציה מעריכית זוגית',
        stem: R`נתונה הפונקציה $f(x)=\dfrac{a\,e^x}{(e^x+1)^2}$, כאשר $a>0$ פרמטר.`, parts: [
          { points: 6, prompt: R`הוכיחו ש־$f$ פונקציה זוגית.`, answer: open(R`$f(-x)=\dfrac{a\,e^{-x}}{(e^{-x}+1)^2}=\dfrac{a\,e^x}{(1+e^x)^2}=f(x)$`), hints: [R`הציבו $-x$ וכפלו מונה ומכנה ב־$e^{2x}$.`], solution: [R`התחום הוא כל $x$, כי $e^x+1>0$.`, R`$f(-x)=\dfrac{a\,e^{-x}}{(e^{-x}+1)^2}$. נכפול מונה ומכנה ב־$e^{2x}$: $\dfrac{a\,e^x}{(1+e^x)^2}=f(x)$.`] },
          { points: 7, prompt: R`נתון שהערך הגדול ביותר של $f$ הוא $1$. מצאו את $a$.`, answer: n(4, '4'), hints: [R`גזרו ומצאו את מקום המקסימום. הזוגיות רומזת היכן הוא.`],
            solution: [R`$f'(x)=\dfrac{a\,e^x(e^x+1)^2-a\,e^x\cdot2(e^x+1)e^x}{(e^x+1)^4}=\dfrac{a\,e^x(1-e^x)}{(e^x+1)^3}$.`, R`$f'(x)=0$ רק ב־$x=0$; חיובית לפניה ושלילית אחריה: מקסימום.`, R`$f(0)=\frac a4=1$, ולכן $a=4$.`] },
          { points: 5, prompt: R`מה נכון לגבי הישר $y=0$?`, answer: pick(2, R`אסימפטוטה רק כש־$x\to\infty$`, R`אסימפטוטה רק כש־$x\to-\infty$`, 'אסימפטוטה בשני הצדדים', 'אינו אסימפטוטה'), hints: ['השתמשו בזוגיות.'], solution: [R`כש־$x\to-\infty$ המונה שואף ל־$0$ והמכנה ל־$1$, ולכן $f\to0$.`, 'הפונקציה זוגית, ולכן כך גם בצד השני.'] },
          { points: 8, prompt: R`למשוואה $f(x)=\frac12$ פתרון חיובי אחד. מצאו אותו.`, answer: n(log(3 + 2 * sqrt(2)), R`\ln(3+2\sqrt2)`), hints: [R`הציבו $t=e^x$.`], solution: [R`$8t=(t+1)^2$, כלומר $t^2-6t+1=0$.`, R`$t=3\pm2\sqrt2$. לפתרון חיובי דרוש $t>1$, ולכן $x=\ln(3+2\sqrt2)\approx1.763$.`] },
          { points: 7, review: 'exp-log/04-integrals', prompt: R`חשבו את השטח המוגבל על ידי הגרף, הצירים והישר $x=\ln3$.`, answer: n(1, '1'), hints: [R`זו תבנית $f'\cdot f^n$ עם $n=-2$.`], solution: [R`הנגזרת של $e^x+1$ היא $e^x$, ולכן הקדומה היא $-\dfrac{4}{e^x+1}$.`, R`$\left[-\dfrac{4}{e^x+1}\right]_0^{\ln3}=-1+2=1$.`] },
        ] }),
    ],
  },
  {
    id: 'mock-2', title: 'מתכונת 2', blurb: 'פרבולה ומעגל, מנסרה משולשת, מקום גאומטרי במישור גאוס, נגזרת מעריכית, פונקציה עם ריבוע של לוגריתם.',
    questions: [
      question(1, { id: 'mock-2-q1', topic: 'analytic', lesson: 'analytic/02-parabola', title: 'פרבולה, משיק ומעגל',
        stem: R`נתונה הפרבולה $y^2=12x$ שמוקדה $F$. הנקודה $A(3,6)$ נמצאת על הפרבולה.`, parts: [
          { points: 6, prompt: R`המשיק לפרבולה ב־$A$ חותך את ציר $y$ בנקודה $T$. מהו שיעור ה־$y$ של $T$?`, answer: n(3, '3'), hints: [R`$y\,y_0=p(x+x_0)$ עם $p=6$.`], solution: [R`$6y=6(x+3)$, כלומר $y=x+3$.`, R`$T(0,3)$.`] },
          { points: 7, review: 'analytic/01-line-and-circle', prompt: R`מעגל שמרכזו $F$ משיק לישר $AT$. מהו ריבוע הרדיוס שלו?`, answer: n(18, '18'), hints: [R`הרדיוס הוא המרחק מ־$F$ למשיק.`], solution: [R`$F(3,0)$. הישר: $x-y+3=0$.`, R`$R=\dfrac{|3-0+3|}{\sqrt2}=3\sqrt2$, ולכן $R^2=18$. המעגל: $(x-3)^2+y^2=18$.`] },
          { points: 6, prompt: R`הוכיחו שהמעגל משיק לישר בדיוק בנקודה $T$.`, answer: open(R`$TF=3\sqrt2=R$, ו־$T$ על הישר (או: שיפוע $FT$ הוא $-1$, מאונך למשיק)`), hints: [R`מהו שיפוע $FT$?`], solution: [R`שיפוע $FT$ הוא $\dfrac{3-0}{0-3}=-1$, ושיפוע המשיק הוא $1$. המכפלה $-1$, ולכן $FT\perp AT$.`, R`נקודת ההשקה היא רגל האנך מהמרכז לישר, כלומר $T$.`] },
          { points: 5, prompt: R`חשבו את שטח המשולש $AFT$.`, answer: n(9, '9'), hints: [R`$AF$ מקביל לציר $y$.`], solution: [R`$AF=6$, והגובה מ־$T$ אליו הוא $3$.`, R`$S=\frac{6\cdot3}2=9$.`] },
          { points: 9, review: 'analytic/05-loci', prompt: R`$P$ נקודה כלשהי על הפרבולה. מצאו את משוואת המקום הגאומטרי של אמצעי הקטעים $PF$.`, answer: open(R`$y^2=6x-9$, פרבולה שקודקודה $\left(\frac32,0\right)$`), hints: [R`אם $M(x,y)$ האמצע, מהם שיעורי $P$?`], solution: [R`$P(2x-3,\,2y)$.`, R`הצבה: $4y^2=12(2x-3)$.`, R`$y^2=6x-9=6\left(x-\frac32\right)$: פרבולה מוזזת.`] },
        ] }),
      question(2, { id: 'mock-2-q2', topic: 'space', lesson: 'space/01-angles-in-solids', title: 'מנסרה משולשת ישרה',
        stem: R`$ABCA'B'C'$ היא מנסרה ישרה שבסיסה משולש שווה צלעות. הזווית בין האלכסון $AB'$ לבסיס $ABC$ היא $40^\circ$. אורך צלע הבסיס הוא $a$.`, parts: [
          { points: 7, prompt: R`הביעו באמצעות $a$ את גובה המנסרה ואת אורך $AB'$.`, answer: open(R`$h=a\tan40^\circ\approx0.839a$, $\;AB'=\dfrac{a}{\cos40^\circ}\approx1.305a$`), hints: [R`ההיטל של $AB'$ על הבסיס הוא $AB$.`], solution: [R`במשולש $ABB'$ הזווית ב־$B$ ישרה והזווית ב־$A$ היא $40^\circ$.`, R`$BB'=a\tan40^\circ$, $AB'=\dfrac a{\cos40^\circ}$.`] },
          { points: 9, prompt: R`מצאו את הזווית בין $AB'$ לפאה $ACC'A'$. (במעלות)`, answer: n(deg(asin((sqrt(3) / 2) * cos(rad(40)))), R`41.56`, 0.1), hints: [R`הורידו אנך מ־$B'$ לפאה. איפה הוא נופל?`],
            solution: [R`הגובה מ־$B'$ ל־$A'C'$ במשולש $A'B'C'$ מאונך גם ל־$AA'$, ולכן הוא מאונך לפאה. אורכו $\frac{a\sqrt3}2$.`, R`$\sin\alpha=\dfrac{a\sqrt3/2}{a/\cos40^\circ}=\dfrac{\sqrt3}2\cos40^\circ\approx0.663$.`, R`$\alpha\approx41.56^\circ$.`] },
          { points: 9, prompt: R`מצאו את הזווית בין המישור $AB'C'$ לבסיס $A'B'C'$. (במעלות)`, answer: n(deg(atan((2 * tan(rad(40))) / sqrt(3))), R`44.10`, 0.1), hints: [R`$M$ אמצע $B'C'$. התבוננו במשולש $AA'M$.`],
            solution: [R`$AB'=AC'$ ו־$A'B'=A'C'$, ולכן $AM\perp B'C'$ וגם $A'M\perp B'C'$. הזווית המבוקשת היא $\angle AMA'$.`, R`$\tan\angle AMA'=\dfrac{a\tan40^\circ}{a\sqrt3/2}\approx0.969$.`, R`הזווית היא $44.10^\circ$.`] },
          { points: 8, review: 'space/02-areas-and-volumes', prompt: R`נפח המנסרה הוא $500$ סמ"ק. מצאו את $a$. (בס"מ)`, answer: n((2000 / (sqrt(3) * tan(rad(40)))) ** (1 / 3), R`11.12`, 0.05), hints: [R`שטח משולש שווה צלעות: $\frac{a^2\sqrt3}4$.`], solution: [R`$V=\dfrac{a^2\sqrt3}4\cdot a\tan40^\circ=500$.`, R`$a^3=\dfrac{2000}{\sqrt3\tan40^\circ}\approx1376.1$, ולכן $a\approx11.12$ ס"מ.`] },
        ] }),
      question(3, { id: 'mock-2-q3', topic: 'complex', lesson: 'complex/07-loci', title: 'מעגל, שורשים וסיבוב',
        stem: R`$z$ הוא מספר מרוכב המקיים $|z-4|=2|z-1|$.`, parts: [
          { points: 8, prompt: R`הראו שהמקום הגאומטרי של הנקודות המייצגות את $z$ במישור גאוס הוא מעגל שמרכזו בראשית. מהו הרדיוס שלו?`, answer: n(2, '2'), hints: [R`הציבו $z=x+yi$ והעלו בריבוע.`], solution: [R`$(x-4)^2+y^2=4\left((x-1)^2+y^2\right)$.`, R`$x^2-8x+16+y^2=4x^2-8x+4+4y^2$, כלומר $3x^2+3y^2=12$.`, R`$x^2+y^2=4$: מעגל שמרכזו בראשית ורדיוסו $2$.`] },
          { points: 8, review: 'complex/05-roots', prompt: R`נתונה המשוואה $z^4=-8+8\sqrt3\,i$. מצאו את הפתרון שנמצא ברביע הראשון.`, answer: z(sqrt(3), 1, R`\sqrt3+i`), hints: [R`כתבו את אגף ימין בהצגה קוטבית. באיזה רביע הוא?`], solution: [R`$|-8+8\sqrt3\,i|=\sqrt{64+192}=16$, והארגומנט $120^\circ$.`, R`$z_k=2\,\text{cis}(30^\circ+90^\circ k)$: הארגומנטים $30^\circ,120^\circ,210^\circ,300^\circ$.`, R`ברביע הראשון: $2\,\text{cis}\,30^\circ=\sqrt3+i$.`] },
          { points: 5, review: 'complex/05-roots', prompt: R`נמקו מדוע כל פתרונות המשוואה נמצאים על המקום הגאומטרי, וחשבו את שטח המרובע שהם יוצרים.`, answer: n(8, '8'), hints: ['איזה מרובע מתקבל? מה אורך האלכסון?'], solution: [R`המודול של כל פתרון הוא $2$, ולכן כולם על המעגל $x^2+y^2=4$.`, R`הזווית בין סמוכים היא $90^\circ$, ולכן זה ריבוע שאלכסונו $4$. שטחו $\frac{4\cdot4}2=8$.`] },
          { points: 6, review: 'complex/04-de-moivre', prompt: R`$w$ הוא הפתרון מהרביע הראשון. מהו $n$ הטבעי הקטן ביותר שעבורו $w^n$ מספר ממשי שלילי?`, answer: n(6, '6'), hints: [R`לפי דה־מואבר, מהו הארגומנט של $w^n$?`], solution: [R`$w^n=2^n\,\text{cis}(30^\circ n)$.`, R`דרוש $30n=180+360k$. הקטן ביותר: $n=6$, ואז $w^6=-64$.`] },
          { points: 6, review: 'complex/03-polar-form', prompt: R`כופלים את ארבעת הפתרונות ב־$1+i$. מהו שטח המרובע החדש?`, answer: n(16, '16'), hints: [R`כפל במספר מרוכב הוא סיבוב ומתיחה. פי כמה גדל כל אורך?`], solution: [R`$1+i=\sqrt2\,\text{cis}\,45^\circ$. הריבוע מסתובב ב־$45^\circ$ וכל אורך גדל פי $\sqrt2$.`, R`השטח גדל פי $2$: $16$.`] },
        ] }),
      question(4, { id: 'mock-2-q4', topic: 'exp-log', lesson: 'exp-log/05-derivative-graphs', title: 'מהנגזרת אל הפונקציה',
        stem: R`נתונה פונקציית הנגזרת $f'(x)=(x^2-4)e^{-x}$. הישר $y=0$ הוא אסימפטוטה אופקית של $f(x)$ כש־$x\to\infty$.`, parts: [
          { points: 6, prompt: R`מהו שיעור ה־$x$ של נקודת המקסימום של $f$?`, answer: n(-2, '-2'), hints: [R`$e^{-x}>0$. מה הסימן של $x^2-4$?`], solution: [R`$f'=0$ ב־$x=\pm2$. $f'>0$ עבור $x\lt-2$ ועבור $x>2$, שלילית ביניהן.`, R`מקסימום ב־$x=-2$, מינימום ב־$x=2$.`] },
          { points: 7, prompt: R`הראו ש־$f(x)=-(x^2+2x-2)e^{-x}$.`, answer: open(R`הנגזרת של הביטוי שווה ל־$f'(x)$, ומהאסימפטוטה $C=0$`), hints: ['גזרו את הביטוי. אחר כך טפלו בקבוע האינטגרציה.'], solution: [R`$\left(-(x^2+2x-2)e^{-x}\right)'=-(2x+2)e^{-x}+(x^2+2x-2)e^{-x}=(x^2-4)e^{-x}$.`, R`לכן $f(x)=-(x^2+2x-2)e^{-x}+C$. כש־$x\to\infty$ המחובר הראשון שואף ל־$0$, ולכן $f\to C$. מהנתון $C=0$.`] },
          { points: 7, prompt: R`חשבו את השטח הכלוא בין הגרף של $f'$ לציר $x$ בקטע $-2\le x\le2$.`, answer: n(2 * E ** 2 + 6 * exp(-2), R`2e^2+\frac{6}{e^2}`), hints: [R`הנגזרת שלילית בקטע. השטח הוא הפרש ערכים של $f$.`], solution: [R`$f(-2)=2e^2$, $f(2)=-6e^{-2}$.`, R`השטח: $f(-2)-f(2)=2e^2+\dfrac6{e^2}\approx15.59$.`] },
          { points: 6, prompt: R`כמה פתרונות יש למשוואה $f(x)=1$?`, answer: n(2, '2'), hints: ['סרטטו סקיצה. מה קורה משמאל?'], solution: [R`כש־$x\to-\infty$, $f\to-\infty$. $f$ עולה עד $2e^2\approx14.8$, יורדת עד $-0.81$, ואז עולה לעבר $0$ מלמטה.`, R`הישר $y=1$ חותך פעם אחת בעלייה ופעם אחת בירידה: $2$ פתרונות.`] },
          { points: 7, prompt: R`ל־$f$ שתי נקודות פיתול. מהו שיעור ה־$x$ הגדול מביניהן?`, answer: n(1 + sqrt(5), R`1+\sqrt5`), hints: [R`גזרו את $f'$.`], solution: [R`$f''(x)=2x\,e^{-x}-(x^2-4)e^{-x}=-(x^2-2x-4)e^{-x}$.`, R`$x=1\pm\sqrt5$, ו־$f''$ מחליפה סימן בשתיהן. הגדול: $1+\sqrt5\approx3.24$.`] },
        ] }),
      question(5, { id: 'mock-2-q5', topic: 'exp-log', lesson: 'exp-log/03-investigation', title: 'ריבוע של לוגריתם עם פרמטר',
        stem: R`נתונה הפונקציה $f(x)=x(\ln x-a)^2$, כאשר $a$ פרמטר. לפונקציה נקודת מינימום שבה $x=e^2$.`, parts: [
          { points: 6, prompt: R`מצאו את $a$.`, answer: n(2, '2'), hints: [R`הפונקציה אינה שלילית. מתי היא מתאפסת?`], solution: [R`$f'(x)=(\ln x-a)^2+x\cdot2(\ln x-a)\cdot\frac1x=(\ln x-a)(\ln x-a+2)$.`, R`אפסים: $x=e^a$ ו־$x=e^{a-2}$. סימן $f'$: חיובי, שלילי, חיובי, ולכן המינימום ב־$x=e^a$.`, R`$e^a=e^2$, ולכן $a=2$.`] },
          { points: 5, prompt: 'מהו שיעור ה־$y$ של נקודת המקסימום המקומי?', answer: n(4, '4'), hints: [R`המקסימום ב־$x=e^{a-2}$.`], solution: [R`$x=e^0=1$ ו־$f(1)=1\cdot(0-2)^2=4$.`] },
          { points: 6, prompt: R`מצאו את שיעור ה־$x$ של נקודת הפיתול.`, answer: n(E, 'e'), hints: [R`$f'(x)=\ln x(\ln x-2)$`], solution: [R`$f'(x)=\ln^2x-2\ln x$, ולכן $f''(x)=\dfrac{2\ln x-2}{x}$.`, R`מתאפסת ומחליפה סימן ב־$\ln x=1$, כלומר $x=e$. הנקודה היא $(e,e)$.`] },
          { points: 6, prompt: R`לאילו ערכי $k$ יש למשוואה $f(x)=k$ בדיוק שלושה פתרונות?`, answer: pick(1, R`$k>4$`, R`$0\lt k\lt4$`, R`$0\le k\le4$`, R`$k\lt4$`), hints: [R`מה קורה ל־$f$ כש־$x\to0^+$?`], solution: [R`כש־$x\to0^+$, $f(x)\to0$. הפונקציה עולה ל־$4$, יורדת ל־$0$ ב־$x=e^2$ ועולה לאינסוף.`, R`עבור $0\lt k\lt4$ ישר אופקי חותך כל ענף פעם אחת. עבור $k=0$ יש פתרון אחד ועבור $k=4$ שניים.`] },
          { points: 5, review: 'exp-log/05-derivative-graphs', prompt: R`חשבו את השטח המוגבל על ידי גרף הנגזרת $f'(x)$, ציר $x$ והישר $x=e$, עבור $1\le x\le e$.`, answer: n(4 - E, R`4-e`), hints: [R`$f'$ שלילית בקטע.`], solution: [R`השטח הוא $f(1)-f(e)=4-e\approx1.28$.`] },
          { points: 5, prompt: 'סרטטו סקיצה של גרף הפונקציה.', answer: open(R`תחום $x>0$; עולה מ"חור" ב־$(0,0)$ למקסימום $(1,4)$, יורדת דרך הפיתול $(e,e)$ למינימום $(e^2,0)$, ואז עולה לאינסוף`), hints: ['סמנו קודם את שלוש הנקודות שמצאתם.'], solution: [R`אין אסימפטוטה אנכית: ליד $x=0$ הערכים מתקרבים ל־$0$.`, R`הפונקציה קעורה כלפי מטה עד $x=e$ וכלפי מעלה אחריה.`] },
        ] }),
    ],
  },
  {
    id: 'mock-3', title: 'מתכונת 3', blurb: 'היפרבולה ומעגל, וקטורים בפירמידה, ספירלה מתכנסת, דעיכה של שני חומרים, לוגריתם של מנה.',
    questions: [
      question(1, { id: 'mock-3-q1', topic: 'analytic', lesson: 'analytic/04-hyperbola', title: 'היפרבולה ומעגל משיק לאסימפטוטות',
        stem: R`נתונה ההיפרבולה $\dfrac{x^2}9-\dfrac{y^2}{16}=1$. $F$ הוא המוקד הימני שלה ו־$O$ ראשית הצירים.`, parts: [
          { points: 5, prompt: R`מהו שיעור ה־$x$ של $F$?`, answer: n(5, '5'), hints: [R`בהיפרבולה $c^2=a^2+b^2$.`], solution: [R`$c=\sqrt{9+16}=5$, ולכן $F(5,0)$.`] },
          { points: 7, review: 'analytic/01-line-and-circle', prompt: R`מעגל שמרכזו $F$ משיק לשתי האסימפטוטות. מהו הרדיוס שלו?`, answer: n(4, '4'), hints: [R`כתבו אסימפטוטה בצורה $4x-3y=0$.`], solution: [R`האסימפטוטות: $y=\pm\frac43x$.`, R`$R=\dfrac{|4\cdot5-3\cdot0|}{\sqrt{16+9}}=\dfrac{20}5=4$. זהו גם $b$, ולא במקרה: המרחק ממוקד לאסימפטוטה תמיד שווה $b$.`] },
          { points: 7, review: 'analytic/01-line-and-circle', prompt: R`$T_1$ היא נקודת ההשקה ברביע הראשון. מהו שיעור ה־$x$ שלה?`, answer: n(1.8, R`\frac95`), hints: [R`$FT_1$ מאונך לאסימפטוטה.`], solution: [R`הישר $FT_1$: $y=-\frac34(x-5)$.`, R`$\frac43x=-\frac34x+\frac{15}4$. נכפול ב־$12$: $16x=-9x+45$, ולכן $x=\frac95$ ו־$y=\frac{12}5$.`] },
          { points: 6, prompt: R`$T_2$ היא נקודת ההשקה השנייה. חשבו את שטח המרובע $OT_1FT_2$.`, answer: n(12, '12'), hints: [R`המרובע מורכב משני משולשים ישרי זווית.`], solution: [R`$OF=5$, $FT_1=4$, ולכן $OT_1=3$.`, R`השטח: $2\cdot\frac{3\cdot4}2=12$.`] },
          { points: 8, review: 'analytic/05-loci', prompt: R`$P$ נקודה כלשהי על ההיפרבולה. מצאו את משוואת המקום הגאומטרי של אמצעי הקטעים $OP$, וקבעו איזו צורה הוא.`, answer: open(R`$\dfrac{x^2}{2.25}-\dfrac{y^2}4=1$, היפרבולה עם אותן אסימפטוטות`), hints: [R`$P(2x,2y)$`], solution: [R`אם $M(x,y)$ האמצע, אז $P(2x,2y)$.`, R`$\dfrac{4x^2}9-\dfrac{4y^2}{16}=1$, כלומר $\dfrac{x^2}{2.25}-\dfrac{y^2}4=1$.`, R`היפרבולה קנונית עם $a=1.5$, $b=2$. היחס $\frac ba=\frac43$ נשמר, ולכן האסימפטוטות זהות.`] },
        ] }),
      question(2, { id: 'mock-3-q2', topic: 'vectors', lesson: 'vectors/01-geometric-vectors', title: 'וקטורים בפירמידה שבסיסה מלבן',
        stem: R`בפירמידה $SABCD$ הבסיס $ABCD$ הוא מלבן, והמקצוע $SA$ מאונך לבסיס. נסמן $\overrightarrow{AB}=\underline u$, $\overrightarrow{AD}=\underline v$, $\overrightarrow{AS}=\underline w$. נתון: $|\underline u|=4$, $|\underline v|=3$, $|\underline w|=6$. $M$ היא אמצע $SC$.`, parts: [
          { points: 5, prompt: R`הביעו את $\overrightarrow{AM}$ באמצעות $\underline u$, $\underline v$, $\underline w$.`, answer: open(R`$\overrightarrow{AM}=\frac12\underline u+\frac12\underline v+\frac12\underline w$`), hints: [R`$\overrightarrow{AM}=\frac12\left(\overrightarrow{AS}+\overrightarrow{AC}\right)$`], solution: [R`$\overrightarrow{AC}=\underline u+\underline v$.`, R`$M$ אמצע $SC$, ולכן $\overrightarrow{AM}=\frac12(\underline w+\underline u+\underline v)$.`] },
          { points: 8, review: 'vectors/02-dot-product', prompt: R`$N$ נקודה על $SB$ כך ש־$\overrightarrow{SN}=k\,\overrightarrow{SB}$, ונתון ש־$AN\perp SB$. מצאו את $k$.`, answer: n(9 / 13, R`\frac{9}{13}`), hints: [R`הביעו את $\overrightarrow{AN}$ באמצעות $\underline u$, $\underline w$ ו־$k$, והשוו את המכפלה הסקלרית לאפס.`],
            solution: [R`$\overrightarrow{SB}=\underline u-\underline w$, ולכן $\overrightarrow{AN}=\underline w+k(\underline u-\underline w)=k\underline u+(1-k)\underline w$.`, R`$\underline u\cdot\underline w=0$, ולכן $\overrightarrow{AN}\cdot\overrightarrow{SB}=16k-36(1-k)=0$.`, R`$52k=36$, $k=\frac9{13}$.`] },
          { points: 8, review: 'vectors/02-dot-product', prompt: R`מצאו את הזווית בין הישרים $AM$ ו־$SD$. (במעלות)`, answer: n(deg(acos(13.5 / ((sqrt(61) / 2) * sqrt(45)))), R`58.98`, 0.1), hints: [R`זווית בין ישרים היא חדה: קחו ערך מוחלט במונה.`],
            solution: [R`$\overrightarrow{SD}=\underline v-\underline w$, $|\overrightarrow{SD}|=\sqrt{9+36}=\sqrt{45}$.`, R`$|\overrightarrow{AM}|=\frac12\sqrt{16+9+36}=\frac{\sqrt{61}}2$.`, R`$\overrightarrow{AM}\cdot\overrightarrow{SD}=\frac12(9-36)=-13.5$.`, R`$\cos\alpha=\dfrac{13.5}{\frac{\sqrt{61}}2\cdot\sqrt{45}}\approx0.515$, ולכן $\alpha\approx58.98^\circ$.`] },
          { points: 4, review: 'space/02-areas-and-volumes', prompt: 'חשבו את נפח הפירמידה.', answer: n(24, '24'), hints: [R`$SA$ הוא הגובה.`], solution: [R`$V=\dfrac{4\cdot3\cdot6}3=24$.`] },
          { points: 8, review: 'vectors/05-distances', prompt: R`חשבו את המרחק של $A$ מהמישור $SBD$.`, answer: n(12 / sqrt(29), R`\frac{12}{\sqrt{29}}`), hints: [R`הציבו מערכת צירים ב־$A$: $B(4,0,0)$, $D(0,3,0)$, $S(0,0,6)$.`],
            solution: [R`המישור דרך שלוש נקודות על הצירים: $\dfrac x4+\dfrac y3+\dfrac z6=1$, כלומר $3x+4y+2z-12=0$.`, R`$d=\dfrac{|-12|}{\sqrt{9+16+4}}=\dfrac{12}{\sqrt{29}}\approx2.23$.`] },
        ] }),
      question(3, { id: 'mock-3-q3', topic: 'complex-sequences', lesson: 'complex-sequences/02-sums', title: 'ספירלה מתכנסת',
        stem: R`בסדרה הנדסית של מספרים מרוכבים $a_1=16$ והמנה היא $q=\dfrac{1+i}2$. $A_n$ היא הנקודה המייצגת את $a_n$ במישור גאוס, ו־$O$ ראשית הצירים.`, parts: [
          { points: 5, review: 'complex/04-de-moivre', prompt: R`חשבו את $a_5$.`, answer: z(-4, 0, '-4'), hints: [R`$q=\frac{\sqrt2}2\,\text{cis}\,45^\circ$`], solution: [R`$q^4=\left(\frac{\sqrt2}2\right)^4\text{cis}\,180^\circ=-\frac14$.`, R`$a_5=16q^4=-4$.`] },
          { points: 7, review: 'complex-sequences/01-spirals', prompt: R`הוכיחו שהמשולש $OA_1A_2$ הוא ישר זווית ושווה שוקיים, ושכל המשולשים $OA_nA_{n+1}$ דומים לו.`, answer: open(R`$|a_2|=|a_2-a_1|=8\sqrt2$ ו־$|a_1|=16$; המעבר בין משולשים הוא כפל ב־$q$`), hints: [R`חשבו את $a_2$ ואת $|a_2-a_1|$.`],
            solution: [R`$a_2=8+8i$. $|a_2|=8\sqrt2$, $|a_2-a_1|=|-8+8i|=8\sqrt2$.`, R`$OA_2=A_1A_2$, ו־$\left(8\sqrt2\right)^2+\left(8\sqrt2\right)^2=256=16^2$, ולכן הזווית ב־$A_2$ ישרה.`, R`המשולש $OA_{n+1}A_{n+2}$ מתקבל מ־$OA_nA_{n+1}$ על ידי כפל ב־$q$: סיבוב ב־$45^\circ$ והקטנה פי $\sqrt2$. לכן כולם דומים.`] },
          { points: 7, prompt: R`חשבו את סכום השטחים של כל המשולשים $OA_1A_2,\;OA_2A_3,\;OA_3A_4,\dots$`, answer: n(128, '128'), hints: [R`פי כמה קטן השטח ממשולש למשולש?`], solution: [R`השטח הראשון: $\frac12\left(8\sqrt2\right)^2=64$.`, R`יחס השטחים הוא $|q|^2=\frac12$.`, R`$S=\dfrac{64}{1-\frac12}=128$.`] },
          { points: 7, prompt: R`חשבו את האורך הכולל של הקו השבור האינסופי $A_1A_2A_3\dots$`, answer: n(16 * (sqrt(2) + 1), R`16(\sqrt2+1)`), hints: [R`אורכי הקטעים הם סדרה הנדסית שהמנה שלה $|q|$.`], solution: [R`$A_1A_2=8\sqrt2$, והמנה $|q|=\frac1{\sqrt2}$.`, R`$L=\dfrac{8\sqrt2}{1-\frac1{\sqrt2}}=\dfrac{16}{\sqrt2-1}=16(\sqrt2+1)\approx38.63$.`] },
          { points: 7, review: 'complex-sequences/01-spirals', prompt: R`מהו $n$ הקטן ביותר שעבורו $A_n$ נמצאת במרחק קטן מ־$0.01$ מהראשית?`, answer: n(23, '23'), hints: [R`$|a_n|=16\cdot\left(\frac1{\sqrt2}\right)^{n-1}$`], solution: [R`$16\cdot2^{-(n-1)/2}\lt0.01$, כלומר $2^{(n-1)/2}>1600$.`, R`$n-1>\dfrac{2\ln1600}{\ln2}\approx21.29$, ולכן $n=23$.`] },
        ] }),
      question(4, { id: 'mock-3-q4', topic: 'growth', lesson: 'growth/01-models', title: 'שני חומרים דועכים',
        stem: R`כמותו של חומר א דועכת באופן מעריכי. בתחילת המדידה היו ממנו $500$ גרם, ובכל $4$ ימים הכמות קטנה ב־$20\%$.`, parts: [
          { points: 6, review: 'growth/01-models/05-two-measurements', prompt: 'בכמה אחוזים קטנה הכמות של חומר א בכל יום?', answer: n(100 * (1 - 0.8 ** 0.25), R`5.43\%`, 0.03), hints: [R`$q^4=0.8$`], solution: [R`$q=0.8^{1/4}\approx0.9457$.`, R`הדעיכה היא כ־$5.43\%$ ביום.`] },
          { points: 6, review: 'growth/01-models/04-half-life', prompt: 'מהו זמן מחצית החיים של חומר א, בימים?', answer: n((4 * log(0.5)) / log(0.8), R`12.43`, 0.03), hints: [R`$0.8^{T/4}=0.5$`], solution: [R`$T=4\cdot\dfrac{\ln0.5}{\ln0.8}\approx12.43$ ימים.`] },
          { points: 6, review: 'growth/01-models/03-time', prompt: R`כעבור כמה ימים יישארו $100$ גרם מחומר א?`, answer: n((4 * log(0.2)) / log(0.8), R`28.85`, 0.05), hints: [R`$500\cdot0.8^{t/4}=100$`], solution: [R`$0.8^{t/4}=0.2$, ולכן $t=4\cdot\dfrac{\ln0.2}{\ln0.8}\approx28.85$.`] },
          { points: 8, review: 'growth/01-models/06-compare', prompt: R`בתחילת המדידה היו $300$ גרם של חומר ב, שזמן מחצית החיים שלו $20$ ימים. כעבור כמה ימים היו הכמויות שוות?`, answer: n(log(5 / 3) / (log(0.5) / 20 - log(0.8) / 4), R`24.18`, 0.06), hints: [R`הפעילו $\ln$ על שני האגפים וקבלו משוואה ליניארית ב־$t$.`],
            solution: [R`$500\cdot0.8^{t/4}=300\cdot0.5^{t/20}$.`, R`$\ln\frac53=t\left(\dfrac{\ln0.5}{20}-\dfrac{\ln0.8}4\right)$.`, R`$t\approx\dfrac{0.5108}{0.02113}\approx24.18$ ימים.`] },
          { points: 7, review: 'growth/01-models/07-rate-of-change', prompt: 'ברגע שבו הכמויות שוות, פי כמה גדול קצב הדעיכה הרגעי של חומר א מזה של חומר ב?', answer: n(log(0.8) / 4 / (log(0.5) / 20), R`1.61`, 0.01), hints: [R`$f'(t)=f(t)\ln q$`], solution: [R`הכמויות שוות, ולכן היחס הוא $\dfrac{\ln q_1}{\ln q_2}=\dfrac{\frac14\ln0.8}{\frac1{20}\ln0.5}\approx1.61$.`] },
        ] }),
      question(5, { id: 'mock-3-q5', topic: 'exp-log', lesson: 'exp-log/02-logarithmic', title: 'לוגריתם של מנה',
        stem: R`נתונה הפונקציה $f(x)=\ln\dfrac{x+a}{x-a}$, כאשר $a>0$ פרמטר. הגרף עובר בנקודה $(4,\ln3)$.`, parts: [
          { points: 4, prompt: R`מצאו את $a$.`, answer: n(2, '2'), hints: [R`$\dfrac{4+a}{4-a}=3$`], solution: [R`$4+a=12-3a$, ולכן $a=2$.`] },
          { points: 5, prompt: 'מהו תחום ההגדרה?', answer: pick(0, R`$x\lt-2$ או $x>2$`, R`$-2\lt x\lt2$`, R`$x>2$`, R`$x\neq\pm2$`), hints: ['למנה ולמכפלה של אותם ביטויים יש אותו סימן.'], solution: [R`$\dfrac{x+2}{x-2}>0$ שקול ל־$(x+2)(x-2)>0$.`, R`$x\lt-2$ או $x>2$.`] },
          { points: 6, review: 'exp-log/03-investigation', prompt: 'הוכיחו שהפונקציה אי־זוגית ושהיא יורדת בכל אחד מחלקי התחום.', answer: open(R`$f(-x)=\ln\dfrac{x-2}{x+2}=-f(x)$; $\;f'(x)=\dfrac{-4}{x^2-4}\lt0$ בתחום`), hints: [R`$\ln\frac1u=-\ln u$`], solution: [R`$f(-x)=\ln\dfrac{-x+2}{-x-2}=\ln\dfrac{x-2}{x+2}=-f(x)$, והתחום סימטרי.`, R`$f'(x)=\dfrac1{x+2}-\dfrac1{x-2}=\dfrac{-4}{x^2-4}$. בתחום $x^2>4$, ולכן $f'\lt0$.`] },
          { points: 5, prompt: R`מהו שיפוע המשיק בנקודה שבה $x=4$?`, answer: n(-1 / 3, R`-\frac13`, 0.004), hints: ['השתמשו בנגזרת מהסעיף הקודם.'], solution: [R`$f'(4)=\dfrac{-4}{12}=-\dfrac13$.`] },
          { points: 8, review: 'exp-log/04-integrals', prompt: R`גזרו את $G(x)=(x+2)\ln(x+2)-(x-2)\ln(x-2)$, ובעזרת התוצאה חשבו את השטח המוגבל על ידי הגרף של $f$, ציר $x$ והישרים $x=3$, $x=4$.`, answer: n(6 * log(6) - 2 * LN2 - 5 * log(5), R`6\ln6-2\ln2-5\ln5`), hints: [R`$(u\ln u)'=u'(\ln u+1)$`],
            solution: [R`$G'(x)=\ln(x+2)+1-\ln(x-2)-1=f(x)$ עבור $x>2$.`, R`$f>0$ עבור $x>2$, ולכן השטח הוא $G(4)-G(3)=(6\ln6-2\ln2)-(5\ln5-1\cdot\ln1)$.`, R`$\approx1.32$.`] },
          { points: 5, review: 'exp-log/03-investigation', prompt: R`נגדיר $h(x)=e^{f(x)}$. לגרף של $h$ אסימפטוטה אופקית $y=k$. מהו $k$?`, answer: n(1, '1'), hints: [R`פשטו את $h$.`], solution: [R`$h(x)=\dfrac{x+2}{x-2}\to1$ כש־$x\to\pm\infty$.`] },
        ] }),
    ],
  },
  {
    id: 'mock-4', title: 'מתכונת 4', blurb: 'מעגלים משיקים ופרבולה, ישר ומישור במרחב, שורשים כסדרה הנדסית, פונקציה מעריכית עם פרמטר, איקס חלקי לוגריתם.',
    questions: [
      question(1, { id: 'mock-4-q1', topic: 'analytic', lesson: 'analytic/05-loci', title: 'מעגל, מעגלים משיקים ופרבולה',
        stem: R`נתונות הנקודות $A(-4,0)$ ו־$B(4,0)$. הנקודה $P$ מקיימת $PA=3\,PB$.`, parts: [
          { points: 7, prompt: R`הראו שהמקום הגאומטרי של הנקודות $P$ הוא מעגל שמרכזו $(5,0)$. מהו הרדיוס שלו?`, answer: n(3, '3'), hints: [R`$PA^2=9PB^2$`], solution: [R`$(x+4)^2+y^2=9(x-4)^2+9y^2$.`, R`$8x^2+8y^2-80x+128=0$, כלומר $x^2+y^2-10x+16=0$.`, R`$(x-5)^2+y^2=9$. הרדיוס $3$.`] },
          { points: 4, review: 'analytic/01-line-and-circle', prompt: R`מראשית הצירים $O$ העבירו משיק למעגל, הנוגע בו ברביע הראשון בנקודה $T$. מהו אורך $OT$?`, answer: n(4, '4'), hints: ['הרדיוס מאונך למשיק.'], solution: [R`במשולש ישר זווית שבו היתר $5$ וניצב $3$: $OT=\sqrt{25-9}=4$.`] },
          { points: 5, review: 'analytic/01-line-and-circle', prompt: R`מהו שיעור ה־$x$ של $T$?`, answer: n(3.2, '3.2'), hints: [R`מהו $\cos$ הזווית בין $OT$ לציר $x$?`], solution: [R`אם $\alpha$ הזווית בין $OT$ לציר $x$, אז $\cos\alpha=\frac45$ ו־$\sin\alpha=\frac35$.`, R`$T\left(4\cdot\frac45,\,4\cdot\frac35\right)=(3.2,\,2.4)$.`] },
          { points: 8, prompt: R`מעגל שמרכזו $M$ משיק מבחוץ למעגל מהסעיף הראשון, ומשיק גם לישר $x=-2$. מצאו את משוואת המקום הגאומטרי של הנקודות $M$.`, answer: open(R`$y^2=20x$, פרבולה שמוקדה $(5,0)$`), hints: [R`סמנו ב־$r$ את רדיוס המעגל. מהו המרחק של $M$ מ־$(5,0)$, ומהו המרחק שלה מהישר?`, R`מאיזה ישר נמצאת $M$ במרחק $r+3$?`],
            solution: [R`אם $r$ הוא רדיוס המעגל שמרכזו $M(x,y)$, אז המרחק מ־$M$ לנקודה $(5,0)$ הוא $r+3$. המעגל הנתון נמצא כולו מימין לישר $x=-2$, ולכן גם $M$ מימין לו, ומתקיים $x+2=r$.`, R`לכן $\sqrt{(x-5)^2+y^2}=x+5$: מרחקי $M$ מהנקודה $(5,0)$ ומהישר $x=-5$ שווים.`, R`$x^2-10x+25+y^2=x^2+10x+25$, ולכן $y^2=20x$. זו פרבולה קנונית עם $p=10$.`] },
          { points: 9, review: 'analytic/02-parabola', prompt: R`לפרבולה שמצאתם העבירו משיק המקביל לישר $OT$. חשבו את המרחק בין המשיק לישר $OT$.`, answer: n(16 / 3, R`\frac{16}{3}`), hints: [R`מהו שיפוע $OT$?`, R`שיפוע המשיק בנקודה $(x_0,y_0)$ שעל הפרבולה הוא $\frac p{y_0}$.`],
            solution: [R`שיפוע $OT$ הוא $\dfrac{2.4}{3.2}=\dfrac34$.`, R`מהמשוואה $y\,y_0=10(x+x_0)$ שיפוע המשיק הוא $\dfrac{10}{y_0}=\dfrac34$, ולכן $y_0=\dfrac{40}3$ ו־$x_0=\dfrac{y_0^2}{20}=\dfrac{80}9$.`, R`המשיק: $\dfrac{40}3y=10x+\dfrac{800}9$, כלומר $3x-4y+\dfrac{80}3=0$. הישר $OT$: $3x-4y=0$.`, R`$d=\dfrac{80/3}{\sqrt{9+16}}=\dfrac{16}3$.`] },
        ] }),
      question(2, { id: 'mock-4-q2', topic: 'vectors', lesson: 'vectors/04-relations-and-angles', title: 'היטל על מישור ופירמידה',
        stem: R`נתונים המישור $\pi:\;2x-y+2z-6=0$ והנקודה $A(5,0,7)$. $H$ היא היטל $A$ על המישור $\pi$. הישר $\ell:\;\underline x=(5,0,7)+t(-1,1,0)$ חותך את $\pi$ בנקודה $B$.`, parts: [
          { points: 5, review: 'vectors/05-distances', prompt: R`חשבו את המרחק של $A$ מהמישור $\pi$.`, answer: n(6, '6'), hints: ['נוסחת מרחק נקודה ממישור.'], solution: [R`$\dfrac{|10-0+14-6|}{\sqrt{4+1+4}}=\dfrac{18}3=6$.`] },
          { points: 6, review: 'vectors/03-lines-and-planes', prompt: R`מצאו את $H$. רשמו את שיעור ה־$z$ שלה.`, answer: n(3, '3'), hints: [R`$AH$ מקביל לנורמל $(2,-1,2)$.`], solution: [R`$H=(5+2s,\,-s,\,7+2s)$. הצבה במישור: $18+9s=0$, ולכן $s=-2$.`, R`$H(1,2,3)$.`] },
          { points: 7, prompt: R`מצאו את הזווית בין הישר $\ell$ למישור $\pi$. (במעלות)`, answer: n(45, '45', 0.1), hints: [R`$\sin\beta=\dfrac{|\underline n\cdot\underline u|}{|\underline n||\underline u|}$`], solution: [R`$(2,-1,2)\cdot(-1,1,0)=-3$, $|\underline n|=3$, $|\underline u|=\sqrt2$.`, R`$\sin\beta=\dfrac3{3\sqrt2}=\dfrac1{\sqrt2}$, ולכן $\beta=45^\circ$.`] },
          { points: 8, review: 'vectors/03-lines-and-planes', prompt: R`$C$ נקודה במישור $\pi$ כך ש־$HC\perp HB$. נפח הפירמידה $AHBC$ הוא $36$, ושיעור ה־$x$ של $C$ חיובי. מצאו את שיעור ה־$x$ של $C$.`, answer: n(5, '5'), hints: [R`מצאו את $B$ ואת $HB$.`, R`הכיוון של $HC$ מאונך גם לנורמל וגם ל־$\overrightarrow{HB}$.`],
            solution: [R`$B$: $2(5-t)-t+14-6=0$, ולכן $t=6$ ו־$B(-1,6,7)$. $\overrightarrow{HB}=(-2,4,4)$, $HB=6$.`, R`$V=\frac13\cdot AH\cdot\frac{HB\cdot HC}2=\frac13\cdot6\cdot3HC=6HC=36$, ולכן $HC=6$.`, R`וקטור המאונך ל־$(2,-1,2)$ ול־$(-1,2,2)$ הוא $(2,2,-1)$, ואורכו $3$. לכן $\overrightarrow{HC}=\pm2(2,2,-1)$.`, R`$C(5,6,1)$ או $C(-3,-2,5)$. שיעור $x$ חיובי: $x=5$.`] },
          { points: 7, prompt: R`מצאו את הזווית בין המישור $ABC$ למישור $\pi$. (במעלות)`, answer: n(deg(atan(sqrt(2))), R`54.74`, 0.1), hints: [R`הורידו גובה מ־$H$ ל־$BC$ במשולש $HBC$.`], solution: [R`משולש $HBC$ ישר זווית ושווה שוקיים עם ניצבים $6$. הגובה ליתר, $HK$, אורכו $3\sqrt2$.`, R`$AH\perp\pi$ ו־$HK\perp BC$, ולכן גם $AK\perp BC$ והזווית היא $\angle AKH$.`, R`$\tan\angle AKH=\dfrac6{3\sqrt2}=\sqrt2$, ולכן $54.74^\circ$.`] },
        ] }),
      question(3, { id: 'mock-4-q3', topic: 'complex-sequences', lesson: 'complex-sequences/03-roots-as-sequence', title: 'שורשים כסדרה הנדסית',
        stem: R`נתונה המשוואה $z^6=-64$. הפתרונות, מסודרים לפי ארגומנט עולה בין $0^\circ$ ל־$360^\circ$, הם $w_1,w_2,\dots,w_6$.`, parts: [
          { points: 6, review: 'complex/05-roots', prompt: R`מצאו את $w_1$ בהצגה אלגברית.`, answer: z(sqrt(3), 1, R`\sqrt3+i`), hints: [R`$-64=64\,\text{cis}\,180^\circ$`], solution: [R`$w_k=2\,\text{cis}\left(30^\circ+60^\circ(k-1)\right)$.`, R`$w_1=2\,\text{cis}\,30^\circ=\sqrt3+i$.`] },
          { points: 6, prompt: R`הוכיחו ש־$w_1,\dots,w_6$ הם סדרה הנדסית, ומצאו באמצעות נוסחת הסכום את $w_1+w_2+\dots+w_6$.`, answer: n(0, '0'), hints: [R`מהי המנה? מהי $q^6$?`], solution: [R`$\dfrac{w_{k+1}}{w_k}=\text{cis}\,60^\circ$, קבוע. לכן זו סדרה הנדסית עם $q=\text{cis}\,60^\circ$.`, R`$q^6=\text{cis}\,360^\circ=1$, ולכן $S_6=w_1\cdot\dfrac{q^6-1}{q-1}=0$.`] },
          { points: 6, prompt: R`חשבו את $w_1+w_2+w_3$.`, answer: z(0, 4, '4i'), hints: [R`הארגומנטים הם $30^\circ,90^\circ,150^\circ$.`], solution: [R`$(\sqrt3+i)+2i+(-\sqrt3+i)=4i$.`] },
          { points: 6, review: 'complex/05-roots', prompt: 'חשבו את שטח המצולע שקודקודיו הם ששת הפתרונות.', answer: n(6 * sqrt(3), R`6\sqrt3`), hints: ['משושה משוכלל מורכב משישה משולשים שווי צלעות.'], solution: [R`משושה משוכלל שרדיוסו $2$: $6\cdot\dfrac{2^2\sqrt3}4=6\sqrt3\approx10.39$.`] },
          { points: 9, review: 'complex-sequences/02-sums', prompt: R`נגדיר $b_n=w_1^{\,n}$. חשבו את $b_3+b_6+b_9+b_{12}$.`, answer: z(4032, -504, R`4032-504i`), hints: [R`זו סדרה הנדסית שאיברה הראשון ומנתה הם $w_1^3$.`], solution: [R`$w_1^3=8\,\text{cis}\,90^\circ=8i$.`, R`$S_4=8i\cdot\dfrac{(8i)^4-1}{8i-1}=8i\cdot\dfrac{4095}{8i-1}$.`, R`$\dfrac{8i}{8i-1}=\dfrac{8i(-1-8i)}{65}=\dfrac{64-8i}{65}$, ו־$\dfrac{4095}{65}=63$.`, R`$S_4=63(64-8i)=4032-504i$.`] },
        ] }),
      question(4, { id: 'mock-4-q4', topic: 'exp-log', lesson: 'exp-log/03-investigation', title: 'ריבוע כפול פונקציה מעריכית',
        stem: R`נתונה הפונקציה $f(x)=(x+a)^2e^{-x}$, כאשר $a$ פרמטר. נקודת המקסימום של הפונקציה נמצאת על ציר $y$.`, parts: [
          { points: 7, prompt: R`מצאו את $a$.`, answer: n(2, '2'), hints: [R`הוציאו $(x+a)$ גורם משותף בנגזרת.`, 'יש שתי נקודות קיצון. איזו מהן מקסימום?'], solution: [R`$f'(x)=2(x+a)e^{-x}-(x+a)^2e^{-x}=(x+a)(2-x-a)e^{-x}$.`, R`אפסים: $x=-a$ (שם $f=0$, מינימום) ו־$x=2-a$ (מקסימום).`, R`$2-a=0$, ולכן $a=2$. המקסימום: $(0,4)$.`] },
          { points: 6, prompt: R`מהו שיעור ה־$x$ **החיובי** של נקודת פיתול של $f$?`, answer: n(sqrt(2), R`\sqrt2`), hints: [R`עבור $a=2$: $f'(x)=-(x^2+2x)e^{-x}$.`], solution: [R`$f''(x)=-(2x+2)e^{-x}+(x^2+2x)e^{-x}=(x^2-2)e^{-x}$.`, R`$x=\pm\sqrt2$, ו־$f''$ מחליפה סימן. החיובי: $\sqrt2$.`] },
          { points: 6, prompt: R`לאילו ערכי $k$ יש למשוואה $f(x)=k$ בדיוק שלושה פתרונות?`, answer: pick(0, R`$0\lt k\lt4$`, R`$k>4$`, R`$0\le k\lt4$`, R`$k>0$`), hints: ['מינימום על ציר $x$, מקסימום, ואסימפטוטה מימין.'], solution: [R`משמאל $f\to\infty$. $f$ יורדת ל־$0$ ב־$x=-2$, עולה ל־$4$ ב־$x=0$ ויורדת לעבר $0$ מלמעלה.`, R`$0\lt k\lt4$. עבור $k=0$ יש פתרון אחד בלבד.`] },
          { points: 9, review: 'exp-log/04-integrals', prompt: R`הראו שהפונקציה $G(x)=-(x^2+6x+10)e^{-x}$ היא קדומה של $f$, וחשבו את השטח המוגבל על ידי הגרף והצירים ברביע השני.`, answer: n(2 * E ** 2 - 10, R`2e^2-10`), hints: [R`גבולות האינטגרציה הם $-2$ ו־$0$.`], solution: [R`$G'(x)=-(2x+6)e^{-x}+(x^2+6x+10)e^{-x}=(x^2+4x+4)e^{-x}=f(x)$.`, R`$G(0)-G(-2)=-10+(4-12+10)e^2=2e^2-10\approx4.78$.`] },
          { points: 5, prompt: R`נגדיר $g(x)=\ln f(x)$. מהו תחום ההגדרה של $g$?`, answer: pick(2, R`כל $x$`, R`$x>-2$`, R`$x\neq-2$`, R`$x>0$`), hints: [R`מתי $f(x)>0$?`], solution: [R`$(x+2)^2e^{-x}>0$ לכל $x$ פרט ל־$x=-2$, שם $f=0$.`] },
        ] }),
      question(5, { id: 'mock-4-q5', topic: 'exp-log', lesson: 'exp-log/03-investigation', title: 'איקס חלקי לוגריתם',
        stem: R`נתונה הפונקציה $f(x)=\dfrac{a\,x}{\ln x}$, כאשר $a>0$ פרמטר.`, parts: [
          { points: 4, review: 'exp-log/02-logarithmic', prompt: 'מהו תחום ההגדרה?', answer: pick(3, R`$x>0$`, R`$x>1$`, R`$x\neq1$`, R`$x>0$, $x\neq1$`), hints: ['תנאי אחד מהלוגריתם ואחד מהמכנה.'], solution: [R`$x>0$ בגלל $\ln x$, ו־$\ln x\neq0$, כלומר $x\neq1$.`] },
          { points: 7, prompt: R`ערך הפונקציה בנקודת המינימום שלה הוא $2e$. מצאו את $a$.`, answer: n(2, '2'), hints: ['כלל המנה.'], solution: [R`$f'(x)=\dfrac{a(\ln x-1)}{\ln^2x}$, מתאפסת ב־$x=e$. שלילית לפניה וחיובית אחריה: מינימום.`, R`$f(e)=a\,e=2e$, ולכן $a=2$.`] },
          { points: 7, prompt: R`מצאו את שיעור ה־$x$ של נקודת הפיתול.`, answer: n(E ** 2, R`e^2`), hints: [R`כתבו $f'(x)=\dfrac2{\ln x}-\dfrac2{\ln^2x}$ וגזרו.`], solution: [R`$f''(x)=-\dfrac2{x\ln^2x}+\dfrac4{x\ln^3x}=\dfrac{2(2-\ln x)}{x\ln^3x}$.`, R`מתאפסת ומחליפה סימן ב־$x=e^2$. ב־$x=1$ הקעירות משתנה, אבל הפונקציה לא מוגדרת שם.`] },
          { points: 5, prompt: R`כמה פתרונות יש למשוואה $f(x)=10$?`, answer: n(2, '2'), hints: [R`מה הסימן של $f$ עבור $0\lt x\lt1$?`], solution: [R`עבור $0\lt x\lt1$ הפונקציה שלילית: אין פתרון.`, R`עבור $x>1$ הפונקציה יורדת מאינסוף למינימום $2e\approx5.44$ ועולה לאינסוף. $10>5.44$, ולכן $2$ פתרונות.`] },
          { points: 5, review: 'exp-log/01-exponential', prompt: R`המשיק לגרף בנקודת הפיתול חותך את ציר $y$ בנקודה $(0,m)$. מצאו את $m$.`, answer: n(E ** 2 / 2, R`\frac{e^2}{2}`), hints: [R`$f(e^2)=e^2$`], solution: [R`$f(e^2)=\dfrac{2e^2}2=e^2$ ו־$f'(e^2)=\dfrac{2(2-1)}4=\dfrac12$.`, R`$y=\frac12(x-e^2)+e^2$, ולכן $m=\dfrac{e^2}2\approx3.69$.`] },
          { points: 5, review: 'exp-log/04-integrals', prompt: R`נגדיר $g(x)=\dfrac1{f(x)}$. חשבו את השטח המוגבל על ידי גרף $g$, ציר $x$ והישר $x=e$.`, answer: n(0.25, R`\frac14`), hints: [R`$g(x)=\frac12\ln x\cdot\frac1x$`], solution: [R`$g(x)=\dfrac{\ln x}{2x}$, חותכת את ציר $x$ ב־$x=1$ וחיובית מימין.`, R`$\displaystyle\int_1^e\frac{\ln x}{2x}\,dx=\left[\frac{\ln^2x}4\right]_1^e=\frac14$.`] },
        ] }),
    ],
  },
  {
    id: 'mock-5', title: 'מתכונת 5', blurb: 'מעגל ואליפסה, פירמידה ישרה, סדרה עם מנה מדומה, חיסכון מול ירידת ערך, לוגריתם של ביטוי מעריכי.',
    questions: [
      question(1, { id: 'mock-5-q1', topic: 'analytic', lesson: 'analytic/01-line-and-circle', title: 'מעגל דרך הראשית ואליפסה',
        stem: R`נתון המעגל $(x-4)^2+(y-3)^2=25$. המעגל חותך את הצירים בראשית $O$, בנקודה $A$ על ציר $x$ ובנקודה $B$ על ציר $y$.`, parts: [
          { points: 6, prompt: R`הוכיחו ש־$AB$ הוא קוטר במעגל.`, answer: open(R`$A(8,0)$, $B(0,6)$, ואמצע $AB$ הוא $(4,3)$, מרכז המעגל`), hints: [R`הציבו $y=0$ ואחר כך $x=0$.`], solution: [R`$y=0$: $(x-4)^2=16$, ולכן $A(8,0)$. $x=0$: $(y-3)^2=9$, ולכן $B(0,6)$.`, R`אמצע $AB$ הוא $(4,3)$, המרכז. אפשר גם: $\angle AOB=90^\circ$ היא זווית היקפית, ולכן נשענת על קוטר.`] },
          { points: 5, prompt: R`מהו שיפוע המשיק למעגל בנקודה $O$?`, answer: n(-4 / 3, R`-\frac43`, 0.005), hints: ['המשיק מאונך לרדיוס.'], solution: [R`שיפוע הרדיוס למרכז $(4,3)$ הוא $\frac34$, ולכן שיפוע המשיק הוא $-\frac43$.`] },
          { points: 7, review: 'analytic/03-ellipse', prompt: R`אליפסה קנונית עוברת ב־$A$ וב־$B$. מהו שיעור ה־$x$ של המוקד הימני שלה?`, answer: n(sqrt(28), R`2\sqrt7`), hints: [R`$a=8$, $b=6$`], solution: [R`$\dfrac{x^2}{64}+\dfrac{y^2}{36}=1$.`, R`$c=\sqrt{64-36}=\sqrt{28}=2\sqrt7\approx5.29$.`] },
          { points: 7, review: 'analytic/03-ellipse', prompt: R`הישר העובר בראשית ובמרכז המעגל חותך את האליפסה ברביע הראשון. מהו שיעור ה־$x$ של נקודת החיתוך?`, answer: n(4 * sqrt(2), R`4\sqrt2`), hints: [R`$y=\frac34x$`], solution: [R`$\dfrac{x^2}{64}+\dfrac{9x^2}{16\cdot36}=\dfrac{x^2}{64}+\dfrac{x^2}{64}=1$.`, R`$x^2=32$, ולכן $x=4\sqrt2\approx5.66$.`] },
          { points: 8, review: 'analytic/05-loci', prompt: R`$P$ נקודה על המעגל, $P\neq O$. מצאו את משוואת המקום הגאומטרי של אמצעי המיתרים $OP$.`, answer: open(R`$(x-2)^2+(y-1.5)^2=6.25$, ללא הנקודה $(0,0)$`), hints: [R`$P(2x,2y)$`], solution: [R`$(2x-4)^2+(2y-3)^2=25$.`, R`נחלק ב־$4$: $(x-2)^2+(y-1.5)^2=6.25$. מעגל שהקוטר שלו הוא הקטע מהראשית למרכז המעגל הנתון.`, R`הנקודה $(0,0)$ מתאימה ל־$P=O$, ולכן אינה כלולה.`] },
        ] }),
      question(2, { id: 'mock-5-q2', topic: 'space', lesson: 'space/01-angles-in-solids', title: 'פירמידה ישרה שבסיסה מלבן',
        stem: R`$SABCD$ היא פירמידה ישרה שבסיסה מלבן: $AB=8$ ס"מ, $BC=6$ ס"מ. אורך כל מקצוע צדדי הוא $13$ ס"מ.`, parts: [
          { points: 7, review: 'space/02-areas-and-volumes', prompt: R`חשבו את נפח הפירמידה. (בסמ"ק)`, answer: n(192, '192'), hints: ['הגובה נופל על מפגש האלכסונים.'], solution: [R`אלכסון הבסיס: $\sqrt{64+36}=10$, חציו $5$.`, R`הגובה: $\sqrt{169-25}=12$.`, R`$V=\dfrac{48\cdot12}3=192$ סמ"ק.`] },
          { points: 5, prompt: 'מהי הזווית בין מקצוע צדדי לבסיס? (במעלות)', answer: n(deg(acos(5 / 13)), R`67.38`, 0.1), hints: ['ההיטל של המקצוע הוא חצי אלכסון.'], solution: [R`$\cos\alpha=\frac5{13}$, ולכן $\alpha\approx67.38^\circ$.`] },
          { points: 7, prompt: R`מהי הזווית בין הפאה $SBC$ לבסיס? (במעלות)`, answer: n(deg(atan(3)), R`71.57`, 0.1), hints: [R`מה המרחק ממרכז הבסיס לצלע $BC$?`], solution: [R`$O$ מרכז הבסיס, $K$ אמצע $BC$. $OK\perp BC$ ו־$SK\perp BC$, ולכן הזווית היא $\angle SKO$.`, R`$OK=\frac{AB}2=4$, $\tan\angle SKO=\frac{12}4=3$.`, R`$71.57^\circ$.`] },
          { points: 6, prompt: R`$M$ אמצע $SC$. מהי הזווית בין $AM$ לבסיס? (במעלות)`, answer: n(deg(atan(0.8)), R`38.66`, 0.1), hints: [R`ההיטל של $M$ על הבסיס נמצא על $AC$. באיזה מרחק מ־$A$?`], solution: [R`היטל $M$ הוא אמצע $OC$, ולכן מרחקו מ־$A$ הוא $5+2.5=7.5$. גובה $M$ הוא $6$.`, R`$\tan\beta=\dfrac6{7.5}=0.8$, ולכן $\beta\approx38.66^\circ$.`] },
          { points: 8, prompt: R`$T$ נקודה על גובה הפירמידה. הזווית בין המישור $TBC$ לבסיס היא מחצית מהזווית בין הפאה $SBC$ לבסיס. חשבו את נפח הפירמידה $TABCD$. (בסמ"ק)`, review: 'space/02-areas-and-volumes', answer: n((64 * (sqrt(10) - 1)) / 3, R`\frac{64(\sqrt{10}-1)}{3}\approx46.13`, 0.2), hints: [R`גם כאן הזווית היא במשולש $TOK$, כאשר $O$ מרכז הבסיס ו־$K$ אמצע $BC$.`, R`$OK=4$. מצאו את $OT$.`],
            solution: [R`$TB=TC$, ולכן $TK\perp BC$, והזווית בין המישור $TBC$ לבסיס היא $\angle TKO$.`, R`$\angle TKO=\dfrac{71.565^\circ}2\approx35.78^\circ$, ולכן $OT=4\tan35.78^\circ\approx2.883$ ס"מ.`, R`$V=\dfrac{48\cdot2.883}3\approx46.13$ סמ"ק.`] },
        ] }),
      question(3, { id: 'mock-5-q3', topic: 'complex-sequences', lesson: 'complex-sequences/02-sums', title: 'סדרה עם מנה מדומה',
        stem: R`בסדרה הנדסית של מספרים מרוכבים $a_1=4$ ו־$a_3=-16$. נתון שהחלק המדומה של $a_2$ חיובי. $A_n$ היא הנקודה המייצגת את $a_n$ במישור גאוס.`, parts: [
          { points: 5, prompt: R`מצאו את מנת הסדרה.`, answer: z(0, 2, '2i'), hints: [R`$q^2=\dfrac{a_3}{a_1}$`], solution: [R`$q^2=-4$, ולכן $q=\pm2i$.`, R`$a_2=4q$ וחלקו המדומה חיובי, ולכן $q=2i$.`] },
          { points: 6, review: 'complex-sequences/01-spirals', prompt: 'הוכיחו שכל האיברים במקומות האי־זוגיים ממשיים, וכל האיברים במקומות הזוגיים מדומים טהורים.', answer: open(R`$a_{2k-1}=4(-4)^{k-1}$ ממשי, $\;a_{2k}=8i(-4)^{k-1}$ מדומה`), hints: [R`$q^2=-4$ ממשי.`], solution: [R`$a_{2k-1}=a_1(q^2)^{k-1}=4(-4)^{k-1}$, ממשי.`, R`$a_{2k}=a_{2k-1}\cdot2i=8i(-4)^{k-1}$, מדומה טהור.`] },
          { points: 7, review: 'complex-sequences/01-spirals', prompt: R`חשבו את שטח המרובע $A_1A_2A_3A_4$.`, answer: n(400, '400'), hints: ['האלכסונים מונחים על הצירים.'], solution: [R`$a_1=4$, $a_2=8i$, $a_3=-16$, $a_4=-32i$.`, R`$A_1A_3=20$ ו־$A_2A_4=40$, והאלכסונים מאונכים.`, R`$S=\dfrac{20\cdot40}2=400$.`] },
          { points: 7, prompt: R`חשבו את $S_8$, סכום שמונת האיברים הראשונים.`, answer: z(-204, -408, R`-204-408i`), hints: [R`$(2i)^8=256$`], solution: [R`$S_8=4\cdot\dfrac{(2i)^8-1}{2i-1}=\dfrac{1020}{-1+2i}$.`, R`כופלים בצמוד: $\dfrac{1020(-1-2i)}5=-204-408i$.`] },
          { points: 8, prompt: R`סכום $n$ האיברים הראשונים שבמקומות האי־זוגיים, $a_1+a_3+a_5+\dots$, הוא $820$. מצאו את $n$.`, answer: n(5, '5'), hints: [R`זו סדרה הנדסית ממשית עם מנה $-4$.`], solution: [R`$\dfrac{4\left((-4)^n-1\right)}{-5}=820$.`, R`$(-4)^n=-1024$, ולכן $n=5$.`] },
        ] }),
      question(4, { id: 'mock-5-q4', topic: 'growth', lesson: 'growth/01-models', title: 'חיסכון מול ירידת ערך',
        stem: R`נועה הפקידה $20000$ שקלים בחיסכון בריבית שנתית קבועה של $5\%$. באותו יום מחירו של רכב מסוים היה $90000$ שקלים, והמחיר יורד ב־$12\%$ בכל שנה.`, parts: [
          { points: 5, review: 'growth/01-models/02-percent-to-factor', prompt: R`בכמה אחוזים בסך הכול יירד מחיר הרכב במשך $3$ שנים?`, answer: n(100 * (1 - 0.88 ** 3), R`31.85\%`, 0.05), hints: [R`לא $36\%$.`], solution: [R`$0.88^3\approx0.6815$, ולכן הירידה היא כ־$31.85\%$.`] },
          { points: 8, review: 'growth/01-models/06-compare', prompt: 'כעבור כמה שנים יהיה סכום החיסכון שווה למחיר הרכב?', answer: n(log(4.5) / log(1.05 / 0.88), R`\frac{\ln4.5}{\ln\frac{1.05}{0.88}}\approx8.52`, 0.03), hints: [R`$20000\cdot1.05^t=90000\cdot0.88^t$`], solution: [R`$\left(\dfrac{1.05}{0.88}\right)^t=4.5$.`, R`$t=\dfrac{\ln4.5}{\ln\frac{1.05}{0.88}}\approx8.52$ שנים.`] },
          { points: 5, review: 'growth/01-models/01-model', prompt: 'מה יהיה מחיר הרכב ברגע זה? (בשקלים)', answer: n(20000 * 1.05 ** (log(4.5) / log(1.05 / 0.88)), R`30302`, 60), hints: ['הציבו באחד משני המודלים, עם ערך לא מעוגל של הזמן.'], solution: [R`$20000\cdot1.05^{8.5157}\approx30302$ שקלים.`] },
          { points: 7, review: 'growth/01-models/07-rate-of-change', prompt: 'מהו קצב השינוי הרגעי של מחיר הרכב ביום ההפקדה? (שקלים לשנה, עם סימן)', answer: n(90000 * log(0.88), R`90000\ln0.88\approx-11505`, 10), hints: [R`$g'(0)=g(0)\ln q$`], solution: [R`$g'(0)=90000\ln0.88\approx-11505$ שקלים לשנה.`] },
          { points: 8, review: 'growth/01-models/06-compare', prompt: R`נועה רוצה שהסכומים ישתוו כעבור $6$ שנים בדיוק. איזו ריבית שנתית היא צריכה? (באחוזים)`, answer: n(100 * (0.88 * 4.5 ** (1 / 6) - 1), R`13.07\%`, 0.05), hints: [R`עכשיו הנעלם הוא המקדם של החיסכון.`], solution: [R`$20000q^6=90000\cdot0.88^6$, ולכן $q^6=4.5\cdot0.88^6$.`, R`$q=0.88\cdot\sqrt[6]{4.5}\approx1.1307$: ריבית של כ־$13.07\%$.`] },
        ] }),
      question(5, { id: 'mock-5-q5', topic: 'exp-log', lesson: 'exp-log/03-investigation', title: 'לוגריתם של ביטוי מעריכי',
        stem: R`נתונה הפונקציה $f(x)=\ln\left(e^{2x}-4e^x+a\right)$, כאשר $a$ פרמטר. הישר $y=\ln5$ הוא אסימפטוטה אופקית של הפונקציה כש־$x\to-\infty$.`, parts: [
          { points: 5, prompt: R`מצאו את $a$.`, answer: n(5, '5'), hints: [R`לאן שואף $e^x$ כש־$x\to-\infty$?`], solution: [R`$e^{2x}\to0$ ו־$e^x\to0$, ולכן $f(x)\to\ln a$ ו־$a=5$.`] },
          { points: 5, review: 'exp-log/02-logarithmic', prompt: R`הוכיחו שהפונקציה מוגדרת לכל $x$ ושאינה שלילית.`, answer: open(R`$e^{2x}-4e^x+5=(e^x-2)^2+1\ge1$, ולכן $f(x)\ge\ln1=0$`), hints: ['השלימו לריבוע.'], solution: [R`$e^{2x}-4e^x+5=(e^x-2)^2+1\ge1>0$, ולכן הלוגריתם מוגדר.`, R`$\ln$ עולה, ולכן $f(x)\ge\ln1=0$.`] },
          { points: 6, prompt: R`מהו שיעור ה־$x$ של נקודת המינימום?`, answer: n(LN2, R`\ln2`), hints: ['אפשר בלי לגזור.'], solution: [R`הערך הקטן ביותר, $0$, מתקבל כאשר $e^x=2$, כלומר $x=\ln2$.`, R`או בגזירה: $f'(x)=\dfrac{2e^x(e^x-2)}{e^{2x}-4e^x+5}$, משלילית לחיובית ב־$x=\ln2$.`] },
          { points: 6, prompt: R`כמה פתרונות יש למשוואה $f(x)=2$?`, answer: n(1, '1'), hints: [R`השוו את $2$ ל־$\ln5\approx1.61$.`], solution: [R`משמאל $f$ יורדת מ־$\ln5$ ל־$0$, ולכן לא מגיעה ל־$2$.`, R`מימין היא עולה מ־$0$ לאינסוף ומגיעה ל־$2$ פעם אחת. פתרון אחד.`] },
          { points: 5, review: 'exp-log/05-derivative-graphs', prompt: R`חשבו את השטח המוגבל על ידי גרף הנגזרת $f'(x)$ והצירים ברביע הרביעי.`, answer: n(LN2, R`\ln2`), hints: [R`$f'$ שלילית בין $0$ ל־$\ln2$.`], solution: [R`השטח הוא $f(0)-f(\ln2)=\ln(1-4+5)-0=\ln2\approx0.693$.`] },
          { points: 6, review: 'exp-log/04-integrals', prompt: R`נגדיר $h(x)=e^{f(x)}$. חשבו את השטח המוגבל על ידי גרף $h$, הצירים והישר $x=\ln2$.`, answer: n(5 * LN2 - 2.5, R`5\ln2-\frac{5}{2}`), hints: [R`$e^{\ln u}=u$`], solution: [R`$h(x)=e^{2x}-4e^x+5>0$.`, R`$\left[\dfrac{e^{2x}}2-4e^x+5x\right]_0^{\ln2}=(2-8+5\ln2)-\left(\frac12-4\right)=5\ln2-\frac52\approx0.97$.`] },
        ] }),
    ],
  },
];
