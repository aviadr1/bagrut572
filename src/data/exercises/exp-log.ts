import type { Answer, Exercise } from '../types';

const n = (value: number, display: string, tol?: number): Answer => (tol === undefined ? { kind: 'number', value, display } : { kind: 'number', value, display, tol });
const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
const open = (display: string): Answer => ({ kind: 'open', display });
const { E, LN2, log, exp, sqrt } = Math;
const R = String.raw;
const L1 = 'exp-log/01-exponential', L2 = 'exp-log/02-logarithmic', L3 = 'exp-log/03-investigation';
const L4 = 'exp-log/04-integrals', L5 = 'exp-log/05-derivative-graphs', L6 = 'exp-log/06-optimization';
const topic = 'exp-log' as const;

export default [
  // ---------- 01 exponential ----------
  { id: 'exp-log-01', topic, lesson: L1, level: 1, title: 'שיפוע בנקודה', parts: [
    { prompt: R`נתונה $f(x)=e^{4x-3}$. חשבו את $f'(1)$.`, answer: n(4 * E, R`4e`),
      hints: [R`הפונקציה הפנימית היא $4x-3$. מה הנגזרת שלה?`],
      solution: [R`לפי כלל השרשרת $f'(x)=4e^{4x-3}$.`, R`$f'(1)=4e^{4-3}=4e\approx10.87$.`] },
  ] },
  { id: 'exp-log-02', topic, lesson: L1, level: 1, title: 'משוואות עם אותו בסיס', parts: [
    { prompt: R`פתרו: $e^{2x-6}=1$.`, answer: n(3, '3'), hints: [R`באיזו חזקה $e$ שווה $1$?`],
      solution: [R`$1=e^0$, ולכן $2x-6=0$.`, R`$x=3$.`] },
    { prompt: R`פתרו: $4^x=32$.`, answer: n(2.5, R`\frac52`), hints: [R`כתבו את שני האגפים כחזקות של $2$.`],
      solution: [R`$4^x=2^{2x}$ ו־$32=2^5$.`, R`$2x=5$, ולכן $x=\frac52$.`] },
  ] },
  { id: 'exp-log-03', topic, lesson: L1, level: 1, title: 'נגזרת בבסיס אחר', parts: [
    { prompt: R`מהי הנגזרת של $f(x)=7^{x}$?`,
      answer: pick(2, R`$x\cdot7^{x-1}$`, R`$7^x$`, R`$7^x\ln7$`, R`$\dfrac{7^x}{\ln7}$`),
      hints: [R`כתבו $7=e^{\ln7}$ וגזרו לפי כלל השרשרת.`],
      solution: [R`$7^x=e^{x\ln7}$.`, R`הנגזרת הפנימית היא $\ln7$, ולכן $f'(x)=e^{x\ln7}\cdot\ln7=7^x\ln7$. האפשרות הראשונה היא כלל החזקה, שמתאים רק כשהמשתנה בבסיס. האחרונה היא הפונקציה הקדומה.`] },
  ] },
  { id: 'exp-log-04', topic, lesson: L1, level: 2, title: 'מכפלה עם פונקציה מעריכית', stem: R`נתונה הפונקציה $f(x)=x\,e^{-2x}$.`, parts: [
    { prompt: R`מצאו את שיעור ה־$x$ של הנקודה שבה המשיק לגרף מקביל לציר $x$.`, answer: n(0.5, R`\frac12`),
      hints: ['משיק מקביל לציר: השיפוע אפס.', R`גזרו לפי כלל המכפלה והוציאו $e^{-2x}$ גורם משותף.`],
      solution: [R`$f'(x)=e^{-2x}-2x\,e^{-2x}=e^{-2x}(1-2x)$.`, R`$e^{-2x}>0$ לכל $x$, ולכן $1-2x=0$ ו־$x=\frac12$.`] },
    { prompt: R`מהו שיעור ה־$y$ של הנקודה?`, answer: n(1 / (2 * E), R`\frac{1}{2e}`, 0.002), hints: [R`הציבו ב־$f$, לא ב־$f'$.`],
      solution: [R`$f\left(\frac12\right)=\frac12e^{-1}=\frac{1}{2e}\approx0.184$.`] },
  ] },
  { id: 'exp-log-05', topic, lesson: L1, level: 2, title: 'הצבה במשוואה מעריכית', parts: [
    { prompt: R`למשוואה $e^{2x}-7e^x+12=0$ שני פתרונות. מהו הגדול שבהם?`, answer: n(log(4), R`\ln4`),
      hints: [R`הציבו $t=e^x$.`], solution: [R`$t^2-7t+12=0$, ולכן $t=3$ או $t=4$.`, R`$x=\ln3$ או $x=\ln4$. הגדול הוא $\ln4\approx1.386$.`] },
    { prompt: R`פתרו: $e^x-6e^{-x}=1$.`, answer: n(log(3), R`\ln3`), hints: [R`כפלו את שני האגפים ב־$e^x$.`, R`זכרו ש־$e^x>0$.`],
      solution: [R`אחרי הכפלה ב־$e^x$: $e^{2x}-e^x-6=0$.`, R`$t^2-t-6=0$, ולכן $t=3$ או $t=-2$.`, R`$e^x=-2$ לא אפשרי. נשאר $x=\ln3\approx1.099$.`] },
  ] },
  { id: 'exp-log-06', topic, lesson: L1, level: 2, title: 'משיק ומשולש', stem: R`לגרף הפונקציה $f(x)=2e^x-x$ העבירו משיק בנקודת החיתוך עם ציר $y$.`, parts: [
    { prompt: 'מהו שיפוע המשיק?', answer: n(1, '1'), solution: [R`$f'(x)=2e^x-1$.`, R`$f'(0)=2-1=1$.`], hints: [R`בחיתוך עם ציר $y$ מתקיים $x=0$.`] },
    { prompt: 'חשבו את שטח המשולש שיוצר המשיק עם הצירים.', answer: n(2, '2'), hints: ['כתבו את משוואת המשיק ומצאו את שתי נקודות החיתוך שלו עם הצירים.'],
      solution: [R`$f(0)=2$, ולכן המשיק הוא $y=x+2$.`, R`הוא חותך את הצירים ב־$(0,2)$ וב־$(-2,0)$.`, R`$S=\frac{2\cdot2}{2}=2$.`] },
  ] },
  { id: 'exp-log-07', topic, lesson: L1, level: 3, title: 'משיק מנקודה חיצונית', stem: R`מהנקודה $A(1,0)$ העבירו משיק לגרף הפונקציה $f(x)=e^x$.`, parts: [
    { prompt: R`מהו שיעור ה־$x$ של נקודת ההשקה?`, answer: n(2, '2'), hints: [R`$A$ אינה על הגרף. סמנו את נקודת ההשקה $\left(t,e^t\right)$.`, 'כתבו את השיפוע בשתי דרכים: לפי הנגזרת ולפי שתי נקודות.'],
      solution: [R`לפי הנגזרת השיפוע הוא $e^t$. לפי הנקודות הוא $\dfrac{e^t-0}{t-1}$.`, R`$e^t=\dfrac{e^t}{t-1}$. מחלקים ב־$e^t\neq0$: $t-1=1$.`, R`$t=2$.`] },
    { prompt: 'מהו שיפוע המשיק?', answer: n(E ** 2, R`e^2`), hints: [R`הציבו ב־$f'$ את שיעור ה־$x$ שמצאתם.`], solution: [R`$f'(2)=e^2\approx7.389$. משוואת המשיק: $y=e^2(x-1)$.`] },
  ] },
  { id: 'exp-log-08', topic, lesson: L1, level: 3, title: 'שני פרמטרים', stem: R`נתונה הפונקציה $f(x)=a\,e^{bx}$. הגרף עובר בנקודה $(0,3)$, ושיפוע המשיק בנקודה זו הוא $6$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(3, '3'), hints: [R`הציבו את הנקודה $(0,3)$ בפונקציה.`], solution: [R`$f(0)=a\,e^0=a=3$.`] },
    { prompt: R`מצאו את $b$.`, answer: n(2, '2'), hints: [R`גזרו: הנגזרת הפנימית היא $b$. הציבו $x=0$.`], solution: [R`$f'(x)=ab\,e^{bx}$, ולכן $f'(0)=ab=3b=6$ ו־$b=2$.`] },
    { prompt: R`המשיק לגרף בנקודה שבה $x=\ln2$ חותך את ציר $y$. מהו שיעור ה־$y$ של נקודת החיתוך?`, answer: n(12 - 24 * LN2, R`12-24\ln2`),
      hints: [R`$e^{2\ln2}=\left(e^{\ln2}\right)^2$.`],
      solution: [R`$f(\ln2)=3\cdot4=12$ ו־$f'(\ln2)=6\cdot4=24$.`, R`המשיק: $y=24(x-\ln2)+12$.`, R`עבור $x=0$: $y=12-24\ln2\approx-4.64$.`] },
  ] },
  { id: 'exp-log-09', topic, lesson: L1, level: 4, title: 'סכום של שתי פונקציות מעריכיות', stem: R`נתונה הפונקציה $f(x)=e^x+a\,e^{-x}$, כאשר $a>0$ פרמטר. שיפוע המשיק לגרף בנקודה שבה $x=0$ הוא $-3$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(4, '4'), hints: [R`גזרו והציבו $x=0$. שימו לב לסימן של $\left(e^{-x}\right)'$.`], solution: [R`$f'(x)=e^x-a\,e^{-x}$, ולכן $f'(0)=1-a=-3$.`, R`$a=4$.`] },
    { prompt: R`מצאו את שיעור ה־$x$ של נקודת המינימום.`, answer: n(LN2, R`\ln2`), hints: [R`כפלו את המשוואה $f'(x)=0$ ב־$e^x$.`],
      solution: [R`$e^x-4e^{-x}=0$, כלומר $e^{2x}=4$ ו־$e^x=2$.`, R`$x=\ln2$. משמאל $f'\lt0$ ומימין $f'>0$, ולכן זה מינימום.`] },
    { prompt: 'הוכיחו שהגרף אינו חותך את ציר $x$.', answer: open(R`נימוק מלא: $f(x)\ge4>0$ או סכום של שני מחוברים חיוביים.`),
      hints: [R`מה הסימן של כל אחד מהמחוברים?`], solution: [R`לכל $x$ מתקיים $e^x>0$ וגם $4e^{-x}>0$, ולכן $f(x)>0$.`, R`אפשר גם דרך המינימום: $f(\ln2)=2+4\cdot\frac12=4$, וזה הערך הקטן ביותר של הפונקציה.`] },
    { prompt: R`הישר $y=5$ חותך את הגרף בנקודות $A$ ו־$B$. מהו אורך $AB$?`, answer: n(log(4), R`\ln4`),
      hints: [R`השוו את $f(x)$ ל־$5$ וכפלו ב־$e^x$.`], solution: [R`$e^x+4e^{-x}=5$. כופלים ב־$e^x$: $t^2-5t+4=0$.`, R`$t=1$ או $t=4$, ולכן $x=0$ או $x=\ln4$.`, R`$AB=\ln4\approx1.386$.`] },
    { prompt: R`המשיקים לגרף ב־$A$ וב־$B$ נפגשים בנקודה $C$. מהו שיעור ה־$y$ של $C$?`, answer: n(5 - 3 * LN2, R`5-3\ln2`), hints: [R`חשבו את שני השיפועים. מה הקשר ביניהם?`],
      solution: [R`$f'(0)=-3$ ו־$f'(\ln4)=4-1=3$.`, R`המשיקים: $y=5-3x$ ו־$y=5+3(x-\ln4)$.`, R`$-3x=3x-3\ln4$, ולכן $x=\frac{\ln4}{2}=\ln2$.`, R`$y=5-3\ln2\approx2.92$.`] },
  ] },

  // ---------- 02 logarithmic ----------
  { id: 'exp-log-10', topic, lesson: L2, level: 1, title: 'תחום הגדרה', parts: [
    { prompt: R`מהו תחום ההגדרה של $f(x)=\ln(6-2x)$?`, answer: pick(1, R`$x>3$`, R`$x\lt3$`, R`$x\neq3$`, R`$x\le3$`), hints: ['הביטוי בתוך הלוגריתם חייב להיות חיובי ממש.'],
      solution: [R`$6-2x>0$, כלומר $2x\lt6$.`, R`$x\lt3$. הערך $x=3$ עצמו לא כלול, כי $\ln0$ לא מוגדר.`] },
  ] },
  { id: 'exp-log-11', topic, lesson: L2, level: 1, title: 'חוקי לוגריתמים', parts: [
    { prompt: R`חשבו: $\log_2 40-\log_2 5$.`, answer: n(3, '3'), solution: [R`$\log_2\frac{40}{5}=\log_2 8=3$.`], hints: ['הפרש של לוגריתמים הוא לוגריתם של מנה.'] },
    { prompt: R`חשבו: $\log_9 27$.`, answer: n(1.5, R`\frac32`), hints: [R`כתבו את $9$ ואת $27$ כחזקות של $3$.`], solution: [R`מחפשים $y$ כך ש־$9^y=27$, כלומר $3^{2y}=3^3$.`, R`$y=\frac32$.`] },
  ] },
  { id: 'exp-log-12', topic, lesson: L2, level: 1, title: 'נגזרת של לוגריתם', parts: [
    { prompt: R`נתונה $f(x)=\ln(3x^2+1)$. חשבו את $f'(1)$.`, answer: n(1.5, R`\frac32`), hints: [R`$(\ln u)'=\frac{u'}{u}$`],
      solution: [R`$f'(x)=\dfrac{6x}{3x^2+1}$.`, R`$f'(1)=\frac64=\frac32$.`] },
  ] },
  { id: 'exp-log-13', topic, lesson: L2, level: 2, title: 'מכפלה עם לוגריתם', stem: R`נתונה הפונקציה $f(x)=x^2\ln x$.`, parts: [
    { prompt: R`חשבו את $f'(e)$.`, answer: n(3 * E, R`3e`), hints: [R`כלל המכפלה, ואז הציבו $\ln e=1$.`], solution: [R`$f'(x)=2x\ln x+x^2\cdot\frac1x=x(2\ln x+1)$.`, R`$f'(e)=e(2+1)=3e\approx8.15$.`] },
    { prompt: R`מצאו את שיעור ה־$x$ של נקודת הקיצון.`, answer: n(exp(-0.5), R`\frac{1}{\sqrt e}`), hints: [R`$x=0$ אינו בתחום ההגדרה.`],
      solution: [R`$x>0$, ולכן $2\ln x+1=0$ ו־$\ln x=-\frac12$.`, R`$x=e^{-1/2}=\frac{1}{\sqrt e}\approx0.607$.`] },
    { prompt: R`מהו ערך הפונקציה בנקודת הקיצון?`, answer: n(-1 / (2 * E), R`-\frac{1}{2e}`, 0.002), hints: [R`$\ln\left(e^{-1/2}\right)=-\frac12$.`], solution: [R`$\left(e^{-1/2}\right)^2\cdot\left(-\frac12\right)=-\frac{1}{2e}\approx-0.184$. זו נקודת מינימום.`] },
  ] },
  { id: 'exp-log-14', topic, lesson: L2, level: 2, title: 'משוואות לוגריתמיות', parts: [
    { prompt: R`פתרו: $\ln x+\ln(x+2)=\ln24$.`, answer: n(4, '4'), hints: ['רשמו קודם את התחום.'],
      solution: [R`התחום: $x>0$.`, R`$x(x+2)=24$, כלומר $x^2+2x-24=0$ ו־$x=4$ או $x=-6$.`, R`$-6$ לא בתחום, ולכן $x=4$.`] },
    { prompt: R`פתרו: $\log_2x+\log_4x=6$.`, answer: n(16, '16'), hints: [R`עברו לבסיס משותף: $\log_4x=\dfrac{\log_2x}{\log_24}$.`],
      solution: [R`$\log_4x=\frac12\log_2x$.`, R`$\frac32\log_2x=6$, ולכן $\log_2x=4$ ו־$x=16$.`] },
  ] },
  { id: 'exp-log-15', topic, lesson: L2, level: 2, title: 'תחום עם שני תנאים', parts: [
    { prompt: R`מהו תחום ההגדרה של $f(x)=\dfrac{\ln(x^2-5x+6)}{x-4}$?`,
      answer: pick(3, R`$2\lt x\lt3$`, R`$x\neq4$`, R`$x\lt2$ או $x>3$`, R`$x\lt2$ או $x>3$, וגם $x\neq4$`), hints: ['יש תנאי מהלוגריתם ותנאי נוסף מהמכנה.'],
      solution: [R`$x^2-5x+6=(x-2)(x-3)>0$, ולכן $x\lt2$ או $x>3$.`, R`המכנה: $x\neq4$. הערך $4$ נמצא בתחום שמצאנו, ולכן צריך להוציא אותו.`] },
  ] },
  { id: 'exp-log-16', topic, lesson: L2, level: 3, title: 'משיק ללוגריתם דרך נקודה על ציר y', stem: R`ישר העובר בנקודה $(0,1)$ משיק לגרף $f(x)=\ln x$.`, parts: [
    { prompt: R`מהו שיעור ה־$x$ של נקודת ההשקה?`, answer: n(E ** 2, R`e^2`), hints: [R`כתבו את משוואת המשיק בנקודה $(t,\ln t)$ והציבו בה $(0,1)$.`],
      solution: [R`המשיק: $y=\frac1t(x-t)+\ln t=\frac xt+\ln t-1$.`, R`הצבת $(0,1)$: $\ln t-1=1$, ולכן $\ln t=2$.`, R`$t=e^2\approx7.39$.`] },
    { prompt: 'מהו שיפוע הישר?', answer: n(exp(-2), R`\frac{1}{e^2}`, 0.001), hints: [R`השיפוע הוא $\frac1x$ בנקודת ההשקה.`], solution: [R`$f'(e^2)=\frac{1}{e^2}\approx0.135$.`] },
  ] },
  { id: 'exp-log-17', topic, lesson: L2, level: 3, title: 'לוגריתם בבסיס 2 עם פרמטר', stem: R`לפונקציה $f(x)=\log_2(x^2+ax+8)$ יש נקודת קיצון שבה $x=2$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(-4, '-4'), hints: [R`בנקודת קיצון $f'=0$. מספיק לאפס את המונה.`], solution: [R`$f'(x)=\dfrac{2x+a}{(x^2+ax+8)\ln2}$.`, R`$f'(2)=0$ כאשר $4+a=0$, ולכן $a=-4$.`] },
    { prompt: R`הראו שהפונקציה מוגדרת לכל $x$.`, answer: open(R`הדיסקרימיננטה שלילית: $16-32=-16$, ולכן הביטוי חיובי תמיד`), hints: [R`בדקו את הדיסקרימיננטה, או השלימו לריבוע.`], solution: [R`$x^2-4x+8=(x-2)^2+4\ge4>0$ לכל $x$.`] },
    { prompt: 'מהו ערך הפונקציה בנקודת הקיצון, ומה סוגה? רשמו את הערך.', answer: n(2, '2'), hints: [R`הציבו $x=2$ בביטוי שבתוך הלוגריתם.`], solution: [R`$f(2)=\log_2 4=2$.`, R`המכנה חיובי, ולכן סימן $f'$ הוא סימן $2x-4$: שלילי ואז חיובי. זו נקודת מינימום.`] },
  ] },
  { id: 'exp-log-18', topic, lesson: L2, level: 4, title: 'ריבוע של לוגריתם', stem: R`נתונה הפונקציה $f(x)=\ln^2x-a\ln x$, כאשר $a$ פרמטר. לפונקציה נקודת קיצון שבה $x=e$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(2, '2'), hints: [R`$\left(\ln^2x\right)'=2\ln x\cdot\frac1x$`], solution: [R`$f'(x)=\dfrac{2\ln x-a}{x}$.`, R`$f'(e)=0$ נותן $2-a=0$, ולכן $a=2$.`] },
    { prompt: R`הגרף חותך את ציר $x$ בשתי נקודות. מהו שיעור ה־$x$ הגדול?`, answer: n(E ** 2, R`e^2`), hints: [R`הוציאו $\ln x$ גורם משותף.`], solution: [R`$\ln x(\ln x-2)=0$, ולכן $x=1$ או $x=e^2$.`] },
    { prompt: 'מהו ערך הפונקציה בנקודת הקיצון?', answer: n(-1, '-1'), hints: [R`$\ln e=1$.`], solution: [R`$f(e)=1-2=-1$. לפניה $f'\lt0$ ואחריה $f'>0$, ולכן זה מינימום.`] },
    { prompt: R`מצאו את שיעור ה־$x$ של נקודת הפיתול.`, answer: n(E ** 2, R`e^2`), hints: [R`גזרו שוב לפי כלל המנה וחפשו איפה $f''$ מחליפה סימן.`], solution: [R`$f''(x)=\dfrac{\frac2x\cdot x-(2\ln x-2)}{x^2}=\dfrac{4-2\ln x}{x^2}$.`, R`מתאפסת ומחליפה סימן כאשר $\ln x=2$, כלומר $x=e^2$. נקודת הפיתול נמצאת על ציר $x$.`] },
    { prompt: R`המשיק בנקודת הפיתול חותך את ציר $y$. מהו שיעור ה־$y$ של החיתוך?`, answer: n(-2, '-2'), hints: [R`מצאו את השיפוע בנקודה $(e^2,0)$ וכתבו את משוואת המשיק.`], solution: [R`השיפוע: $f'(e^2)=\dfrac{4-2}{e^2}=\dfrac{2}{e^2}$.`, R`$y=\dfrac{2}{e^2}(x-e^2)$, ולכן עבור $x=0$: $y=-2$.`] },
    { prompt: 'סרטטו סקיצה של גרף הפונקציה.', answer: open(R`יורדת מ־$\infty$ ליד $x=0$, חותכת ב־$(1,0)$, מינימום $(e,-1)$, חותכת ב־$(e^2,0)$ וממשיכה לעלות בלי אסימפטוטה אופקית`), hints: [R`בדקו מה קורה כש־$x\to0^+$ וכש־$x\to\infty$, וסמנו את כל הנקודות שמצאתם.`], solution: [R`כש־$x\to0^+$, $\ln x\to-\infty$ ולכן $\ln x(\ln x-2)\to\infty$: אסימפטוטה אנכית $x=0$.`, R`כש־$x\to\infty$ הפונקציה שואפת לאינסוף, אבל אחרי $x=e^2$ היא קעורה כלפי מטה.`] },
  ] },

  // ---------- 03 investigation ----------
  { id: 'exp-log-19', topic, lesson: L3, level: 1, title: 'אסימפטוטה אופקית', parts: [
    { prompt: R`לגרף $f(x)=5+3e^{-x}$ אסימפטוטה אופקית $y=k$. מהו $k$?`, answer: n(5, '5'), hints: [R`בדקו מה קורה ל־$e^{-x}$ כש־$x\to\infty$.`], solution: [R`כש־$x\to\infty$, $e^{-x}\to0$ ולכן $f(x)\to5$.`, R`כש־$x\to-\infty$ הפונקציה שואפת לאינסוף, ולכן אין אסימפטוטה בצד השני.`] },
  ] },
  { id: 'exp-log-20', topic, lesson: L3, level: 1, title: 'זוגיות', parts: [
    { prompt: R`הפונקציה $f(x)=x\left(e^x-e^{-x}\right)$ היא:`, answer: pick(0, 'זוגית', 'אי־זוגית', 'לא זוגית ולא אי־זוגית'), hints: [R`חשבו את $f(-x)$ ופשטו.`],
      solution: [R`$f(-x)=-x\left(e^{-x}-e^x\right)=x\left(e^x-e^{-x}\right)=f(x)$.`, 'מכפלה של שתי פונקציות אי־זוגיות היא זוגית.'] },
  ] },
  { id: 'exp-log-21', topic, lesson: L3, level: 2, title: 'חקירה בסיסית', stem: R`נתונה הפונקציה $f(x)=(x-4)e^x$.`, parts: [
    { prompt: R`מהו שיעור ה־$x$ של נקודת הקיצון?`, answer: n(3, '3'), hints: [R`כלל המכפלה. הוציאו $e^x$ גורם משותף.`], solution: [R`$f'(x)=e^x+(x-4)e^x=(x-3)e^x$, ולכן $x=3$.`, 'הנגזרת עוברת משלילית לחיובית: מינימום.'] },
    { prompt: R`מהו שיעור ה־$y$ שלה?`, answer: n(-(E ** 3), R`-e^3`), hints: [R`הציבו בפונקציה המקורית.`], solution: [R`$f(3)=-e^3\approx-20.09$.`] },
    { prompt: R`מהו שיעור ה־$x$ של נקודת הפיתול?`, answer: n(2, '2'), hints: [R`גזרו את $f'(x)=(x-3)e^x$ פעם נוספת.`], solution: [R`$f''(x)=e^x+(x-3)e^x=(x-2)e^x$, ומחליפה סימן ב־$x=2$.`] },
    { prompt: R`הישר $y=0$ הוא אסימפטוטה אופקית:`, answer: pick(0, R`רק כש־$x\to-\infty$`, R`רק כש־$x\to\infty$`, 'בשני הצדדים', 'באף צד'), hints: [R`בדקו כל צד בנפרד. אפשר להציב $x=-10$ ו־$x=10$.`], solution: [R`כש־$x\to-\infty$ האקספוננט מנצח ו־$(x-4)e^x\to0$. כש־$x\to\infty$ שני הגורמים גדלים.`] },
  ] },
  { id: 'exp-log-22', topic, lesson: L3, level: 2, title: 'כמה פתרונות', stem: R`נתונה הפונקציה $f(x)=x\ln x$.`, parts: [
    { prompt: 'מהו ערך המינימום של הפונקציה?', answer: n(-1 / E, R`-\frac1e`, 0.004), hints: [R`מצאו איפה $\ln x+1=0$ והציבו ב־$f$.`], solution: [R`$f'(x)=\ln x+1=0$, ולכן $x=\frac1e$.`, R`$f\left(\frac1e\right)=\frac1e\cdot(-1)=-\frac1e\approx-0.368$.`] },
    { prompt: R`כמה פתרונות יש למשוואה $x\ln x=-0.2$?`, answer: n(2, '2'), hints: [R`מה קורה ל־$f$ כש־$x\to0^+$?`, 'חשבו על ישר אופקי.'],
      solution: [R`כש־$x\to0^+$, $x\ln x\to0$. הפונקציה יורדת מ־$0$ עד $-0.368$ ואז עולה לאינסוף.`, R`$-0.368\lt-0.2\lt0$, ולכן הישר $y=-0.2$ חותך פעם אחת בירידה ופעם אחת בעלייה: שני פתרונות.`] },
  ] },
  { id: 'exp-log-23', topic, lesson: L3, level: 2, title: 'הזזה ומתיחה', stem: R`לפונקציה $f(x)$ נקודת מקסימום $(2,5)$ ואסימפטוטה אופקית $y=1$. נגדיר $g(x)=3f(x+1)-2$.`, parts: [
    { prompt: R`מהו שיעור ה־$x$ של נקודת המקסימום של $g$?`, answer: n(1, '1'), hints: [R`כדי לקבל $f(2)$ צריך $x+1=2$.`], solution: [R`$x+1=2$, ולכן $x=1$. הגרף זז שמאלה.`] },
    { prompt: R`מהו שיעור ה־$y$ שלה?`, answer: n(13, '13'), hints: [R`הציבו את שיעור ה־$x$ שמצאתם ב־$g$ והשתמשו ב־$f(2)=5$.`], solution: [R`$g(1)=3f(2)-2=15-2=13$.`] },
    { prompt: R`האסימפטוטה האופקית של $g$ היא $y=k$. מהו $k$?`, answer: n(1, '1'), hints: [R`מה קורה לערכים שמתקרבים ל־$1$ אחרי הכפל והחיסור?`], solution: [R`$3\cdot1-2=1$.`] },
    { prompt: R`ל־$h(x)=f(2x)$ יש מקסימום ב־$x=p$. מהו $p$?`, answer: n(1, '1'), hints: [R`כדי לקבל את הערך $f(2)$, מה צריך להיות $2x$?`], solution: [R`$2x=2$, ולכן $x=1$: כיווץ אופקי פי $2$.`] },
  ] },
  { id: 'exp-log-24', topic, lesson: L3, level: 2, title: 'אסימפטוטות של מנה', stem: R`נתונה הפונקציה $f(x)=\dfrac{e^x+1}{e^x-3}$.`, parts: [
    { prompt: R`לגרף אסימפטוטה אנכית $x=k$. מהו $k$?`, answer: n(log(3), R`\ln3`), hints: [R`מתי המכנה מתאפס? בדקו גם שהמונה לא מתאפס שם.`], solution: [R`$e^x-3=0$ כאשר $x=\ln3$. המונה שם שווה $4\neq0$, ולכן זו אסימפטוטה.`] },
    { prompt: R`לאיזה מספר שואפת הפונקציה כש־$x\to-\infty$?`, answer: n(-1 / 3, R`-\frac13`), hints: [R`לאן שואף $e^x$ כש־$x\to-\infty$?`], solution: [R`$e^x\to0$, ולכן $f(x)\to\frac{1}{-3}=-\frac13$.`] },
    { prompt: R`לאיזה מספר שואפת הפונקציה כש־$x\to\infty$?`, answer: n(1, '1'), hints: [R`חלקו מונה ומכנה ב־$e^x$.`], solution: [R`$\dfrac{1+e^{-x}}{1-3e^{-x}}\to\frac11=1$.`] },
  ] },
  { id: 'exp-log-25', topic, lesson: L3, level: 3, title: 'פרמטר במעריך', stem: R`נתונה הפונקציה $f(x)=x^2e^{-ax}$, כאשר $a>0$ פרמטר. לפונקציה מקסימום מקומי ב־$x=4$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(0.5, R`\frac12`), hints: [R`גזרו, הוציאו $x\,e^{-ax}$ גורם משותף, והציבו $x=4$.`], solution: [R`$f'(x)=2x\,e^{-ax}-a x^2e^{-ax}=x\,e^{-ax}(2-ax)$.`, R`הקיצונים: $x=0$ ו־$x=\frac2a$. מ־$\frac2a=4$ מקבלים $a=\frac12$.`] },
    { prompt: R`מהו שיעור ה־$y$ של נקודת המקסימום?`, answer: n(16 / E ** 2, R`\frac{16}{e^2}`), hints: [R`הציבו $a=\frac12$ ו־$x=4$.`], solution: [R`$f(4)=16e^{-2}\approx2.165$.`] },
    { prompt: R`כמה פתרונות יש למשוואה $f(x)=1$?`, answer: n(3, '3'), hints: ['סרטטו סקיצה: מינימום בראשית, מקסימום, ואסימפטוטה מימין.'],
      solution: [R`כש־$x\to-\infty$ הפונקציה שואפת לאינסוף. היא יורדת ל־$0$ ב־$x=0$, עולה ל־$2.165$ ב־$x=4$ ויורדת לעבר $0$.`, R`$0\lt1\lt2.165$, ולכן הישר $y=1$ פוגש כל אחד משלושת הענפים פעם אחת: $3$ פתרונות.`] },
  ] },
  { id: 'exp-log-26', topic, lesson: L3, level: 3, title: 'ערך מוחלט של לוגריתם', stem: R`נתונה הפונקציה $g(x)=\left|\ln x-1\right|$.`, parts: [
    { prompt: R`באיזה $x$ מקבלת $g$ את הערך הקטן ביותר שלה?`, answer: n(E, 'e'), hints: [R`ערך מוחלט אינו שלילי. מתי הוא אפס?`], solution: [R`$g(x)\ge0$, והערך $0$ מתקבל כאשר $\ln x=1$, כלומר $x=e$.`] },
    { prompt: R`למשוואה $g(x)=2$ שני פתרונות. מהו הגדול?`, answer: n(E ** 3, R`e^3`), hints: [R`$|u|=2$ פירושו $u=2$ או $u=-2$.`], solution: [R`$\ln x-1=2$ או $\ln x-1=-2$.`, R`$x=e^3\approx20.09$ או $x=e^{-1}$.`] },
    { prompt: 'מהו הקטן?', answer: n(1 / E, R`\frac1e`, 0.004), hints: [R`פתרו את המקרה השני: $\ln x-1=-2$.`], solution: [R`$\ln x=-1$, ולכן $x=\frac1e\approx0.368$.`] },
    { prompt: R`בנקודה $x=e$ הפונקציה $g$:`, answer: pick(1, 'גזירה, והנגזרת אפס', 'אינה גזירה, ויש בה מינימום', 'אינה מוגדרת', 'יש בה מקסימום'), hints: [R`חשבו את השיפוע מימין לנקודה ומשמאל לה. האם הם שווים?`], solution: [R`מימין השיפוע הוא $\frac1x=\frac1e$ ומשמאל $-\frac1e$. השיפועים שונים, ולכן יש "שפיץ". זהו מינימום בלי משיק אופקי.`] },
  ] },
  { id: 'exp-log-27', topic, lesson: L3, level: 4, title: 'חקירה עם פרמטר והרכבה עם לוגריתם', stem: R`נתונה הפונקציה $f(x)=\dfrac{e^x-a}{e^{2x}}$, כאשר $a>0$ פרמטר. לפונקציה נקודת קיצון שבה $x=\ln6$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(3, '3'), hints: [R`נוח לכתוב $f(x)=e^{-x}-a\,e^{-2x}$.`], solution: [R`$f'(x)=-e^{-x}+2a\,e^{-2x}=e^{-2x}(2a-e^x)$.`, R`$f'(\ln6)=0$ כאשר $2a=6$, ולכן $a=3$.`] },
    { prompt: R`מצאו את שיעור ה־$x$ של נקודת החיתוך עם ציר $x$.`, answer: n(log(3), R`\ln3`), hints: [R`שבר מתאפס כשהמונה מתאפס.`], solution: [R`$e^x-3=0$, ולכן $x=\ln3$.`] },
    { prompt: 'מהו ערך הפונקציה בנקודת הקיצון?', answer: n(1 / 12, R`\frac{1}{12}`, 0.0005), hints: [R`$e^{\ln6}=6$ ו־$e^{2\ln6}=36$.`], solution: [R`$f(\ln6)=\frac{6-3}{36}=\frac1{12}$. לפני הנקודה $e^x\lt6$ ולכן $f'>0$, ואחריה $f'\lt0$: מקסימום.`] },
    { prompt: R`מהו שיעור ה־$x$ של נקודת הפיתול?`, answer: n(log(12), R`\ln12`), hints: [R`גזרו שוב את $-e^{-x}+6e^{-2x}$.`], solution: [R`$f''(x)=e^{-x}-12e^{-2x}=e^{-2x}(e^x-12)$.`, R`מתאפסת ומחליפה סימן ב־$x=\ln12$.`] },
    { prompt: R`נגדיר $g(x)=\ln f(x)$. מהו תחום ההגדרה של $g$?`, answer: pick(2, R`כל $x$`, R`$x>0$`, R`$x>\ln3$`, R`$\ln3\lt x\lt\ln12$`), hints: [R`לוגריתם מוגדר רק כשהביטוי שבתוכו חיובי.`], solution: [R`דרוש $f(x)>0$, כלומר $e^x>3$ ו־$x>\ln3$.`] },
    { prompt: R`מהו הערך הגדול ביותר של $g$?`, answer: n(-log(12), R`-\ln12`), hints: [R`$\ln$ היא פונקציה עולה. מה זה אומר על מקום המקסימום?`], solution: [R`$\ln$ פונקציה עולה, ולכן ל־$g$ מקסימום באותו מקום, $x=\ln6$.`, R`$g(\ln6)=\ln\frac1{12}=-\ln12\approx-2.485$.`] },
  ] },
  { id: 'exp-log-28', topic, lesson: L3, level: 4, title: 'לוגריתם חלקי איקס עם פרמטר', stem: R`נתונה הפונקציה $f(x)=\dfrac{1+a\ln x}{x}$, כאשר $a$ פרמטר. לפונקציה נקודת קיצון שבה $x=1$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(1, '1'), hints: [R`כלל המנה. בנקודת קיצון המונה של $f'$ מתאפס.`], solution: [R`$f'(x)=\dfrac{\frac ax\cdot x-(1+a\ln x)}{x^2}=\dfrac{a-1-a\ln x}{x^2}$.`, R`$f'(1)=a-1=0$, ולכן $a=1$.`] },
    { prompt: R`מצאו את שיעור ה־$x$ של החיתוך עם ציר $x$.`, answer: n(1 / E, R`\frac1e`, 0.004), hints: [R`מתי המונה $1+\ln x$ מתאפס?`], solution: [R`$1+\ln x=0$, ולכן $x=e^{-1}$.`] },
    { prompt: R`מהו שיעור ה־$x$ של נקודת הפיתול?`, answer: n(sqrt(E), R`\sqrt e`), hints: [R`אחרי הצבת $a=1$ מקבלים $f'(x)=-\dfrac{\ln x}{x^2}$. גזרו שוב.`], solution: [R`$f'(x)=-\dfrac{\ln x}{x^2}$ ולכן $f''(x)=-\dfrac{x-2x\ln x}{x^4}=\dfrac{2\ln x-1}{x^3}$.`, R`$\ln x=\frac12$, ולכן $x=\sqrt e\approx1.649$.`] },
    { prompt: R`לאילו ערכי $k$ יש למשוואה $f(x)=k$ בדיוק שני פתרונות?`, answer: pick(1, R`$k\lt1$`, R`$0\lt k\lt1$`, R`$k>1$`, R`$k\le0$`), hints: [R`מה האסימפטוטה האופקית, ומהו ערך המקסימום?`],
      solution: [R`$f$ עולה מ־$-\infty$ עד המקסימום $(1,1)$ ויורדת לעבר האסימפטוטה $y=0$, תמיד מעליה.`, R`ישר $y=k$ עם $0\lt k\lt1$ חותך פעמיים. עבור $k\le0$ הוא חותך רק את הענף העולה.`] },
    { prompt: R`חשבו את השטח המוגבל על ידי הגרף, ציר $x$ והישר $x=1$.`, answer: n(0.5, R`\frac12`), hints: [R`הנגזרת של $1+\ln x$ היא $\frac1x$.`], solution: [R`$\displaystyle\int_{1/e}^1(1+\ln x)\cdot\frac1x\,dx=\left[\frac{(1+\ln x)^2}{2}\right]_{1/e}^1=\frac12-0=\frac12$.`] },
    { prompt: R`נגדיר $g(x)=f(x+2)-3$. מהו שיעור ה־$y$ של נקודת המקסימום של $g$?`, answer: n(-2, '-2'), hints: [R`מצאו קודם את המקסימום של $f$, ואז הזיזו אותו.`], solution: [R`הגרף זז $2$ שמאלה ו־$3$ למטה. $(1,1)$ עוברת ל־$(-1,-2)$.`] },
  ] },

  // ---------- 04 integrals ----------
  { id: 'exp-log-29', topic, lesson: L4, level: 1, title: 'אינטגרל מעריכי', parts: [
    { prompt: R`חשבו: $\displaystyle\int_0^1e^{2x}dx$.`, answer: n((E ** 2 - 1) / 2, R`\frac{e^2-1}{2}`), hints: ['הפנימית ליניארית: מחלקים במקדם.'], solution: [R`$\left[\dfrac{e^{2x}}{2}\right]_0^1=\dfrac{e^2-1}{2}\approx3.19$.`] },
  ] },
  { id: 'exp-log-30', topic, lesson: L4, level: 1, title: 'שני אינטגרלים מהטבלה', parts: [
    { prompt: R`חשבו: $\displaystyle\int_1^4\frac3x\,dx$.`, answer: n(3 * log(4), R`3\ln4`), hints: [R`$\int\frac1x\,dx=\ln|x|+C$.`], solution: [R`$\Big[3\ln|x|\Big]_1^4=3\ln4\approx4.16$.`] },
    { prompt: R`חשבו: $\displaystyle\int_0^23^x\,dx$.`, answer: n(8 / log(3), R`\frac{8}{\ln3}`), hints: [R`$\int a^x\,dx=\dfrac{a^x}{\ln a}+C$.`], solution: [R`$\left[\dfrac{3^x}{\ln3}\right]_0^2=\dfrac{9-1}{\ln3}\approx7.28$.`] },
  ] },
  { id: 'exp-log-31', topic, lesson: L4, level: 2, title: 'לזהות נגזרת פנימית', parts: [
    { prompt: R`חשבו: $\displaystyle\int_0^2\frac{2x}{x^2+1}\,dx$.`, answer: n(log(5), R`\ln5`), hints: ['מהי נגזרת המכנה?'], solution: [R`המונה הוא נגזרת המכנה, ולכן הקדומה היא $\ln(x^2+1)$.`, R`$\ln5-\ln1=\ln5\approx1.61$.`] },
    { prompt: R`חשבו: $\displaystyle\int_0^1x\,e^{-x^2}dx$.`, answer: n((1 - 1 / E) / 2, R`\frac12\left(1-\frac1e\right)`, 0.004), hints: [R`נגזרת המעריך היא $-2x$. מה חסר?`], solution: [R`$x\,e^{-x^2}=-\frac12\cdot(-2x)e^{-x^2}$, ולכן הקדומה היא $-\frac12e^{-x^2}$.`, R`$-\frac12e^{-1}+\frac12=\frac12\left(1-\frac1e\right)\approx0.316$.`] },
  ] },
  { id: 'exp-log-32', topic, lesson: L4, level: 2, title: 'חזקה של לוגריתם', parts: [
    { prompt: R`חשבו: $\displaystyle\int_1^e\frac{\ln^2x}{x}\,dx$.`, answer: n(1 / 3, R`\frac13`, 0.004), hints: [R`כתבו כמכפלה: $\ln^2x\cdot\frac1x$.`], solution: [R`זו תבנית $f'\cdot f^2$ עם $f=\ln x$, ולכן הקדומה היא $\dfrac{\ln^3x}{3}$.`, R`$\frac13-0=\frac13$.`] },
  ] },
  { id: 'exp-log-33', topic, lesson: L4, level: 2, title: 'שטח מעל גרף מעריכי', parts: [
    { prompt: R`חשבו את השטח המוגבל על ידי הגרף $y=e^x$, הישר $y=4$ וציר $y$.`, answer: n(4 * log(4) - 3, R`4\ln4-3`), hints: ['מצאו את נקודת החיתוך. מי העליון?'], solution: [R`$e^x=4$ כאשר $x=\ln4$. בקטע $[0,\ln4]$ הישר למעלה.`, R`$\displaystyle\int_0^{\ln4}(4-e^x)\,dx=\Big[4x-e^x\Big]_0^{\ln4}=(4\ln4-4)-(0-1)=4\ln4-3\approx2.55$.`] },
  ] },
  { id: 'exp-log-34', topic, lesson: L4, level: 3, title: 'פירוק לפני אינטגרציה', parts: [
    { prompt: R`חשבו את השטח המוגבל על ידי הגרף $y=\dfrac{x+5}{x+2}$, הצירים והישר $x=4$.`, answer: n(4 + 3 * log(3), R`4+3\ln3`), hints: [R`כתבו $x+5=(x+2)+3$.`], solution: [R`$\dfrac{x+5}{x+2}=1+\dfrac{3}{x+2}$.`, R`$\displaystyle\int_0^4\left(1+\frac{3}{x+2}\right)dx=\Big[x+3\ln|x+2|\Big]_0^4=4+3\ln6-3\ln2$.`, R`$=4+3\ln3\approx7.30$.`] },
  ] },
  { id: 'exp-log-35', topic, lesson: L4, level: 3, title: 'שטח נתון ומציאת גבול', stem: R`השטח המוגבל על ידי הגרף $y=e^{-x}$, הצירים והישר $x=a$ ($a>0$) הוא $\frac34$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(log(4), R`\ln4`), hints: [R`כתבו את השטח כאינטגרל מסוים מ־$0$ עד $a$. הקדומה של $e^{-x}$ היא $-e^{-x}$.`], solution: [R`$\displaystyle\int_0^ae^{-x}dx=1-e^{-a}=\frac34$.`, R`$e^{-a}=\frac14$, ולכן $a=\ln4$.`] },
    { prompt: R`הישר $x=b$ מחלק את השטח לשני שטחים שווים. מצאו את $b$.`, answer: n(log(8 / 5), R`\ln\frac85`), hints: [R`חצי מהשטח הוא $\frac38$.`], solution: [R`$1-e^{-b}=\frac38$, ולכן $e^{-b}=\frac58$.`, R`$b=\ln\frac85\approx0.47$. שימו לב ש־$b$ קטן מ־$\frac a2\approx0.69$, כי הפונקציה גבוהה יותר משמאל.`] },
  ] },
  { id: 'exp-log-36', topic, lesson: L4, level: 4, title: 'שטח מול אסימפטוטה', stem: R`נתונה הפונקציה $f(x)=\dfrac{a\,e^x}{e^x+2}$, כאשר $a$ פרמטר. הגרף חותך את ציר $y$ בנקודה $(0,2)$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(6, '6'), hints: [R`הציבו $(0,2)$ בפונקציה. $e^0=1$.`], solution: [R`$f(0)=\frac a3=2$, ולכן $a=6$.`] },
    { prompt: R`הוכיחו שהפונקציה עולה בכל תחום הגדרתה, ומצאו את האסימפטוטות האופקיות.`, answer: open(R`$f'(x)=\dfrac{12e^x}{(e^x+2)^2}>0$; $\;y=0$ משמאל ו־$y=6$ מימין`),
      hints: [R`בנגזרת לפי כלל המנה חלק מהמונה מצטמצם. לאסימפטוטות בדקו כל צד בנפרד.`], solution: [R`המכנה $e^x+2$ חיובי תמיד, ולכן התחום הוא כל $x$.`, R`$f'(x)=\dfrac{6e^x(e^x+2)-6e^x\cdot e^x}{(e^x+2)^2}=\dfrac{12e^x}{(e^x+2)^2}>0$.`, R`כש־$x\to-\infty$: $f\to0$. כש־$x\to\infty$: $f(x)=\dfrac{6}{1+2e^{-x}}\to6$.`] },
    { prompt: R`חשבו את השטח המוגבל על ידי הגרף, הצירים והישר $x=\ln4$.`, answer: n(6 * LN2, R`6\ln2`), hints: ['נגזרת המכנה נמצאת במונה.'], solution: [R`$\displaystyle\int_0^{\ln4}\frac{6e^x}{e^x+2}\,dx=\Big[6\ln(e^x+2)\Big]_0^{\ln4}=6\ln6-6\ln3=6\ln2\approx4.16$.`] },
    { prompt: R`השטח הכלוא בין הגרף, הישר $y=6$, ציר $y$ והישר $x=t$ ($t>0$) הוא $6\ln2$. מצאו את $t$.`, answer: n(log(4), R`\ln4`),
      hints: [R`השטח הוא $\displaystyle\int_0^t(6-f(x))\,dx$.`, R`$t=\ln e^t$.`],
      solution: [R`$\displaystyle\int_0^t\left(6-f(x)\right)dx=6t-6\ln\frac{e^t+2}{3}$.`, R`נכתוב $6t=6\ln e^t$ ונקבל $6\ln\dfrac{3e^t}{e^t+2}=6\ln2$.`, R`$3e^t=2e^t+4$, ולכן $e^t=4$ ו־$t=\ln4\approx1.386$.`] },
  ] },
  { id: 'exp-log-37', topic, lesson: L4, level: 4, title: 'פונקציה אי־זוגית ושטחים', stem: R`נתונה הפונקציה $f(x)=a\,x\,e^{-x^2}$, כאשר $a$ פרמטר. שיפוע המשיק לגרף בראשית הצירים הוא $4$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(4, '4'), hints: [R`גזרו כמכפלה והציבו $x=0$.`], solution: [R`$f'(x)=a\,e^{-x^2}-2ax^2e^{-x^2}=a\,e^{-x^2}(1-2x^2)$.`, R`$f'(0)=a=4$.`] },
    { prompt: 'הוכיחו שהפונקציה אי־זוגית.', answer: open(R`$f(-x)=-4x\,e^{-x^2}=-f(x)$`), hints: [R`החליפו $x$ ב־$-x$. מה קורה ל־$x^2$?`], solution: [R`$f(-x)=4(-x)e^{-(-x)^2}=-4x\,e^{-x^2}=-f(x)$, והתחום הוא כל $x$.`] },
    { prompt: R`מהו שיעור ה־$x$ של נקודת המקסימום?`, answer: n(sqrt(0.5), R`\frac{1}{\sqrt2}`), hints: [R`השתמשו בנגזרת מהסעיף הראשון. הגורם המעריכי חיובי תמיד.`], solution: [R`$1-2x^2=0$, ולכן $x=\pm\frac{1}{\sqrt2}$. המקסימום בחיובי, המינימום בשלילי.`] },
    { prompt: R`השטח המוגבל על ידי הגרף, ציר $x$ והישר $x=t$ ($t>0$) הוא $\frac32$. מצאו את $t$.`, answer: n(sqrt(log(4)), R`\sqrt{\ln4}`), hints: [R`נגזרת המעריך היא $-2x$, והיא מופיעה עד כדי קבוע. הקדומה היא $-2e^{-x^2}$.`], solution: [R`$\displaystyle\int_0^t4x\,e^{-x^2}dx=\Big[-2e^{-x^2}\Big]_0^t=2-2e^{-t^2}$.`, R`$2-2e^{-t^2}=\frac32$, ולכן $e^{-t^2}=\frac14$ ו־$t^2=\ln4$.`, R`$t=\sqrt{\ln4}\approx1.177$.`] },
    { prompt: R`הישר $y=\dfrac{4x}{e}$ חותך את הגרף בראשית ובנקודה נוספת ברביע הראשון. חשבו את השטח הכלוא ביניהם ברביע הראשון.`, answer: n(2 - 4 / E, R`2-\frac4e`), hints: [R`$4x\,e^{-x^2}=4x\,e^{-1}$`], solution: [R`החיתוך הנוסף: $x^2=1$, ולכן $x=1$.`, R`בקטע $(0,1)$ מתקיים $e^{-x^2}>e^{-1}$, ולכן $f$ למעלה.`, R`$\left(2-\frac2e\right)-\left[\frac{2x^2}{e}\right]_0^1=2-\frac4e\approx0.53$.`] },
    { prompt: R`חשבו: $\displaystyle\int_{-2}^2f(x)\,dx$.`, answer: n(0, '0'), hints: [R`היעזרו בכך שהפונקציה אי־זוגית.`], solution: ['הפונקציה אי־זוגית והקטע סימטרי. התרומה השלילית משמאל מבטלת בדיוק את החיובית מימין.'] },
  ] },

  // ---------- 05 derivative graphs ----------
  { id: 'exp-log-38', topic, lesson: L5, level: 1, title: 'לקרוא נגזרת', parts: [
    { prompt: R`בקטע מסוים הגרף של $f'$ נמצא מעל ציר $x$ ויורד. מה נכון לגבי $f$ בקטע?`, answer: pick(2, 'יורדת וקעורה כלפי מטה', 'יורדת וקעורה כלפי מעלה', 'עולה וקעורה כלפי מטה', 'עולה וקעורה כלפי מעלה'), hints: [R`הפרידו בין הסימן של $f'$ לבין הכיוון שלה.`], solution: [R`$f'>0$, ולכן $f$ עולה.`, R`$f'$ יורדת, ולכן $f''\lt0$ ו־$f$ קעורה כלפי מטה. העלייה נעשית מתונה יותר.`] },
  ] },
  { id: 'exp-log-39', topic, lesson: L5, level: 2, title: 'קיצון ופיתול מהנגזרת', stem: R`נתונה הנגזרת $f'(x)=(x-3)e^x$.`, parts: [
    { prompt: R`באיזה $x$ יש ל־$f$ נקודת קיצון?`, answer: n(3, '3'), hints: [R`איפה $f'$ מתאפסת ומחליפה סימן?`], solution: [R`$f'(x)=0$ רק ב־$x=3$. הנגזרת עוברת משלילית לחיובית: מינימום.`] },
    { prompt: R`באיזה $x$ יש ל־$f$ נקודת פיתול?`, answer: n(2, '2'), hints: [R`פיתול של $f$ הוא קיצון של $f'$.`], solution: [R`$f''(x)=e^x+(x-3)e^x=(x-2)e^x$. מתאפסת ומחליפה סימן ב־$x=2$.`] },
  ] },
  { id: 'exp-log-40', topic, lesson: L5, level: 2, title: 'שטח מתחת לגרף הנגזרת', parts: [
    { prompt: R`ידוע ש־$f(1)=5$, $f(4)=-2$, ו־$f'(x)\lt0$ לכל $1\lt x\lt4$. חשבו את השטח המוגבל על ידי גרף $f'$, ציר $x$ והישרים $x=1$, $x=4$.`, answer: n(7, '7'), hints: [R`הנגזרת שלילית. מה זה אומר על סימן האינטגרל?`], solution: [R`$\displaystyle\int_1^4f'(x)\,dx=f(4)-f(1)=-7$.`, R`הגרף מתחת לציר, ולכן השטח הוא $7$.`] },
  ] },
  { id: 'exp-log-41', topic, lesson: L5, level: 2, title: 'שחזור פונקציה', parts: [
    { prompt: R`נתון $f'(x)=\dfrac{4}{2x+1}$ עבור $x>-\frac12$, ו־$f(0)=3$. חשבו את $f(4)$.`, answer: n(3 + 4 * log(3), R`3+4\ln3`), hints: [R`מצאו פונקציה קדומה עם קבוע $C$, וקבעו אותו לפי $f(0)=3$.`], solution: [R`$f(x)=2\ln(2x+1)+C$.`, R`$f(0)=C=3$.`, R`$f(4)=2\ln9+3=4\ln3+3\approx7.39$.`] },
  ] },
  { id: 'exp-log-42', topic, lesson: L5, level: 3, title: 'הרכבות של פונקציה לא מפורשת', stem: R`$f$ גזירה וחיובית לכל $x$. נקודת הקיצון היחידה שלה היא מינימום ב־$(3,1)$, ו־$f(5)=e$.`, parts: [
    { prompt: R`מהו הערך הקטן ביותר של $\ln f(x)$?`, answer: n(0, '0'), hints: [R`$\ln$ פונקציה עולה, ולכן מקום המינימום נשמר.`], solution: [R`$\ln$ עולה, ולכן המינימום נשאר ב־$x=3$. ערכו $\ln1=0$.`] },
    { prompt: R`ל־$\dfrac{1}{f(x)}$ יש ב־$x=3$:`, answer: pick(0, 'מקסימום', 'מינימום', 'פיתול', 'אסימפטוטה אנכית'), hints: [R`גזרו את $\frac1f$ והשוו את הסימן שלה לסימן של $f'$.`], solution: [R`$\left(\frac1f\right)'=-\frac{f'}{f^2}$. הסימן הפוך לסימן $f'$, ולכן המינימום הופך למקסימום.`] },
    { prompt: R`חשבו: $\displaystyle\int_3^5\frac{f'(x)}{f(x)}\,dx$.`, answer: n(1, '1'), hints: [R`נגזרת חלקי פונקציה: מהי הקדומה?`], solution: [R`הקדומה היא $\ln f(x)$, ולכן $\ln f(5)-\ln f(3)=\ln e-\ln1=1$.`] },
  ] },
  { id: 'exp-log-43', topic, lesson: L5, level: 4, title: 'מהנגזרת אל הפונקציה', stem: R`נתונה פונקציית הנגזרת $f'(x)=e^{2x}-5e^x+4$, ונתון ש־$f(0)=0$.`, parts: [
    { prompt: R`ל־$f$ נקודת מינימום אחת. מהו שיעור ה־$x$ שלה?`, answer: n(log(4), R`\ln4`), hints: [R`הציבו $t=e^x$ ופרקו לגורמים.`], solution: [R`$(e^x-1)(e^x-4)=0$, ולכן $x=0$ או $x=\ln4$.`, R`$f'>0$ עבור $x\lt0$, שלילית בין $0$ ל־$\ln4$, וחיובית אחרי. ב־$x=0$ מקסימום, ב־$x=\ln4$ מינימום.`] },
    { prompt: R`מהו שיעור ה־$x$ של נקודת הפיתול של $f$?`, answer: n(log(2.5), R`\ln\frac52`), hints: [R`גזרו את $f'$ והוציאו $e^x$ גורם משותף.`], solution: [R`$f''(x)=2e^{2x}-5e^x=e^x(2e^x-5)$.`, R`$e^x=\frac52$, ולכן $x=\ln\frac52\approx0.916$.`] },
    { prompt: R`מהו שיעור ה־$y$ של נקודת המינימום?`, answer: n(4 * log(4) - 7.5, R`4\ln4-\frac{15}{2}`), hints: [R`מצאו את $f$ בעזרת אינטגרל, וקבעו את $C$ לפי $f(0)=0$.`], solution: [R`$f(x)=\frac12e^{2x}-5e^x+4x+C$. מ־$f(0)=0$: $C=\frac92$.`, R`$f(\ln4)=8-20+4\ln4+\frac92=4\ln4-\frac{15}2\approx-1.95$.`] },
    { prompt: R`חשבו את השטח הכלוא בין הגרף של $f'$ לציר $x$.`, answer: n(7.5 - 4 * log(4), R`\frac{15}{2}-4\ln4`), hints: ['אין צורך בחישוב חדש.'], solution: [R`השטח הוא $f(0)-f(\ln4)=\frac{15}2-4\ln4\approx1.95$.`] },
    { prompt: R`כמה פתרונות יש למשוואה $f(x)=0$?`, answer: n(2, '2'), hints: [R`מה קורה ל־$f$ בשני הקצוות?`], solution: [R`כש־$x\to-\infty$ המחובר $4x$ קובע ו־$f\to-\infty$. $f$ עולה עד המקסימום $(0,0)$, כלומר נוגעת בציר ב־$x=0$.`, R`אחר כך היא יורדת למינימום שלילי ועולה לאינסוף, ולכן חותכת פעם נוספת. בסך הכול $2$ פתרונות.`] },
  ] },
  { id: 'exp-log-44', topic, lesson: L5, level: 4, title: 'פונקציה זוגית בלי נוסחה', stem: R`$f$ פונקציה זוגית, חיובית וגזירה לכל $x$, היורדת עבור $x>0$. הישר $y=0$ הוא אסימפטוטה אופקית שלה. נתון ש־$f(0)=\ln8$ ו־$f(2)=\ln3$. נגדיר $h(x)=e^{f(x)}$ ו־$g(x)=f'(x)\,e^{f(x)}$.`, parts: [
    { prompt: R`מהו הערך הגדול ביותר של $h$?`, answer: n(8, '8'), hints: [R`היכן נמצא המקסימום של $f$ עצמה?`], solution: [R`$f$ זוגית ויורדת מימין, ולכן המקסימום שלה ב־$x=0$. $e^x$ עולה, ולכן גם ל־$h$ שם מקסימום: $e^{\ln8}=8$.`] },
    { prompt: R`לגרף $h$ אסימפטוטה אופקית $y=k$. מהו $k$?`, answer: n(1, '1'), hints: [R`$f(x)\to0$. לאן שואף $e^{f(x)}$?`], solution: [R`$h(x)\to e^0=1$.`] },
    { prompt: R`הפונקציה $g$ היא:`, answer: pick(1, 'זוגית', 'אי־זוגית', 'לא זוגית ולא אי־זוגית'), hints: ['הנגזרת של פונקציה זוגית היא אי־זוגית.'], solution: [R`$f(-x)=f(x)$. גוזרים: $-f'(-x)=f'(x)$, כלומר $f'$ אי־זוגית.`, R`$g(-x)=f'(-x)e^{f(-x)}=-f'(x)e^{f(x)}=-g(x)$.`] },
    { prompt: R`חשבו את השטח המוגבל על ידי גרף $g$, ציר $x$ והישר $x=2$ עבור $0\le x\le2$.`, answer: n(5, '5'), hints: [R`$g$ היא הנגזרת של $h$. מה הסימן של $g$ עבור $x>0$?`], solution: [R`$g=h'$. עבור $x>0$ מתקיים $f'\lt0$ ולכן $g\le0$.`, R`השטח: $h(0)-h(2)=8-3=5$.`] },
    { prompt: R`מהו השטח הכולל המוגבל על ידי גרף $g$, ציר $x$ והישרים $x=-2$, $x=2$?`, answer: n(10, '10'), hints: [R`היעזרו בסימטריה של $g$. שטח הוא תמיד חיובי.`], solution: [R`$g$ אי־זוגית, ולכן השטח משמאל שווה לשטח מימין: $5+5=10$. (האינטגרל, לעומת זאת, הוא $0$.)`] },
  ] },

  // ---------- 06 optimization ----------
  { id: 'exp-log-45', topic, lesson: L6, level: 2, title: 'מלבן מתחת לגרף', stem: R`מלבן חסום ברביע הראשון: שתיים מצלעותיו על הצירים וקודקוד אחד על הגרף $y=6e^{-x/2}$. נסמן ב־$t$ את שיעור ה־$x$ של הקודקוד.`, parts: [
    { prompt: R`עבור איזה $t$ שטח המלבן מקסימלי?`, answer: n(2, '2'), hints: [R`שטח המלבן הוא $t$ כפול גובה הנקודה שעל הגרף.`], solution: [R`$S(t)=6t\,e^{-t/2}$, $t>0$.`, R`$S'(t)=6e^{-t/2}\left(1-\frac t2\right)$. מתאפסת ב־$t=2$; חיובית לפניה ושלילית אחריה, ולכן מקסימום יחיד.`] },
    { prompt: 'מהו השטח המקסימלי?', answer: n(12 / E, R`\frac{12}{e}`), hints: [R`הציבו את $t$ שמצאתם בפונקציית השטח.`], solution: [R`$S(2)=12e^{-1}\approx4.41$.`] },
  ] },
  { id: 'exp-log-46', topic, lesson: L6, level: 2, title: 'קטע אנכי קצר ביותר', parts: [
    { prompt: R`ישר המקביל לציר $y$ חותך את הישר $y=x$ ואת הגרף $y=\ln x$ בנקודות $A$ ו־$B$. מהו האורך הקטן ביותר של $AB$?`, answer: n(1, '1'), hints: [R`מי נמצא למעלה, $x$ או $\ln x$?`], solution: [R`$d(x)=x-\ln x$, $x>0$.`, R`$d'(x)=1-\frac1x$, מתאפסת ב־$x=1$, שלילית לפניה וחיובית אחריה: מינימום.`, R`$d(1)=1$. המינימום חיובי, ולכן הישר תמיד מעל הגרף והנוסחה תקפה.`] },
  ] },
  { id: 'exp-log-47', topic, lesson: L6, level: 3, title: 'מלבן סימטרי', stem: R`בין הגרף $f(x)=e^{-x^2/8}$ לציר $x$ חסום מלבן: שני קודקודים על ציר $x$ ושניים על הגרף.`, parts: [
    { prompt: R`הראו שהמלבן סימטרי ביחס לציר $y$.`, answer: open(R`$f$ זוגית ומונוטונית בכל צד, ולכן נקודות באותו גובה הן $(t,f(t))$ ו־$(-t,f(t))$`), hints: [R`הצלע העליונה אופקית. מה זה אומר על שני הקודקודים שעל הגרף?`], solution: [R`הצלע העליונה מקבילה לציר $x$, ולכן שני הקודקודים שעל הגרף באותו גובה.`, R`$f(-x)=f(x)$, ו־$f$ יורדת עבור $x>0$. לכן כל גובה מתקבל בדיוק פעמיים, ב־$t$ וב־$-t$.`] },
    { prompt: 'מהו אורך הבסיס של המלבן ששטחו מקסימלי?', answer: n(4, '4'), hints: [R`סמנו קודקוד ב־$(t,f(t))$. מהו אורך הבסיס?`], solution: [R`$S(t)=2t\,e^{-t^2/8}$, $t>0$.`, R`$S'(t)=2e^{-t^2/8}\left(1-\frac{t^2}{4}\right)$, ולכן $t=2$. חיובית לפניה ושלילית אחריה: מקסימום.`, R`אורך הבסיס הוא $2t=4$.`] },
    { prompt: 'מהו השטח המקסימלי?', answer: n(4 * exp(-0.5), R`\frac{4}{\sqrt e}`), hints: [R`הציבו $t=2$ בפונקציית השטח.`], solution: [R`$S(2)=4e^{-1/2}\approx2.43$.`] },
  ] },
  { id: 'exp-log-48', topic, lesson: L6, level: 3, title: 'מרחק בין גרף לישר', parts: [
    { prompt: R`מהו המרחק האנכי הקטן ביותר בין הגרף $y=e^x$ לישר $y=2x$?`, answer: n(2 - 2 * LN2, R`2-2\ln2`), hints: [R`כתבו את המרחק כהפרש: $e^x-2x$.`], solution: [R`$d(x)=e^x-2x$, $d'(x)=e^x-2$.`, R`מתאפסת ב־$x=\ln2$, שלילית לפניה וחיובית אחריה: מינימום.`, R`$d(\ln2)=2-2\ln2\approx0.61>0$, ולכן הגרף תמיד מעל הישר.`] },
  ] },
  { id: 'exp-log-49', topic, lesson: L6, level: 3, title: 'המינימום הגבוה ביותר', stem: R`נתונה משפחת הפונקציות $f(x)=e^x-ax$, כאשר $a>0$ פרמטר.`, parts: [
    { prompt: R`הביעו באמצעות $a$ את שיעור ה־$y$ של נקודת המינימום של $f$.`, answer: open(R`$m(a)=a-a\ln a$`), hints: [R`מצאו איפה $f'=0$, והציבו בפונקציה.`], solution: [R`$f'(x)=e^x-a=0$, ולכן $x=\ln a$. $f''(x)=e^x>0$, מינימום.`, R`$f(\ln a)=a-a\ln a$.`] },
    { prompt: R`עבור איזה $a$ ערך המינימום הוא הגדול ביותר?`, answer: n(1, '1'), hints: [R`עכשיו $a$ הוא המשתנה. גזרו את $m(a)$.`], solution: [R`$m'(a)=1-(\ln a+1)=-\ln a$.`, R`מתאפסת ב־$a=1$, חיובית לפניה ושלילית אחריה: מקסימום. $m(1)=1$.`] },
  ] },
  { id: 'exp-log-50', topic, lesson: L6, level: 4, title: 'משולש שיוצר משיק ללוגריתם', stem: R`בנקודה $P(t,\ln t)$ שעל הגרף $f(x)=\ln x$, כאשר $0\lt t\lt e$, העבירו משיק. המשיק יוצר משולש עם הצירים.`, parts: [
    { prompt: R`הביעו באמצעות $t$ את נקודות החיתוך של המשיק עם הצירים.`, answer: open(R`$\left(t(1-\ln t),0\right)$ ו־$(0,\ln t-1)$`), hints: [R`השיפוע ב־$P$ הוא $\frac1t$. כתבו את משוואת המשיק.`], solution: [R`המשיק: $y=\frac1t(x-t)+\ln t=\frac xt+\ln t-1$.`, R`$x=0$ נותן $y=\ln t-1$. $y=0$ נותן $x=t(1-\ln t)$.`] },
    { prompt: R`מצאו את שטח המשולש כאשר $t=1$.`, answer: n(0.5, R`\frac12`), hints: [R`שטח משולש ישר זווית: חצי ממכפלת הניצבים. הניצבים הם מרחקי נקודות החיתוך מהראשית.`], solution: [R`$S(t)=\dfrac{t(1-\ln t)\cdot(1-\ln t)}{2}=\dfrac{t(1-\ln t)^2}{2}$.`, R`$S(1)=\frac12$.`] },
    { prompt: R`עבור איזה $t$ השטח מקסימלי?`, answer: n(1 / E, R`\frac1e`, 0.004), hints: [R`אל תפתחו סוגריים. הוציאו $(1-\ln t)$ גורם משותף.`], solution: [R`$S'(t)=\frac12\left[(1-\ln t)^2+t\cdot2(1-\ln t)\cdot\left(-\frac1t\right)\right]=\frac12(1-\ln t)(-1-\ln t)$.`, R`בתחום $0\lt t\lt e$ מתקיים $1-\ln t>0$, ולכן הסימן נקבע לפי $-1-\ln t$: חיובי עד $t=\frac1e$ ושלילי אחריו. זה מקסימום.`] },
    { prompt: 'מהו השטח המקסימלי?', answer: n(2 / E, R`\frac2e`), hints: [R`הציבו $t=\frac1e$. $\ln\frac1e=-1$.`], solution: [R`$S\left(\frac1e\right)=\dfrac{\frac1e\cdot(1+1)^2}{2}=\frac2e\approx0.736$.`] },
  ] },
] satisfies Exercise[] as Exercise[];
