import type { Answer, Curve, Exercise, PlotFigure } from '../types';

const n = (value: number, display: string, tol?: number): Answer => (tol === undefined ? { kind: 'number', value, display } : { kind: 'number', value, display, tol });
const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
const open = (display: string): Answer => ({ kind: 'open', display });
const { E, LN2, log, exp, sqrt } = Math;
const R = String.raw;
const L1 = 'exp-log/01-exponential', L2 = 'exp-log/02-logarithmic', L3 = 'exp-log/03-investigation';
const L4 = 'exp-log/04-integrals', L5 = 'exp-log/05-derivative-graphs', L6 = 'exp-log/06-optimization';
const topic = 'exp-log' as const;

type Args = [no: number, lesson: string, unit: string, level: Exercise['level'], title: string, prompt: string, answer: Answer, hint: string, ...solution: string[]];
const short = (id: string, use: Exercise['use'], [, lesson, unit, level, title, prompt, answer, hint, ...solution]: Args): Exercise =>
  ({ id, topic, lesson, unit: `${lesson}/${unit}`, use, level, title, parts: [{ prompt, answer, hints: [hint], solution }] });
const p = (...a: Args) => short(`exp-log-${a[0]}`, 'practice', a);
const q = (...a: Args) => short(`exp-log-q${String(a[0]).padStart(2, '0')}`, 'quiz', a);

const plot = (alt: string, x: [number, number], y: [number, number], curves: Curve[], numbers = true): PlotFigure => ({ kind: 'plot', alt, x, y, curves, numbers });
/** f' whose areas on [0, 2] and [2, 4] are 5 and 3. */
const AREA_F = '2.8293*(2-x)*e^(-0.1916*x)';

const all = [
  // ---------- 01 exponential ----------
  { id: 'exp-log-01', topic, lesson: L1, unit: L1 + '/02-derivative', level: 1, title: 'שיפוע בנקודה', parts: [
    { prompt: R`נתונה $f(x)=e^{4x-3}$. חשבו את $f'(1)$.`, answer: n(4 * E, R`4e`),
      hints: [R`הפונקציה הפנימית היא $4x-3$. מה הנגזרת שלה?`],
      solution: [R`לפי כלל השרשרת $f'(x)=4e^{4x-3}$.`, R`$f'(1)=4e^{4-3}=4e\approx10.87$.`] },
  ] },
  { id: 'exp-log-02', topic, lesson: L1, unit: L1 + '/01-equations', level: 1, title: 'משוואות עם אותו בסיס', parts: [
    { prompt: R`פתרו: $e^{2x-6}=1$.`, answer: n(3, '3'), hints: [R`באיזו חזקה $e$ שווה $1$?`],
      solution: [R`$1=e^0$, ולכן $2x-6=0$.`, R`$x=3$.`] },
    { prompt: R`פתרו: $4^x=32$.`, answer: n(2.5, R`\frac52`), hints: [R`כתבו את שני האגפים כחזקות של $2$.`],
      solution: [R`$4^x=2^{2x}$ ו־$32=2^5$.`, R`$2x=5$, ולכן $x=\frac52$.`] },
  ] },
  { id: 'exp-log-03', topic, lesson: L1, unit: L1 + '/02-derivative', level: 1, title: 'נגזרת בבסיס אחר', parts: [
    { prompt: R`מהי הנגזרת של $f(x)=7^{x}$?`,
      answer: pick(2, R`$x\cdot7^{x-1}$`, R`$7^x$`, R`$7^x\ln7$`, R`$\dfrac{7^x}{\ln7}$`),
      hints: [R`כתבו $7=e^{\ln7}$ וגזרו לפי כלל השרשרת.`],
      solution: [R`$7^x=e^{x\ln7}$.`, R`הנגזרת הפנימית היא $\ln7$, ולכן $f'(x)=e^{x\ln7}\cdot\ln7=7^x\ln7$. האפשרות הראשונה היא כלל החזקה, שמתאים רק כשהמשתנה בבסיס. האחרונה היא הפונקציה הקדומה.`] },
  ] },
  { id: 'exp-log-04', topic, lesson: L1, unit: L1 + '/02-derivative', level: 2, title: 'מכפלה עם פונקציה מעריכית', stem: R`נתונה הפונקציה $f(x)=x\,e^{-2x}$.`, parts: [
    { prompt: R`מצאו את שיעור ה־$x$ של הנקודה שבה המשיק לגרף מקביל לציר $x$.`, answer: n(0.5, R`\frac12`),
      hints: ['משיק מקביל לציר: השיפוע אפס.', R`גזרו לפי כלל המכפלה והוציאו $e^{-2x}$ גורם משותף.`],
      solution: [R`$f'(x)=e^{-2x}-2x\,e^{-2x}=e^{-2x}(1-2x)$.`, R`$e^{-2x}>0$ לכל $x$, ולכן $1-2x=0$ ו־$x=\frac12$.`] },
    { prompt: R`מהו שיעור ה־$y$ של הנקודה?`, answer: n(1 / (2 * E), R`\frac{1}{2e}`, 0.002), hints: [R`הציבו ב־$f$, לא ב־$f'$.`],
      solution: [R`$f\left(\frac12\right)=\frac12e^{-1}=\frac{1}{2e}\approx0.184$.`] },
  ] },
  { id: 'exp-log-05', topic, lesson: L1, unit: L1 + '/01-equations', level: 2, title: 'הצבה במשוואה מעריכית', parts: [
    { prompt: R`למשוואה $e^{2x}-7e^x+12=0$ שני פתרונות. מהו הגדול שבהם?`, answer: n(log(4), R`\ln4`),
      hints: [R`הציבו $t=e^x$.`], solution: [R`$t^2-7t+12=0$, ולכן $t=3$ או $t=4$.`, R`$x=\ln3$ או $x=\ln4$. הגדול הוא $\ln4\approx1.386$.`] },
    { prompt: R`פתרו: $e^x-6e^{-x}=1$.`, answer: n(log(3), R`\ln3`), hints: [R`כפלו את שני האגפים ב־$e^x$.`, R`זכרו ש־$e^x>0$.`],
      solution: [R`אחרי הכפלה ב־$e^x$: $e^{2x}-e^x-6=0$.`, R`$t^2-t-6=0$, ולכן $t=3$ או $t=-2$.`, R`$e^x=-2$ לא אפשרי. נשאר $x=\ln3\approx1.099$.`] },
  ] },
  { id: 'exp-log-06', topic, lesson: L1, unit: L1 + '/03-tangent', level: 2, title: 'משיק ומשולש', stem: R`לגרף הפונקציה $f(x)=2e^x-x$ העבירו משיק בנקודת החיתוך עם ציר $y$.`, parts: [
    { prompt: 'מהו שיפוע המשיק?', answer: n(1, '1'), solution: [R`$f'(x)=2e^x-1$.`, R`$f'(0)=2-1=1$.`], hints: [R`בחיתוך עם ציר $y$ מתקיים $x=0$.`] },
    { prompt: 'חשבו את שטח המשולש שיוצר המשיק עם הצירים.', answer: n(2, '2'), hints: ['כתבו את משוואת המשיק ומצאו את שתי נקודות החיתוך שלו עם הצירים.'],
      solution: [R`$f(0)=2$, ולכן המשיק הוא $y=x+2$.`, R`הוא חותך את הצירים ב־$(0,2)$ וב־$(-2,0)$.`, R`$S=\frac{2\cdot2}{2}=2$.`] },
  ] },
  { id: 'exp-log-07', topic, lesson: L1, unit: L1 + '/03-tangent', level: 3, title: 'משיק מנקודה חיצונית', stem: R`מהנקודה $A(1,0)$ העבירו משיק לגרף הפונקציה $f(x)=e^x$.`, parts: [
    { prompt: R`מהו שיעור ה־$x$ של נקודת ההשקה?`, answer: n(2, '2'), hints: [R`$A$ אינה על הגרף. סמנו את נקודת ההשקה $\left(t,e^t\right)$.`, 'כתבו את השיפוע בשתי דרכים: לפי הנגזרת ולפי שתי נקודות.'],
      solution: [R`לפי הנגזרת השיפוע הוא $e^t$. לפי הנקודות הוא $\dfrac{e^t-0}{t-1}$.`, R`$e^t=\dfrac{e^t}{t-1}$. מחלקים ב־$e^t\neq0$: $t-1=1$.`, R`$t=2$.`] },
    { prompt: 'מהו שיפוע המשיק?', answer: n(E ** 2, R`e^2`), hints: [R`הציבו ב־$f'$ את שיעור ה־$x$ שמצאתם.`], solution: [R`$f'(2)=e^2\approx7.389$. משוואת המשיק: $y=e^2(x-1)$.`] },
  ] },
  { id: 'exp-log-08', topic, lesson: L1, unit: L1 + '/04-combined', level: 3, title: 'שני פרמטרים', stem: R`נתונה הפונקציה $f(x)=a\,e^{bx}$. הגרף עובר בנקודה $(0,3)$, ושיפוע המשיק בנקודה זו הוא $6$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(3, '3'), hints: [R`הציבו את הנקודה $(0,3)$ בפונקציה.`], solution: [R`$f(0)=a\,e^0=a=3$.`] },
    { prompt: R`מצאו את $b$.`, answer: n(2, '2'), hints: [R`גזרו: הנגזרת הפנימית היא $b$. הציבו $x=0$.`], solution: [R`$f'(x)=ab\,e^{bx}$, ולכן $f'(0)=ab=3b=6$ ו־$b=2$.`] },
    { prompt: R`המשיק לגרף בנקודה שבה $x=\ln2$ חותך את ציר $y$. מהו שיעור ה־$y$ של נקודת החיתוך?`, answer: n(12 - 24 * LN2, R`12-24\ln2`),
      hints: [R`$e^{2\ln2}=\left(e^{\ln2}\right)^2$.`],
      solution: [R`$f(\ln2)=3\cdot4=12$ ו־$f'(\ln2)=6\cdot4=24$.`, R`המשיק: $y=24(x-\ln2)+12$.`, R`עבור $x=0$: $y=12-24\ln2\approx-4.64$.`] },
  ] },
  { id: 'exp-log-09', topic, lesson: L1, unit: L1 + '/04-combined', level: 4, title: 'סכום של שתי פונקציות מעריכיות', stem: R`נתונה הפונקציה $f(x)=e^x+a\,e^{-x}$, כאשר $a>0$ פרמטר. שיפוע המשיק לגרף בנקודה שבה $x=0$ הוא $-3$.`, parts: [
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
  { id: 'exp-log-10', topic, lesson: L2, unit: L2 + '/01-domain', level: 1, title: 'תחום הגדרה', parts: [
    { prompt: R`מהו תחום ההגדרה של $f(x)=\ln(6-2x)$?`, answer: pick(1, R`$x>3$`, R`$x\lt3$`, R`$x\neq3$`, R`$x\le3$`), hints: ['הביטוי בתוך הלוגריתם חייב להיות חיובי ממש.'],
      solution: [R`$6-2x>0$, כלומר $2x\lt6$.`, R`$x\lt3$. הערך $x=3$ עצמו לא כלול, כי $\ln0$ לא מוגדר.`] },
  ] },
  { id: 'exp-log-11', topic, lesson: L2, unit: L2 + '/02-rules-and-equations', level: 1, title: 'חוקי לוגריתמים', parts: [
    { prompt: R`חשבו: $\log_2 40-\log_2 5$.`, answer: n(3, '3'), solution: [R`$\log_2\frac{40}{5}=\log_2 8=3$.`], hints: ['הפרש של לוגריתמים הוא לוגריתם של מנה.'] },
    { prompt: R`חשבו: $\log_9 27$.`, answer: n(1.5, R`\frac32`), hints: [R`כתבו את $9$ ואת $27$ כחזקות של $3$.`], solution: [R`מחפשים $y$ כך ש־$9^y=27$, כלומר $3^{2y}=3^3$.`, R`$y=\frac32$.`] },
  ] },
  { id: 'exp-log-12', topic, lesson: L2, unit: L2 + '/03-derivative', level: 1, title: 'נגזרת של לוגריתם', parts: [
    { prompt: R`נתונה $f(x)=\ln(3x^2+1)$. חשבו את $f'(1)$.`, answer: n(1.5, R`\frac32`), hints: [R`$(\ln u)'=\frac{u'}{u}$`],
      solution: [R`$f'(x)=\dfrac{6x}{3x^2+1}$.`, R`$f'(1)=\frac64=\frac32$.`] },
  ] },
  { id: 'exp-log-13', topic, lesson: L2, unit: L2 + '/03-derivative', level: 2, title: 'מכפלה עם לוגריתם', stem: R`נתונה הפונקציה $f(x)=x^2\ln x$.`, parts: [
    { prompt: R`חשבו את $f'(e)$.`, answer: n(3 * E, R`3e`), hints: [R`כלל המכפלה, ואז הציבו $\ln e=1$.`], solution: [R`$f'(x)=2x\ln x+x^2\cdot\frac1x=x(2\ln x+1)$.`, R`$f'(e)=e(2+1)=3e\approx8.15$.`] },
    { prompt: R`מצאו את שיעור ה־$x$ של נקודת הקיצון.`, answer: n(exp(-0.5), R`\frac{1}{\sqrt e}`), hints: [R`$x=0$ אינו בתחום ההגדרה.`],
      solution: [R`$x>0$, ולכן $2\ln x+1=0$ ו־$\ln x=-\frac12$.`, R`$x=e^{-1/2}=\frac{1}{\sqrt e}\approx0.607$.`] },
    { prompt: R`מהו ערך הפונקציה בנקודת הקיצון?`, answer: n(-1 / (2 * E), R`-\frac{1}{2e}`, 0.002), hints: [R`$\ln\left(e^{-1/2}\right)=-\frac12$.`], solution: [R`$\left(e^{-1/2}\right)^2\cdot\left(-\frac12\right)=-\frac{1}{2e}\approx-0.184$. זו נקודת מינימום.`] },
  ] },
  { id: 'exp-log-14', topic, lesson: L2, unit: L2 + '/02-rules-and-equations', level: 2, title: 'משוואות לוגריתמיות', parts: [
    { prompt: R`פתרו: $\ln x+\ln(x+2)=\ln24$.`, answer: n(4, '4'), hints: ['רשמו קודם את התחום.'],
      solution: [R`התחום: $x>0$.`, R`$x(x+2)=24$, כלומר $x^2+2x-24=0$ ו־$x=4$ או $x=-6$.`, R`$-6$ לא בתחום, ולכן $x=4$.`] },
    { prompt: R`פתרו: $\log_2x+\log_4x=6$.`, answer: n(16, '16'), hints: [R`עברו לבסיס משותף: $\log_4x=\dfrac{\log_2x}{\log_24}$.`],
      solution: [R`$\log_4x=\frac12\log_2x$.`, R`$\frac32\log_2x=6$, ולכן $\log_2x=4$ ו־$x=16$.`] },
  ] },
  { id: 'exp-log-15', topic, lesson: L2, unit: L2 + '/01-domain', level: 2, title: 'תחום עם שני תנאים', parts: [
    { prompt: R`מהו תחום ההגדרה של $f(x)=\dfrac{\ln(x^2-5x+6)}{x-4}$?`,
      answer: pick(3, R`$2\lt x\lt3$`, R`$x\neq4$`, R`$x\lt2\quad\text{או}\quad x>3$`, R`$x\lt2\quad\text{או}\quad x>3,\quad x\neq4$`), hints: ['יש תנאי מהלוגריתם ותנאי נוסף מהמכנה.'],
      solution: [R`$x^2-5x+6=(x-2)(x-3)>0$, ולכן $x\lt2$ או $x>3$.`, R`המכנה: $x\neq4$. הערך $4$ נמצא בתחום שמצאנו, ולכן צריך להוציא אותו.`] },
  ] },
  { id: 'exp-log-16', topic, lesson: L2, unit: L2 + '/03-derivative', level: 3, title: 'משיק ללוגריתם דרך נקודה על ציר y', stem: R`ישר העובר בנקודה $(0,1)$ משיק לגרף $f(x)=\ln x$.`, parts: [
    { prompt: R`מהו שיעור ה־$x$ של נקודת ההשקה?`, answer: n(E ** 2, R`e^2`), hints: [R`כתבו את משוואת המשיק בנקודה $(t,\ln t)$ והציבו בה $(0,1)$.`],
      solution: [R`המשיק: $y=\frac1t(x-t)+\ln t=\frac xt+\ln t-1$.`, R`הצבת $(0,1)$: $\ln t-1=1$, ולכן $\ln t=2$.`, R`$t=e^2\approx7.39$.`] },
    { prompt: 'מהו שיפוע הישר?', answer: n(exp(-2), R`\frac{1}{e^2}`, 0.001), hints: [R`השיפוע הוא $\frac1x$ בנקודת ההשקה.`], solution: [R`$f'(e^2)=\frac{1}{e^2}\approx0.135$.`] },
  ] },
  { id: 'exp-log-17', topic, lesson: L2, unit: L2 + '/04-combined', level: 3, title: 'לוגריתם בבסיס 2 עם פרמטר', stem: R`לפונקציה $f(x)=\log_2(x^2+ax+8)$ יש נקודת קיצון שבה $x=2$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(-4, '-4'), hints: [R`בנקודת קיצון $f'=0$. מספיק לאפס את המונה.`], solution: [R`$f'(x)=\dfrac{2x+a}{(x^2+ax+8)\ln2}$.`, R`$f'(2)=0$ כאשר $4+a=0$, ולכן $a=-4$.`] },
    { prompt: R`הראו שהפונקציה מוגדרת לכל $x$.`, answer: open(R`הדיסקרימיננטה שלילית: $16-32=-16$, ולכן הביטוי חיובי תמיד`), hints: [R`בדקו את הדיסקרימיננטה, או השלימו לריבוע.`], solution: [R`$x^2-4x+8=(x-2)^2+4\ge4>0$ לכל $x$.`] },
    { prompt: 'מהו ערך הפונקציה בנקודת הקיצון, ומה סוגה? רשמו את הערך.', answer: n(2, '2'), hints: [R`הציבו $x=2$ בביטוי שבתוך הלוגריתם.`], solution: [R`$f(2)=\log_2 4=2$.`, R`המכנה חיובי, ולכן סימן $f'$ הוא סימן $2x-4$: שלילי ואז חיובי. זו נקודת מינימום.`] },
  ] },
  { id: 'exp-log-18', topic, lesson: L2, unit: L2 + '/04-combined', level: 4, title: 'ריבוע של לוגריתם', stem: R`נתונה הפונקציה $f(x)=\ln^2x-a\ln x$, כאשר $a$ פרמטר. לפונקציה נקודת קיצון שבה $x=e$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(2, '2'), hints: [R`$\left(\ln^2x\right)'=2\ln x\cdot\frac1x$`], solution: [R`$f'(x)=\dfrac{2\ln x-a}{x}$.`, R`$f'(e)=0$ נותן $2-a=0$, ולכן $a=2$.`] },
    { prompt: R`הגרף חותך את ציר $x$ בשתי נקודות. מהו שיעור ה־$x$ הגדול?`, answer: n(E ** 2, R`e^2`), hints: [R`הוציאו $\ln x$ גורם משותף.`], solution: [R`$\ln x(\ln x-2)=0$, ולכן $x=1$ או $x=e^2$.`] },
    { prompt: 'מהו ערך הפונקציה בנקודת הקיצון?', answer: n(-1, '-1'), hints: [R`$\ln e=1$.`], solution: [R`$f(e)=1-2=-1$. לפניה $f'\lt0$ ואחריה $f'>0$, ולכן זה מינימום.`] },
    { prompt: R`מצאו את שיעור ה־$x$ של נקודת הפיתול.`, answer: n(E ** 2, R`e^2`), hints: [R`גזרו שוב לפי כלל המנה וחפשו איפה $f''$ מחליפה סימן.`], solution: [R`$f''(x)=\dfrac{\frac2x\cdot x-(2\ln x-2)}{x^2}=\dfrac{4-2\ln x}{x^2}$.`, R`מתאפסת ומחליפה סימן כאשר $\ln x=2$, כלומר $x=e^2$. נקודת הפיתול נמצאת על ציר $x$.`] },
    { prompt: R`המשיק בנקודת הפיתול חותך את ציר $y$. מהו שיעור ה־$y$ של החיתוך?`, answer: n(-2, '-2'), hints: [R`מצאו את השיפוע בנקודה $(e^2,0)$ וכתבו את משוואת המשיק.`], solution: [R`השיפוע: $f'(e^2)=\dfrac{4-2}{e^2}=\dfrac{2}{e^2}$.`, R`$y=\dfrac{2}{e^2}(x-e^2)$, ולכן עבור $x=0$: $y=-2$.`] },
    { prompt: 'סרטטו סקיצה של גרף הפונקציה.', answer: open(R`יורדת מ־$\infty$ ליד $x=0$, חותכת ב־$(1,0)$, מינימום $(e,-1)$, חותכת ב־$(e^2,0)$ וממשיכה לעלות בלי אסימפטוטה אופקית`), hints: [R`בדקו מה קורה כש־$x\to0^+$ וכש־$x\to\infty$, וסמנו את כל הנקודות שמצאתם.`], solution: [R`כש־$x\to0^+$, $\ln x\to-\infty$ ולכן $\ln x(\ln x-2)\to\infty$: אסימפטוטה אנכית $x=0$.`, R`כש־$x\to\infty$ הפונקציה שואפת לאינסוף, אבל אחרי $x=e^2$ היא קעורה כלפי מטה.`] },
  ] },

  // ---------- 03 investigation ----------
  { id: 'exp-log-19', topic, lesson: L3, unit: L3 + '/01-asymptotes', level: 1, title: 'אסימפטוטה אופקית', parts: [
    { prompt: R`לגרף $f(x)=5+3e^{-x}$ אסימפטוטה אופקית $y=k$. מהו $k$?`, answer: n(5, '5'), hints: [R`בדקו מה קורה ל־$e^{-x}$ כש־$x\to\infty$.`], solution: [R`כש־$x\to\infty$, $e^{-x}\to0$ ולכן $f(x)\to5$.`, R`כש־$x\to-\infty$ הפונקציה שואפת לאינסוף, ולכן אין אסימפטוטה בצד השני.`] },
  ] },
  { id: 'exp-log-20', topic, lesson: L3, unit: L3 + '/04-symmetry-and-absolute', level: 1, title: 'זוגיות', parts: [
    { prompt: R`הפונקציה $f(x)=x\left(e^x-e^{-x}\right)$ היא:`, answer: pick(0, 'זוגית', 'אי־זוגית', 'לא זוגית ולא אי־זוגית'), hints: [R`חשבו את $f(-x)$ ופשטו.`],
      solution: [R`$f(-x)=-x\left(e^{-x}-e^x\right)=x\left(e^x-e^{-x}\right)=f(x)$.`, 'מכפלה של שתי פונקציות אי־זוגיות היא זוגית.'] },
  ] },
  { id: 'exp-log-21', topic, lesson: L3, unit: L3 + '/02-extrema', level: 2, title: 'חקירה בסיסית', stem: R`נתונה הפונקציה $f(x)=(x-4)e^x$.`, parts: [
    { prompt: R`מהו שיעור ה־$x$ של נקודת הקיצון?`, answer: n(3, '3'), hints: [R`כלל המכפלה. הוציאו $e^x$ גורם משותף.`], solution: [R`$f'(x)=e^x+(x-4)e^x=(x-3)e^x$, ולכן $x=3$.`, 'הנגזרת עוברת משלילית לחיובית: מינימום.'] },
    { prompt: R`מהו שיעור ה־$y$ שלה?`, answer: n(-(E ** 3), R`-e^3`), hints: [R`הציבו בפונקציה המקורית.`], solution: [R`$f(3)=-e^3\approx-20.09$.`] },
    { prompt: R`מהו שיעור ה־$x$ של נקודת הפיתול?`, answer: n(2, '2'), hints: [R`גזרו את $f'(x)=(x-3)e^x$ פעם נוספת.`], solution: [R`$f''(x)=e^x+(x-3)e^x=(x-2)e^x$, ומחליפה סימן ב־$x=2$.`] },
    { prompt: R`הישר $y=0$ הוא אסימפטוטה אופקית:`, answer: pick(0, R`רק כש־$x\to-\infty$`, R`רק כש־$x\to\infty$`, 'בשני הצדדים', 'באף צד'), hints: [R`בדקו כל צד בנפרד. אפשר להציב $x=-10$ ו־$x=10$.`], solution: [R`כש־$x\to-\infty$ $e^x$ שואף לאפס מהר יותר מש־$x-4$ גדל בערכו המוחלט, ולכן $(x-4)e^x\to0$. כש־$x\to\infty$ שני הגורמים גדלים.`] },
  ] },
  { id: 'exp-log-22', topic, lesson: L3, unit: L3 + '/03-sketch', level: 2, title: 'כמה פתרונות', stem: R`נתונה הפונקציה $f(x)=x\ln x$.`, parts: [
    { prompt: 'מהו ערך המינימום של הפונקציה?', answer: n(-1 / E, R`-\frac1e`, 0.004), hints: [R`מצאו איפה $\ln x+1=0$ והציבו ב־$f$.`], solution: [R`$f'(x)=\ln x+1=0$, ולכן $x=\frac1e$.`, R`$f\left(\frac1e\right)=\frac1e\cdot(-1)=-\frac1e\approx-0.368$.`] },
    { prompt: R`כמה פתרונות יש למשוואה $x\ln x=-0.2$?`, answer: n(2, '2'), hints: [R`מה קורה ל־$f$ כש־$x\to0^+$?`, 'חשבו על ישר אופקי.'],
      solution: [R`כש־$x\to0^+$, $x\ln x\to0$. הפונקציה יורדת מ־$0$ עד $-0.368$ ואז עולה לאינסוף.`, R`$-0.368\lt-0.2\lt0$, ולכן הישר $y=-0.2$ חותך פעם אחת בירידה ופעם אחת בעלייה: שני פתרונות.`] },
  ] },
  { id: 'exp-log-23', topic, lesson: L3, unit: L3 + '/05-transformations', level: 2, title: 'הזזה ומתיחה', stem: R`לפונקציה $f(x)$ נקודת מקסימום $(2,5)$ ואסימפטוטה אופקית $y=1$. נגדיר $g(x)=3f(x+1)-2$.`, parts: [
    { prompt: R`מהו שיעור ה־$x$ של נקודת המקסימום של $g$?`, answer: n(1, '1'), hints: [R`כדי לקבל $f(2)$ צריך $x+1=2$.`], solution: [R`$x+1=2$, ולכן $x=1$. הגרף זז שמאלה.`] },
    { prompt: R`מהו שיעור ה־$y$ שלה?`, answer: n(13, '13'), hints: [R`הציבו את שיעור ה־$x$ שמצאתם ב־$g$ והשתמשו ב־$f(2)=5$.`], solution: [R`$g(1)=3f(2)-2=15-2=13$.`] },
    { prompt: R`האסימפטוטה האופקית של $g$ היא $y=k$. מהו $k$?`, answer: n(1, '1'), hints: [R`מה קורה לערכים שמתקרבים ל־$1$ אחרי הכפל והחיסור?`], solution: [R`$3\cdot1-2=1$.`] },
    { prompt: R`ל־$h(x)=f(2x)$ יש מקסימום ב־$x=p$. מהו $p$?`, answer: n(1, '1'), hints: [R`כדי לקבל את הערך $f(2)$, מה צריך להיות $2x$?`], solution: [R`$2x=2$, ולכן $x=1$: כיווץ אופקי פי $2$.`] },
  ] },
  { id: 'exp-log-24', topic, lesson: L3, unit: L3 + '/01-asymptotes', level: 2, title: 'אסימפטוטות של מנה', stem: R`נתונה הפונקציה $f(x)=\dfrac{e^x+1}{e^x-3}$.`, parts: [
    { prompt: R`לגרף אסימפטוטה אנכית $x=k$. מהו $k$?`, answer: n(log(3), R`\ln3`), hints: [R`מתי המכנה מתאפס? בדקו גם שהמונה לא מתאפס שם.`], solution: [R`$e^x-3=0$ כאשר $x=\ln3$. המונה שם שווה $4\neq0$, ולכן זו אסימפטוטה.`] },
    { prompt: R`לאיזה מספר שואפת הפונקציה כש־$x\to-\infty$?`, answer: n(-1 / 3, R`-\frac13`), hints: [R`לאן שואף $e^x$ כש־$x\to-\infty$?`], solution: [R`$e^x\to0$, ולכן $f(x)\to\frac{1}{-3}=-\frac13$.`] },
    { prompt: R`לאיזה מספר שואפת הפונקציה כש־$x\to\infty$?`, answer: n(1, '1'), hints: [R`חלקו מונה ומכנה ב־$e^x$.`], solution: [R`$\dfrac{1+e^{-x}}{1-3e^{-x}}\to\frac11=1$.`] },
  ] },
  { id: 'exp-log-25', topic, lesson: L3, unit: L3 + '/08-combined', level: 3, title: 'פרמטר במעריך', stem: R`נתונה הפונקציה $f(x)=x^2e^{-ax}$, כאשר $a>0$ פרמטר. לפונקציה מקסימום מקומי ב־$x=4$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(0.5, R`\frac12`), hints: [R`גזרו, הוציאו $x\,e^{-ax}$ גורם משותף, והציבו $x=4$.`], solution: [R`$f'(x)=2x\,e^{-ax}-a x^2e^{-ax}=x\,e^{-ax}(2-ax)$.`, R`הקיצונים: $x=0$ ו־$x=\frac2a$. מ־$\frac2a=4$ מקבלים $a=\frac12$.`] },
    { prompt: R`מהו שיעור ה־$y$ של נקודת המקסימום?`, answer: n(16 / E ** 2, R`\frac{16}{e^2}`), hints: [R`הציבו $a=\frac12$ ו־$x=4$.`], solution: [R`$f(4)=16e^{-2}\approx2.165$.`] },
    { prompt: R`כמה פתרונות יש למשוואה $f(x)=1$?`, answer: n(3, '3'), hints: ['סרטטו סקיצה: מינימום בראשית, מקסימום, ואסימפטוטה מימין.'],
      solution: [R`כש־$x\to-\infty$ הפונקציה שואפת לאינסוף. היא יורדת ל־$0$ ב־$x=0$, עולה ל־$2.165$ ב־$x=4$ ויורדת לעבר $0$.`, R`$0\lt1\lt2.165$, ולכן הישר $y=1$ פוגש כל אחד משלושת הענפים פעם אחת: $3$ פתרונות.`] },
  ] },
  { id: 'exp-log-26', topic, lesson: L3, unit: L3 + '/04-symmetry-and-absolute', level: 3, title: 'ערך מוחלט של לוגריתם', stem: R`נתונה הפונקציה $g(x)=\left|\ln x-1\right|$.`, parts: [
    { prompt: R`באיזה $x$ מקבלת $g$ את הערך הקטן ביותר שלה?`, answer: n(E, 'e'), hints: [R`ערך מוחלט אינו שלילי. מתי הוא אפס?`], solution: [R`$g(x)\ge0$, והערך $0$ מתקבל כאשר $\ln x=1$, כלומר $x=e$.`] },
    { prompt: R`למשוואה $g(x)=2$ שני פתרונות. מהו הגדול?`, answer: n(E ** 3, R`e^3`), hints: [R`$|u|=2$ פירושו $u=2$ או $u=-2$.`], solution: [R`$\ln x-1=2$ או $\ln x-1=-2$.`, R`$x=e^3\approx20.09$ או $x=e^{-1}$.`] },
    { prompt: 'מהו הקטן?', answer: n(1 / E, R`\frac1e`, 0.004), hints: [R`פתרו את המקרה השני: $\ln x-1=-2$.`], solution: [R`$\ln x=-1$, ולכן $x=\frac1e\approx0.368$.`] },
    { prompt: R`בנקודה $x=e$ הפונקציה $g$:`, answer: pick(1, 'גזירה, והנגזרת אפס', 'אינה גזירה, ויש בה מינימום', 'אינה מוגדרת', 'יש בה מקסימום'), hints: [R`חשבו את השיפוע מימין לנקודה ומשמאל לה. האם הם שווים?`], solution: [R`מימין השיפוע הוא $\frac1x=\frac1e$ ומשמאל $-\frac1e$. השיפועים שונים, ולכן יש "שפיץ". זהו מינימום בלי משיק אופקי.`] },
  ] },
  { id: 'exp-log-27', topic, lesson: L3, unit: L3 + '/08-combined', level: 4, title: 'חקירה עם פרמטר והרכבה עם לוגריתם', stem: R`נתונה הפונקציה $f(x)=\dfrac{e^x-a}{e^{2x}}$, כאשר $a>0$ פרמטר. לפונקציה נקודת קיצון שבה $x=\ln6$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(3, '3'), hints: [R`נוח לכתוב $f(x)=e^{-x}-a\,e^{-2x}$.`], solution: [R`$f'(x)=-e^{-x}+2a\,e^{-2x}=e^{-2x}(2a-e^x)$.`, R`$f'(\ln6)=0$ כאשר $2a=6$, ולכן $a=3$.`] },
    { prompt: R`מצאו את שיעור ה־$x$ של נקודת החיתוך עם ציר $x$.`, answer: n(log(3), R`\ln3`), hints: [R`שבר מתאפס כשהמונה מתאפס.`], solution: [R`$e^x-3=0$, ולכן $x=\ln3$.`] },
    { prompt: 'מהו ערך הפונקציה בנקודת הקיצון?', answer: n(1 / 12, R`\frac{1}{12}`, 0.0005), hints: [R`$e^{\ln6}=6$ ו־$e^{2\ln6}=36$.`], solution: [R`$f(\ln6)=\frac{6-3}{36}=\frac1{12}$. לפני הנקודה $e^x\lt6$ ולכן $f'>0$, ואחריה $f'\lt0$: מקסימום.`] },
    { prompt: R`מהו שיעור ה־$x$ של נקודת הפיתול?`, answer: n(log(12), R`\ln12`), hints: [R`גזרו שוב את $-e^{-x}+6e^{-2x}$.`], solution: [R`$f''(x)=e^{-x}-12e^{-2x}=e^{-2x}(e^x-12)$.`, R`מתאפסת ומחליפה סימן ב־$x=\ln12$.`] },
    { prompt: R`נגדיר $g(x)=\ln f(x)$. מהו תחום ההגדרה של $g$?`, answer: pick(2, R`כל $x$`, R`$x>0$`, R`$x>\ln3$`, R`$\ln3\lt x\lt\ln12$`), hints: [R`לוגריתם מוגדר רק כשהביטוי שבתוכו חיובי.`], solution: [R`דרוש $f(x)>0$, כלומר $e^x>3$ ו־$x>\ln3$.`] },
    { prompt: R`מהו הערך הגדול ביותר של $g$?`, answer: n(-log(12), R`-\ln12`), hints: [R`$\ln$ היא פונקציה עולה. מה זה אומר על מקום המקסימום?`], solution: [R`$\ln$ פונקציה עולה, ולכן ל־$g$ מקסימום באותו מקום, $x=\ln6$.`, R`$g(\ln6)=\ln\frac1{12}=-\ln12\approx-2.485$.`] },
  ] },
  { id: 'exp-log-28', topic, lesson: L3, unit: L3 + '/08-combined', level: 4, title: 'לוגריתם חלקי איקס עם פרמטר', stem: R`נתונה הפונקציה $f(x)=\dfrac{1+a\ln x}{x}$, כאשר $a$ פרמטר. לפונקציה נקודת קיצון שבה $x=1$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(1, '1'), hints: [R`כלל המנה. בנקודת קיצון המונה של $f'$ מתאפס.`], solution: [R`$f'(x)=\dfrac{\frac ax\cdot x-(1+a\ln x)}{x^2}=\dfrac{a-1-a\ln x}{x^2}$.`, R`$f'(1)=a-1=0$, ולכן $a=1$.`] },
    { prompt: R`מצאו את שיעור ה־$x$ של החיתוך עם ציר $x$.`, answer: n(1 / E, R`\frac1e`, 0.004), hints: [R`מתי המונה $1+\ln x$ מתאפס?`], solution: [R`$1+\ln x=0$, ולכן $x=e^{-1}$.`] },
    { prompt: R`מהו שיעור ה־$x$ של נקודת הפיתול?`, answer: n(sqrt(E), R`\sqrt e`), hints: [R`אחרי הצבת $a=1$ מקבלים $f'(x)=-\dfrac{\ln x}{x^2}$. גזרו שוב.`], solution: [R`$f'(x)=-\dfrac{\ln x}{x^2}$ ולכן $f''(x)=-\dfrac{x-2x\ln x}{x^4}=\dfrac{2\ln x-1}{x^3}$.`, R`$\ln x=\frac12$, ולכן $x=\sqrt e\approx1.649$.`] },
    { prompt: R`לאילו ערכי $k$ יש למשוואה $f(x)=k$ בדיוק שני פתרונות?`, answer: pick(1, R`$k\lt1$`, R`$0\lt k\lt1$`, R`$k>1$`, R`$k\le0$`), hints: [R`מה האסימפטוטה האופקית, ומהו ערך המקסימום?`],
      solution: [R`$f$ עולה מ־$-\infty$ עד המקסימום $(1,1)$ ויורדת לעבר האסימפטוטה $y=0$, תמיד מעליה.`, R`ישר $y=k$ עם $0\lt k\lt1$ חותך פעמיים. עבור $k\le0$ הוא חותך רק את הענף העולה.`] },
    { prompt: R`חשבו את השטח המוגבל על ידי הגרף, ציר $x$ והישר $x=1$.`, answer: n(0.5, R`\frac12`), hints: [R`הנגזרת של $1+\ln x$ היא $\frac1x$.`], solution: [R`$\displaystyle\int_{1/e}^1(1+\ln x)\cdot\frac1x\,dx=\left[\frac{(1+\ln x)^2}{2}\right]_{1/e}^1=\frac12-0=\frac12$.`] },
    { prompt: R`נגדיר $g(x)=f(x+2)-3$. מהו שיעור ה־$y$ של נקודת המקסימום של $g$?`, answer: n(-2, '-2'), hints: [R`מצאו קודם את המקסימום של $f$, ואז הזיזו אותו.`], solution: [R`הגרף זז $2$ שמאלה ו־$3$ למטה. $(1,1)$ עוברת ל־$(-1,-2)$.`] },
  ] },

  // ---------- 04 integrals ----------
  { id: 'exp-log-29', topic, lesson: L4, unit: L4 + '/01-basic', level: 1, title: 'אינטגרל מעריכי', parts: [
    { prompt: R`חשבו: $\displaystyle\int_0^1e^{2x}dx$.`, answer: n((E ** 2 - 1) / 2, R`\frac{e^2-1}{2}`), hints: ['הפנימית ליניארית: מחלקים במקדם.'], solution: [R`$\left[\dfrac{e^{2x}}{2}\right]_0^1=\dfrac{e^2-1}{2}\approx3.19$.`] },
  ] },
  { id: 'exp-log-30', topic, lesson: L4, unit: L4 + '/01-basic', level: 1, title: 'שני אינטגרלים מהטבלה', parts: [
    { prompt: R`חשבו: $\displaystyle\int_1^4\frac3x\,dx$.`, answer: n(3 * log(4), R`3\ln4`), hints: [R`$\int\frac1x\,dx=\ln|x|+C$.`], solution: [R`$\Big[3\ln|x|\Big]_1^4=3\ln4\approx4.16$.`] },
    { prompt: R`חשבו: $\displaystyle\int_0^23^x\,dx$.`, answer: n(8 / log(3), R`\frac{8}{\ln3}`), hints: [R`$\int a^x\,dx=\dfrac{a^x}{\ln a}+C$.`], solution: [R`$\left[\dfrac{3^x}{\ln3}\right]_0^2=\dfrac{9-1}{\ln3}\approx7.28$.`] },
  ] },
  { id: 'exp-log-31', topic, lesson: L4, unit: L4 + '/02-inner-derivative', level: 2, title: 'לזהות נגזרת פנימית', parts: [
    { prompt: R`חשבו: $\displaystyle\int_0^2\frac{2x}{x^2+1}\,dx$.`, answer: n(log(5), R`\ln5`), hints: ['מהי נגזרת המכנה?'], solution: [R`המונה הוא נגזרת המכנה, ולכן הקדומה היא $\ln(x^2+1)$.`, R`$\ln5-\ln1=\ln5\approx1.61$.`] },
    { prompt: R`חשבו: $\displaystyle\int_0^1x\,e^{-x^2}dx$.`, answer: n((1 - 1 / E) / 2, R`\frac12\left(1-\frac1e\right)`, 0.004), hints: [R`נגזרת המעריך היא $-2x$. מה חסר?`], solution: [R`$x\,e^{-x^2}=-\frac12\cdot(-2x)e^{-x^2}$, ולכן הקדומה היא $-\frac12e^{-x^2}$.`, R`$-\frac12e^{-1}+\frac12=\frac12\left(1-\frac1e\right)\approx0.316$.`] },
  ] },
  { id: 'exp-log-32', topic, lesson: L4, unit: L4 + '/02-inner-derivative', level: 2, title: 'חזקה של לוגריתם', parts: [
    { prompt: R`חשבו: $\displaystyle\int_1^e\frac{\ln^2x}{x}\,dx$.`, answer: n(1 / 3, R`\frac13`, 0.004), hints: [R`כתבו כמכפלה: $\ln^2x\cdot\frac1x$.`], solution: [R`זו תבנית $f'\cdot f^2$ עם $f=\ln x$, ולכן הקדומה היא $\dfrac{\ln^3x}{3}$.`, R`$\frac13-0=\frac13$.`] },
  ] },
  { id: 'exp-log-33', topic, lesson: L4, unit: L4 + '/03-area', level: 2, title: 'שטח מעל גרף מעריכי', parts: [
    { prompt: R`חשבו את השטח המוגבל על ידי הגרף $y=e^x$, הישר $y=4$ וציר $y$.`, answer: n(4 * log(4) - 3, R`4\ln4-3`), hints: ['מצאו את נקודת החיתוך. מי העליון?'], solution: [R`$e^x=4$ כאשר $x=\ln4$. בקטע $[0,\ln4]$ הישר למעלה.`, R`$\displaystyle\int_0^{\ln4}(4-e^x)\,dx=\Big[4x-e^x\Big]_0^{\ln4}=(4\ln4-4)-(0-1)=4\ln4-3\approx2.55$.`] },
  ] },
  { id: 'exp-log-34', topic, lesson: L4, unit: L4 + '/03-area', level: 3, title: 'פירוק לפני אינטגרציה', parts: [
    { prompt: R`חשבו את השטח המוגבל על ידי הגרף $y=\dfrac{x+5}{x+2}$, הצירים והישר $x=4$.`, answer: n(4 + 3 * log(3), R`4+3\ln3`), hints: [R`כתבו $x+5=(x+2)+3$.`], solution: [R`$\dfrac{x+5}{x+2}=1+\dfrac{3}{x+2}$.`, R`$\displaystyle\int_0^4\left(1+\frac{3}{x+2}\right)dx=\Big[x+3\ln|x+2|\Big]_0^4=4+3\ln6-3\ln2$.`, R`$=4+3\ln3\approx7.30$.`] },
  ] },
  { id: 'exp-log-35', topic, lesson: L4, unit: L4 + '/03-area', level: 3, title: 'שטח נתון ומציאת גבול', stem: R`השטח המוגבל על ידי הגרף $y=e^{-x}$, הצירים והישר $x=a$ ($a>0$) הוא $\frac34$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(log(4), R`\ln4`), hints: [R`כתבו את השטח כאינטגרל מסוים מ־$0$ עד $a$. הקדומה של $e^{-x}$ היא $-e^{-x}$.`], solution: [R`$\displaystyle\int_0^ae^{-x}dx=1-e^{-a}=\frac34$.`, R`$e^{-a}=\frac14$, ולכן $a=\ln4$.`] },
    { prompt: R`הישר $x=b$ מחלק את השטח לשני שטחים שווים. מצאו את $b$.`, answer: n(log(8 / 5), R`\ln\frac85`), hints: [R`חצי מהשטח הוא $\frac38$.`], solution: [R`$1-e^{-b}=\frac38$, ולכן $e^{-b}=\frac58$.`, R`$b=\ln\frac85\approx0.47$. שימו לב ש־$b$ קטן מ־$\frac a2\approx0.69$, כי הפונקציה גבוהה יותר משמאל.`] },
  ] },
  { id: 'exp-log-36', topic, lesson: L4, unit: L4 + '/06-combined', level: 4, title: 'שטח מול אסימפטוטה', stem: R`נתונה הפונקציה $f(x)=\dfrac{a\,e^x}{e^x+2}$, כאשר $a$ פרמטר. הגרף חותך את ציר $y$ בנקודה $(0,2)$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(6, '6'), hints: [R`הציבו $(0,2)$ בפונקציה. $e^0=1$.`], solution: [R`$f(0)=\frac a3=2$, ולכן $a=6$.`] },
    { prompt: R`הוכיחו שהפונקציה עולה בכל תחום הגדרתה, ומצאו את האסימפטוטות האופקיות.`, answer: open(R`$f'(x)=\dfrac{12e^x}{(e^x+2)^2}>0$; $\;y=0$ משמאל ו־$y=6$ מימין`),
      hints: [R`בנגזרת לפי כלל המנה חלק מהמונה מצטמצם. לאסימפטוטות בדקו כל צד בנפרד.`], solution: [R`המכנה $e^x+2$ חיובי תמיד, ולכן התחום הוא כל $x$.`, R`$f'(x)=\dfrac{6e^x(e^x+2)-6e^x\cdot e^x}{(e^x+2)^2}=\dfrac{12e^x}{(e^x+2)^2}>0$.`, R`כש־$x\to-\infty$: $f\to0$. כש־$x\to\infty$: $f(x)=\dfrac{6}{1+2e^{-x}}\to6$.`] },
    { prompt: R`חשבו את השטח המוגבל על ידי הגרף, הצירים והישר $x=\ln4$.`, answer: n(6 * LN2, R`6\ln2`), hints: ['נגזרת המכנה נמצאת במונה.'], solution: [R`$\displaystyle\int_0^{\ln4}\frac{6e^x}{e^x+2}\,dx=\Big[6\ln(e^x+2)\Big]_0^{\ln4}=6\ln6-6\ln3=6\ln2\approx4.16$.`] },
    { prompt: R`השטח הכלוא בין הגרף, הישר $y=6$, ציר $y$ והישר $x=t$ ($t>0$) הוא $6\ln2$. מצאו את $t$.`, answer: n(log(4), R`\ln4`),
      hints: [R`השטח הוא $\displaystyle\int_0^t(6-f(x))\,dx$.`, R`$t=\ln e^t$.`],
      solution: [R`$\displaystyle\int_0^t\left(6-f(x)\right)dx=6t-6\ln\frac{e^t+2}{3}$.`, R`נכתוב $6t=6\ln e^t$ ונקבל $6\ln\dfrac{3e^t}{e^t+2}=6\ln2$.`, R`$3e^t=2e^t+4$, ולכן $e^t=4$ ו־$t=\ln4\approx1.386$.`] },
  ] },
  { id: 'exp-log-37', topic, lesson: L4, unit: L4 + '/06-combined', level: 4, title: 'פונקציה אי־זוגית ושטחים', stem: R`נתונה הפונקציה $f(x)=a\,x\,e^{-x^2}$, כאשר $a$ פרמטר. שיפוע המשיק לגרף בראשית הצירים הוא $4$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(4, '4'), hints: [R`גזרו כמכפלה והציבו $x=0$.`], solution: [R`$f'(x)=a\,e^{-x^2}-2ax^2e^{-x^2}=a\,e^{-x^2}(1-2x^2)$.`, R`$f'(0)=a=4$.`] },
    { prompt: 'הוכיחו שהפונקציה אי־זוגית.', answer: open(R`$f(-x)=-4x\,e^{-x^2}=-f(x)$`), hints: [R`החליפו $x$ ב־$-x$. מה קורה ל־$x^2$?`], solution: [R`$f(-x)=4(-x)e^{-(-x)^2}=-4x\,e^{-x^2}=-f(x)$, והתחום הוא כל $x$.`] },
    { prompt: R`מהו שיעור ה־$x$ של נקודת המקסימום?`, answer: n(sqrt(0.5), R`\frac{1}{\sqrt2}`), hints: [R`השתמשו בנגזרת מהסעיף הראשון. הגורם המעריכי חיובי תמיד.`], solution: [R`$1-2x^2=0$, ולכן $x=\pm\frac{1}{\sqrt2}$. המקסימום בחיובי, המינימום בשלילי.`] },
    { prompt: R`השטח המוגבל על ידי הגרף, ציר $x$ והישר $x=t$ ($t>0$) הוא $\frac32$. מצאו את $t$.`, answer: n(sqrt(log(4)), R`\sqrt{\ln4}`), hints: [R`נגזרת המעריך היא $-2x$, ו־$4x=-2\cdot(-2x)$. לכן הקדומה היא $-2e^{-x^2}$.`], solution: [R`$\displaystyle\int_0^t4x\,e^{-x^2}dx=\Big[-2e^{-x^2}\Big]_0^t=2-2e^{-t^2}$.`, R`$2-2e^{-t^2}=\frac32$, ולכן $e^{-t^2}=\frac14$ ו־$t^2=\ln4$.`, R`$t=\sqrt{\ln4}\approx1.177$.`] },
    { prompt: R`הישר $y=\dfrac{4x}{e}$ חותך את הגרף בראשית ובנקודה נוספת ברביע הראשון. חשבו את השטח הכלוא ביניהם ברביע הראשון.`, answer: n(2 - 4 / E, R`2-\frac4e`), hints: [R`$4x\,e^{-x^2}=4x\,e^{-1}$`], solution: [R`החיתוך הנוסף: $x^2=1$, ולכן $x=1$.`, R`בקטע $(0,1)$ מתקיים $e^{-x^2}>e^{-1}$, ולכן $f$ למעלה.`, R`$\left(2-\frac2e\right)-\left[\frac{2x^2}{e}\right]_0^1=2-\frac4e\approx0.53$.`] },
    { prompt: R`חשבו: $\displaystyle\int_{-2}^2f(x)\,dx$.`, answer: n(0, '0'), hints: [R`היעזרו בכך שהפונקציה אי־זוגית.`], solution: ['הפונקציה אי־זוגית והקטע סימטרי. התרומה השלילית משמאל מבטלת בדיוק את החיובית מימין.'] },
  ] },

  // ---------- 05 derivative graphs ----------
  { id: 'exp-log-38', topic, lesson: L5, unit: L5 + '/01-read-derivative', level: 1, title: 'לקרוא נגזרת', parts: [
    { prompt: R`בקטע מסוים הגרף של $f'$ נמצא מעל ציר $x$ ויורד. מה נכון לגבי $f$ בקטע?`, answer: pick(2, 'יורדת וקעורה כלפי מטה', 'יורדת וקעורה כלפי מעלה', 'עולה וקעורה כלפי מטה', 'עולה וקעורה כלפי מעלה'), hints: [R`הפרידו בין הסימן של $f'$ לבין הכיוון שלה.`], solution: [R`$f'>0$, ולכן $f$ עולה.`, R`$f'$ יורדת, ולכן $f''\lt0$ ו־$f$ קעורה כלפי מטה. העלייה נעשית מתונה יותר.`] },
  ] },
  { id: 'exp-log-39', topic, lesson: L5, unit: L5 + '/01-read-derivative', level: 2, title: 'קיצון ופיתול מהנגזרת', stem: R`נתונה הנגזרת $f'(x)=(x-3)e^x$.`, parts: [
    { prompt: R`באיזה $x$ יש ל־$f$ נקודת קיצון?`, answer: n(3, '3'), hints: [R`איפה $f'$ מתאפסת ומחליפה סימן?`], solution: [R`$f'(x)=0$ רק ב־$x=3$. הנגזרת עוברת משלילית לחיובית: מינימום.`] },
    { prompt: R`באיזה $x$ יש ל־$f$ נקודת פיתול?`, answer: n(2, '2'), hints: [R`פיתול של $f$ הוא קיצון של $f'$.`], solution: [R`$f''(x)=e^x+(x-3)e^x=(x-2)e^x$. מתאפסת ומחליפה סימן ב־$x=2$.`] },
  ] },
  { id: 'exp-log-40', topic, lesson: L5, unit: L5 + '/02-area-under-derivative', level: 2, title: 'שטח מתחת לגרף הנגזרת', parts: [
    { prompt: R`ידוע ש־$f(1)=5$, $f(4)=-2$, ו־$f'(x)\lt0$ לכל $1\lt x\lt4$. חשבו את השטח המוגבל על ידי גרף $f'$, ציר $x$ והישרים $x=1$, $x=4$.`, answer: n(7, '7'), hints: [R`הנגזרת שלילית. מה זה אומר על סימן האינטגרל?`], solution: [R`$\displaystyle\int_1^4f'(x)\,dx=f(4)-f(1)=-7$.`, R`הגרף מתחת לציר, ולכן השטח הוא $7$.`] },
  ] },
  { id: 'exp-log-41', topic, lesson: L5, unit: L5 + '/02-area-under-derivative', level: 2, title: 'שחזור פונקציה', parts: [
    { prompt: R`נתון $f'(x)=\dfrac{4}{2x+1}$ עבור $x>-\frac12$, ו־$f(0)=3$. חשבו את $f(4)$.`, answer: n(3 + 4 * log(3), R`3+4\ln3`), hints: [R`מצאו פונקציה קדומה עם קבוע $C$, וקבעו אותו לפי $f(0)=3$.`], solution: [R`$f(x)=2\ln(2x+1)+C$.`, R`$f(0)=C=3$.`, R`$f(4)=2\ln9+3=4\ln3+3\approx7.39$.`] },
  ] },
  { id: 'exp-log-42', topic, lesson: L5, unit: L5 + '/03-combined', level: 3, title: 'הרכבות של פונקציה לא מפורשת', stem: R`$f$ גזירה וחיובית לכל $x$. נקודת הקיצון היחידה שלה היא מינימום ב־$(3,1)$, ו־$f(5)=e$.`, parts: [
    { prompt: R`מהו הערך הקטן ביותר של $\ln f(x)$?`, answer: n(0, '0'), hints: [R`$\ln$ פונקציה עולה, ולכן מקום המינימום נשמר.`], solution: [R`$\ln$ עולה, ולכן המינימום נשאר ב־$x=3$. ערכו $\ln1=0$.`] },
    { prompt: R`ל־$\dfrac{1}{f(x)}$ יש ב־$x=3$:`, answer: pick(0, 'מקסימום', 'מינימום', 'פיתול', 'אסימפטוטה אנכית'), hints: [R`גזרו את $\frac1f$ והשוו את הסימן שלה לסימן של $f'$.`], solution: [R`$\left(\frac1f\right)'=-\frac{f'}{f^2}$. הסימן הפוך לסימן $f'$, ולכן המינימום הופך למקסימום.`] },
    { prompt: R`חשבו: $\displaystyle\int_3^5\frac{f'(x)}{f(x)}\,dx$.`, answer: n(1, '1'), hints: [R`נגזרת חלקי פונקציה: מהי הקדומה?`], solution: [R`הקדומה היא $\ln f(x)$, ולכן $\ln f(5)-\ln f(3)=\ln e-\ln1=1$.`] },
  ] },
  { id: 'exp-log-43', topic, lesson: L5, unit: L5 + '/03-combined', level: 4, title: 'מהנגזרת אל הפונקציה', stem: R`נתונה פונקציית הנגזרת $f'(x)=e^{2x}-5e^x+4$, ונתון ש־$f(0)=0$.`, parts: [
    { prompt: R`ל־$f$ נקודת מינימום אחת. מהו שיעור ה־$x$ שלה?`, answer: n(log(4), R`\ln4`), hints: [R`הציבו $t=e^x$ ופרקו לגורמים.`], solution: [R`$(e^x-1)(e^x-4)=0$, ולכן $x=0$ או $x=\ln4$.`, R`$f'>0$ עבור $x\lt0$, שלילית בין $0$ ל־$\ln4$, וחיובית אחרי. ב־$x=0$ מקסימום, ב־$x=\ln4$ מינימום.`] },
    { prompt: R`מהו שיעור ה־$x$ של נקודת הפיתול של $f$?`, answer: n(log(2.5), R`\ln\frac52`), hints: [R`גזרו את $f'$ והוציאו $e^x$ גורם משותף.`], solution: [R`$f''(x)=2e^{2x}-5e^x=e^x(2e^x-5)$.`, R`$e^x=\frac52$, ולכן $x=\ln\frac52\approx0.916$.`] },
    { prompt: R`מהו שיעור ה־$y$ של נקודת המינימום?`, answer: n(4 * log(4) - 7.5, R`4\ln4-\frac{15}{2}`), hints: [R`מצאו את $f$ בעזרת אינטגרל, וקבעו את $C$ לפי $f(0)=0$.`], solution: [R`$f(x)=\frac12e^{2x}-5e^x+4x+C$. מ־$f(0)=0$: $C=\frac92$.`, R`$f(\ln4)=8-20+4\ln4+\frac92=4\ln4-\frac{15}2\approx-1.95$.`] },
    { prompt: R`חשבו את השטח הכלוא בין הגרף של $f'$ לציר $x$.`, answer: n(7.5 - 4 * log(4), R`\frac{15}{2}-4\ln4`), hints: ['אין צורך בחישוב חדש.'], solution: [R`השטח הוא $f(0)-f(\ln4)=\frac{15}2-4\ln4\approx1.95$.`] },
    { prompt: R`כמה פתרונות יש למשוואה $f(x)=0$?`, answer: n(2, '2'), hints: [R`מה קורה ל־$f$ בשני הקצוות?`], solution: [R`כש־$x\to-\infty$ המחובר $4x$ קובע ו־$f\to-\infty$. $f$ עולה עד המקסימום $(0,0)$, כלומר נוגעת בציר ב־$x=0$.`, R`אחר כך היא יורדת למינימום שלילי ועולה לאינסוף, ולכן חותכת פעם נוספת. בסך הכול $2$ פתרונות.`] },
  ] },
  { id: 'exp-log-44', topic, lesson: L5, unit: L5 + '/03-combined', level: 4, title: 'פונקציה זוגית בלי נוסחה', stem: R`$f$ פונקציה זוגית, חיובית וגזירה לכל $x$, היורדת עבור $x>0$. הישר $y=0$ הוא אסימפטוטה אופקית שלה. נתון ש־$f(0)=\ln8$ ו־$f(2)=\ln3$. נגדיר $h(x)=e^{f(x)}$ ו־$g(x)=f'(x)\,e^{f(x)}$.`, parts: [
    { prompt: R`מהו הערך הגדול ביותר של $h$?`, answer: n(8, '8'), hints: [R`היכן נמצא המקסימום של $f$ עצמה?`], solution: [R`$f$ זוגית ויורדת מימין, ולכן המקסימום שלה ב־$x=0$. $e^x$ עולה, ולכן גם ל־$h$ שם מקסימום: $e^{\ln8}=8$.`] },
    { prompt: R`לגרף $h$ אסימפטוטה אופקית $y=k$. מהו $k$?`, answer: n(1, '1'), hints: [R`$f(x)\to0$. לאן שואף $e^{f(x)}$?`], solution: [R`$h(x)\to e^0=1$.`] },
    { prompt: R`הפונקציה $g$ היא:`, answer: pick(1, 'זוגית', 'אי־זוגית', 'לא זוגית ולא אי־זוגית'), hints: ['הנגזרת של פונקציה זוגית היא אי־זוגית.'], solution: [R`$f(-x)=f(x)$. גוזרים: $-f'(-x)=f'(x)$, כלומר $f'$ אי־זוגית.`, R`$g(-x)=f'(-x)e^{f(-x)}=-f'(x)e^{f(x)}=-g(x)$.`] },
    { prompt: R`חשבו את השטח המוגבל על ידי גרף $g$, ציר $x$ והישר $x=2$ עבור $0\le x\le2$.`, answer: n(5, '5'), hints: [R`$g$ היא הנגזרת של $h$. מה הסימן של $g$ עבור $x>0$?`], solution: [R`$g=h'$. עבור $x>0$ מתקיים $f'\lt0$ ולכן $g\le0$.`, R`השטח: $h(0)-h(2)=8-3=5$.`] },
    { prompt: R`מהו השטח הכולל המוגבל על ידי גרף $g$, ציר $x$ והישרים $x=-2$, $x=2$?`, answer: n(10, '10'), hints: [R`היעזרו בסימטריה של $g$. שטח הוא תמיד חיובי.`], solution: [R`$g$ אי־זוגית, ולכן השטח משמאל שווה לשטח מימין: $5+5=10$. (האינטגרל, לעומת זאת, הוא $0$.)`] },
  ] },

  // ---------- 06 optimization ----------
  { id: 'exp-log-45', topic, lesson: L6, unit: L6 + '/01-objective', level: 2, title: 'מלבן מתחת לגרף', stem: R`מלבן חסום ברביע הראשון: שתיים מצלעותיו על הצירים וקודקוד אחד על הגרף $y=6e^{-x/2}$. נסמן ב־$t$ את שיעור ה־$x$ של הקודקוד.`, parts: [
    { prompt: R`עבור איזה $t$ שטח המלבן מקסימלי?`, answer: n(2, '2'), hints: [R`שטח המלבן הוא $t$ כפול גובה הנקודה שעל הגרף.`], solution: [R`$S(t)=6t\,e^{-t/2}$, $t>0$.`, R`$S'(t)=6e^{-t/2}\left(1-\frac t2\right)$. מתאפסת ב־$t=2$; חיובית לפניה ושלילית אחריה, ולכן מקסימום יחיד.`] },
    { prompt: 'מהו השטח המקסימלי?', answer: n(12 / E, R`\frac{12}{e}`), hints: [R`הציבו את $t$ שמצאתם בפונקציית השטח.`], solution: [R`$S(2)=12e^{-1}\approx4.41$.`] },
  ] },
  { id: 'exp-log-46', topic, lesson: L6, unit: L6 + '/02-distance', level: 2, title: 'קטע אנכי קצר ביותר', parts: [
    { prompt: R`ישר המקביל לציר $y$ חותך את הישר $y=x$ ואת הגרף $y=\ln x$ בנקודות $A$ ו־$B$. מהו האורך הקטן ביותר של $AB$?`, answer: n(1, '1'), hints: [R`מי נמצא למעלה, $x$ או $\ln x$?`], solution: [R`$d(x)=x-\ln x$, $x>0$.`, R`$d'(x)=1-\frac1x$, מתאפסת ב־$x=1$, שלילית לפניה וחיובית אחריה: מינימום.`, R`$d(1)=1$. המינימום חיובי, ולכן הישר תמיד מעל הגרף והנוסחה תקפה.`] },
  ] },
  { id: 'exp-log-47', topic, lesson: L6, unit: L6 + '/03-combined', level: 3, title: 'מלבן סימטרי', stem: R`בין הגרף $f(x)=e^{-x^2/8}$ לציר $x$ חסום מלבן: שני קודקודים על ציר $x$ ושניים על הגרף.`, parts: [
    { prompt: R`הראו שהמלבן סימטרי ביחס לציר $y$.`, answer: open(R`$f$ זוגית ומונוטונית בכל צד, ולכן נקודות באותו גובה הן $(t,f(t))$ ו־$(-t,f(t))$`), hints: [R`הצלע העליונה אופקית. מה זה אומר על שני הקודקודים שעל הגרף?`], solution: [R`הצלע העליונה מקבילה לציר $x$, ולכן שני הקודקודים שעל הגרף באותו גובה.`, R`$f(-x)=f(x)$, ו־$f$ יורדת עבור $x>0$. לכן כל גובה מתקבל בדיוק פעמיים, ב־$t$ וב־$-t$.`] },
    { prompt: 'מהו אורך הבסיס של המלבן ששטחו מקסימלי?', answer: n(4, '4'), hints: [R`סמנו קודקוד ב־$(t,f(t))$. מהו אורך הבסיס?`], solution: [R`$S(t)=2t\,e^{-t^2/8}$, $t>0$.`, R`$S'(t)=2e^{-t^2/8}\left(1-\frac{t^2}{4}\right)$, ולכן $t=2$. חיובית לפניה ושלילית אחריה: מקסימום.`, R`אורך הבסיס הוא $2t=4$.`] },
    { prompt: 'מהו השטח המקסימלי?', answer: n(4 * exp(-0.5), R`\frac{4}{\sqrt e}`), hints: [R`הציבו $t=2$ בפונקציית השטח.`], solution: [R`$S(2)=4e^{-1/2}\approx2.43$.`] },
  ] },
  { id: 'exp-log-48', topic, lesson: L6, unit: L6 + '/02-distance', level: 3, title: 'מרחק בין גרף לישר', parts: [
    { prompt: R`מהו המרחק האנכי הקטן ביותר בין הגרף $y=e^x$ לישר $y=2x$?`, answer: n(2 - 2 * LN2, R`2-2\ln2`), hints: [R`כתבו את המרחק כהפרש: $e^x-2x$.`], solution: [R`$d(x)=e^x-2x$, $d'(x)=e^x-2$.`, R`מתאפסת ב־$x=\ln2$, שלילית לפניה וחיובית אחריה: מינימום.`, R`$d(\ln2)=2-2\ln2\approx0.61>0$, ולכן הגרף תמיד מעל הישר.`] },
  ] },
  { id: 'exp-log-49', topic, lesson: L6, unit: L6 + '/03-combined', level: 3, title: 'המינימום הגבוה ביותר', stem: R`נתונה משפחת הפונקציות $f(x)=e^x-ax$, כאשר $a>0$ פרמטר.`, parts: [
    { prompt: R`הביעו באמצעות $a$ את שיעור ה־$y$ של נקודת המינימום של $f$.`, answer: open(R`$m(a)=a-a\ln a$`), hints: [R`מצאו איפה $f'=0$, והציבו בפונקציה.`], solution: [R`$f'(x)=e^x-a=0$, ולכן $x=\ln a$. $f''(x)=e^x>0$, מינימום.`, R`$f(\ln a)=a-a\ln a$.`] },
    { prompt: R`עבור איזה $a$ ערך המינימום הוא הגדול ביותר?`, answer: n(1, '1'), hints: [R`עכשיו $a$ הוא המשתנה. גזרו את $m(a)$.`], solution: [R`$m'(a)=1-(\ln a+1)=-\ln a$.`, R`מתאפסת ב־$a=1$, חיובית לפניה ושלילית אחריה: מקסימום. $m(1)=1$.`] },
  ] },
  { id: 'exp-log-50', topic, lesson: L6, unit: L6 + '/03-combined', level: 4, title: 'משולש שיוצר משיק ללוגריתם', stem: R`בנקודה $P(t,\ln t)$ שעל הגרף $f(x)=\ln x$, כאשר $0\lt t\lt e$, העבירו משיק. המשיק יוצר משולש עם הצירים.`, parts: [
    { prompt: R`הביעו באמצעות $t$ את נקודות החיתוך של המשיק עם הצירים.`, answer: open(R`$\left(t(1-\ln t),0\right)$ ו־$(0,\ln t-1)$`), hints: [R`השיפוע ב־$P$ הוא $\frac1t$. כתבו את משוואת המשיק.`], solution: [R`המשיק: $y=\frac1t(x-t)+\ln t=\frac xt+\ln t-1$.`, R`$x=0$ נותן $y=\ln t-1$. $y=0$ נותן $x=t(1-\ln t)$.`] },
    { prompt: R`מצאו את שטח המשולש כאשר $t=1$.`, answer: n(0.5, R`\frac12`), hints: [R`שטח משולש ישר זווית: חצי ממכפלת הניצבים. הניצבים הם מרחקי נקודות החיתוך מהראשית.`], solution: [R`$S(t)=\dfrac{t(1-\ln t)\cdot(1-\ln t)}{2}=\dfrac{t(1-\ln t)^2}{2}$.`, R`$S(1)=\frac12$.`] },
    { prompt: R`עבור איזה $t$ השטח מקסימלי?`, answer: n(1 / E, R`\frac1e`, 0.004), hints: [R`אל תפתחו סוגריים. הוציאו $(1-\ln t)$ גורם משותף.`], solution: [R`$S'(t)=\frac12\left[(1-\ln t)^2+t\cdot2(1-\ln t)\cdot\left(-\frac1t\right)\right]=\frac12(1-\ln t)(-1-\ln t)$.`, R`בתחום $0\lt t\lt e$ מתקיים $1-\ln t>0$, ולכן הסימן נקבע לפי $-1-\ln t$: חיובי עד $t=\frac1e$ ושלילי אחריו. זה מקסימום.`] },
    { prompt: 'מהו השטח המקסימלי?', answer: n(2 / E, R`\frac2e`), hints: [R`הציבו $t=\frac1e$. $\ln\frac1e=-1$.`], solution: [R`$S\left(\frac1e\right)=\dfrac{\frac1e\cdot(1+1)^2}{2}=\frac2e\approx0.736$.`] },
  ] },

  // ---------- short items: practice (p) and quiz (q) per unit ----------
  // L1 / 01-equations
  p(51, L1, '01-equations', 2, 'גורם משותף', R`פתרו: $e^{2x}-4e^x=0$.`, n(log(4), R`\ln4`), R`הוציאו $e^x$ גורם משותף.`, R`$e^x(e^x-4)=0$.`, R`$e^x\neq0$, ולכן $e^x=4$ ו־$x=\ln4$.`),
  p(52, L1, '01-equations', 3, 'הצבה בבסיס 2', R`למשוואה $4^x-10\cdot2^x+16=0$ שני פתרונות. מהו הגדול?`, n(3, '3'), R`$4^x=(2^x)^2$`, R`עבור $t=2^x$: $t^2-10t+16=0$, ולכן $t=2$ או $t=8$.`, R`$x=1$ או $x=3$.`),
  q(1, L1, '01-equations', 1, 'השוואת מעריכים', R`פתרו: $3^{x+1}=27$.`, n(2, '2'), R`$27=3^3$`, R`$x+1=3$, ולכן $x=2$.`),
  q(2, L1, '01-equations', 2, 'מספר פתרונות', R`כמה פתרונות יש למשוואה $e^{2x}+3e^x-10=0$?`, n(1, '1'), R`פתרו עבור $t=e^x$ ובדקו סימן.`, R`$t=2$ או $t=-5$. $e^x=-5$ לא אפשרי, ולכן יש פתרון אחד, $x=\ln2$.`),
  q(3, L1, '01-equations', 2, 'מעבר ללוגריתם', R`פתרו: $e^{3x}=8$.`, n(LN2, R`\ln2`), R`$8=2^3$`, R`$(e^x)^3=2^3$, ולכן $e^x=2$ ו־$x=\ln2$.`),
  // L1 / 02-derivative
  p(53, L1, '02-derivative', 1, 'מעריך ריבועי', R`נתונה $f(x)=e^{x^2}$. חשבו את $f'(1)$.`, n(2 * E, R`2e`), R`הנגזרת של $x^2$ היא $2x$.`, R`$f'(x)=2x\,e^{x^2}$, ולכן $f'(1)=2e\approx5.44$.`),
  q(4, L1, '02-derivative', 1, 'מכפלה', R`נתונה $f(x)=x\,e^x$. חשבו את $f'(0)$.`, n(1, '1'), 'כלל המכפלה.', R`$f'(x)=e^x+x\,e^x$, ולכן $f'(0)=1$.`),
  q(5, L1, '02-derivative', 2, 'בסיס 2', R`מהי הנגזרת של $2^{3x}$?`, pick(1, R`$3\cdot2^{3x}$`, R`$3\cdot2^{3x}\ln2$`, R`$3x\cdot2^{3x-1}$`, R`$2^{3x}\ln2$`), R`יש שני גורמים נוספים: הנגזרת הפנימית ו־$\ln$ של הבסיס.`, R`$u=3x$, $u'=3$, ולכן $3\cdot2^{3x}\ln2$.`),
  q(6, L1, '02-derivative', 1, 'מעריך שלילי', R`נתונה $f(x)=e^{-x}$. חשבו את $f'(0)$.`, n(-1, '-1'), 'מהי הנגזרת של המעריך?', R`$f'(x)=-e^{-x}$, ולכן $f'(0)=-1$.`),
  // L1 / 03-tangent
  p(54, L1, '03-tangent', 1, 'משיק בנקודה', R`המשיק לגרף $y=e^{3x}$ בנקודה שבה $x=0$ חותך את ציר $x$. מהו שיעור ה־$x$ של החיתוך?`, n(-1 / 3, R`-\frac{1}{3}`, 0.004), 'מצאו את נקודת ההשקה ואת השיפוע.', R`הנקודה $(0,1)$ והשיפוע $3$: $y=3x+1$.`, R`$3x+1=0$, ולכן $x=-\frac13$.`),
  p(55, L1, '03-tangent', 2, 'משיק מקביל לישר', R`באיזה $x$ המשיק לגרף $y=e^x+2x$ מקביל לישר $y=7x$?`, n(log(5), R`\ln5`), 'מקבילים: אותו שיפוע.', R`$y'=e^x+2=7$.`, R`$e^x=5$, ולכן $x=\ln5$.`),
  q(7, L1, '03-tangent', 1, 'שיפוע המשיק', R`מהו שיפוע המשיק לגרף $y=e^x+x$ בנקודה שבה $x=0$?`, n(2, '2'), R`הציבו $x=0$ בנגזרת.`, R`$y'=e^x+1$, ובנקודה $x=0$: $2$.`),
  q(8, L1, '03-tangent', 2, 'חיתוך עם ציר y', R`המשיק לגרף $y=e^{x}$ בנקודה שבה $x=2$ חותך את ציר $y$ ב־$(0,m)$. מהו $m$?`, n(-(E ** 2), R`-e^2`), R`השיפוע ושיעור ה־$y$ שווים שניהם ל־$e^2$.`, R`$y=e^2(x-2)+e^2$, ולכן $m=-2e^2+e^2=-e^2$.`),
  q(9, L1, '03-tangent', 3, 'משיק מהראשית', R`ישר דרך הראשית משיק לגרף $y=e^x$. מהו שיעור ה־$x$ של נקודת ההשקה?`, n(1, '1'), R`השוו $e^t$ ל־$\frac{e^t}{t}$.`, R`$e^t=\dfrac{e^t}t$, ולכן $t=1$.`),
  // L1 / 04-combined
  p(56, L1, '04-combined', 3, 'פרמטר מקיצון', R`לפונקציה $f(x)=(x+a)e^x$ יש נקודת קיצון שבה $x=1$. מצאו את $a$.`, n(-2, '-2'), R`$f'(1)=0$`, R`$f'(x)=e^x+(x+a)e^x=e^x(x+a+1)$.`, R`$1+a+1=0$, ולכן $a=-2$.`),
  p(57, L1, '04-combined', 3, 'מציאת הבסיס', R`שיפוע המשיק לגרף $f(x)=a^x$ בנקודת החיתוך עם ציר $y$ הוא $2$. מצאו את $a$.`, n(E ** 2, R`e^2`), R`$f'(x)=a^x\ln a$`, R`$f'(0)=\ln a=2$.`, R`$a=e^2\approx7.39$.`),
  q(10, L1, '04-combined', 2, 'פרמטר מקיצון', R`לפונקציה $f(x)=a\,e^x-x$ מינימום ב־$x=0$. מצאו את $a$.`, n(1, '1'), R`$f'(0)=0$`, R`$f'(x)=a\,e^x-1$, ולכן $a-1=0$.`),
  q(11, L1, '04-combined', 2, 'פרמטר משיפוע', R`נתונה $f(x)=e^{kx}+3$, ושיפוע המשיק ב־$x=0$ הוא $5$. מצאו את $k$.`, n(5, '5'), R`$f'(x)=k\,e^{kx}$`, R`$f'(0)=k=5$.`),
  q(12, L1, '04-combined', 2, 'קיצון', R`מצאו את שיעור ה־$x$ של נקודת הקיצון של $f(x)=e^{2x}-6e^x$.`, n(log(3), R`\ln3`), R`הוציאו $2e^x$ גורם משותף.`, R`$f'(x)=2e^x(e^x-3)$, ולכן $x=\ln3$.`),

  // L2 / 01-domain
  p(58, L2, '01-domain', 2, 'לוגריתם במכנה', R`הפונקציה $f(x)=\dfrac1{\ln x-2}$ מוגדרת לכל $x>0$ פרט ל־$x=k$. מהו $k$?`, n(E ** 2, R`e^2`), 'מתי המכנה מתאפס?', R`$\ln x=2$, ולכן $k=e^2\approx7.39$.`),
  p(59, L2, '01-domain', 3, 'לוגריתם בתוך לוגריתם', R`תחום ההגדרה של $f(x)=\ln(\ln x-1)$ הוא $x>k$. מהו $k$?`, n(E, 'e'), 'מה צריך להיות חיובי?', R`$\ln x-1>0$, כלומר $\ln x>1$.`, R`$x>e$. תנאי זה כולל גם את $x>0$.`),
  q(13, L2, '01-domain', 1, 'ביטוי ריבועי', R`מהו תחום ההגדרה של $\ln(x^2-9)$?`, pick(2, R`$x>3$`, R`$-3\lt x\lt3$`, R`$x\lt-3\quad\text{או}\quad x>3$`, R`$x\neq\pm3$`), R`$x^2>9$`, R`$x^2-9>0$ כאשר $x$ מחוץ לקטע שבין השורשים.`),
  q(14, L2, '01-domain', 1, 'ביטוי ליניארי', R`תחום ההגדרה של $\ln(5x+10)$ הוא $x>k$. מהו $k$?`, n(-2, '-2'), R`$5x+10>0$`, R`$5x>-10$, ולכן $x>-2$.`),
  q(15, L2, '01-domain', 1, 'מהו לוגריתם', R`חשבו: $\log_381$.`, n(4, '4'), R`באיזו חזקה $3$ נותן $81$?`, R`$3^4=81$.`),
  // L2 / 02-rules
  p(60, L2, '02-rules-and-equations', 1, 'איחוד לוגריתמים', R`פתרו: $\ln x=2\ln3+\ln4$.`, n(36, '36'), R`$2\ln3=\ln9$`, R`$\ln x=\ln9+\ln4=\ln36$, ולכן $x=36$.`),
  p(61, L2, '02-rules-and-equations', 3, 'ריבוע של לוגריתם', R`למשוואה $\ln^2x-5\ln x+6=0$ שני פתרונות. מהו הגדול?`, n(E ** 3, R`e^3`), R`הציבו $t=\ln x$.`, R`$t^2-5t+6=0$, ולכן $t=2$ או $t=3$.`, R`$x=e^2$ או $x=e^3\approx20.09$.`),
  q(16, L2, '02-rules-and-equations', 1, 'חישוב', R`חשבו: $\ln(e^3)+\ln1$.`, n(3, '3'), R`$\ln1=0$`, R`$3+0=3$.`),
  q(17, L2, '02-rules-and-equations', 1, 'משוואה פשוטה', R`פתרו: $\log_2x=-1$.`, n(0.5, R`\frac{1}{2}`), R`$x=2^{-1}$`, R`$x=\frac12$. התוצאה של לוגריתם יכולה להיות שלילית.`),
  q(18, L2, '02-rules-and-equations', 2, 'חוק החזקה', R`לכל $x\neq0$, הביטוי $\ln(x^2)$ שווה ל:`, pick(3, R`$2\ln x$`, R`$(\ln x)^2$`, R`$\ln(2x)$`, R`$2\ln|x|$`), R`מה קורה עבור $x=-1$?`, R`$x^2=|x|^2$, ולכן $\ln(x^2)=2\ln|x|$. הביטוי $2\ln x$ לא מוגדר עבור $x$ שלילי.`),
  // L2 / 03-derivative
  p(62, L2, '03-derivative', 2, 'לפרק ואז לגזור', R`נתונה $f(x)=\ln\dfrac{x+1}{x+3}$. חשבו את $f'(0)$.`, n(2 / 3, R`\frac{2}{3}`, 0.004), 'לוגריתם של מנה הוא הפרש.', R`$f(x)=\ln(x+1)-\ln(x+3)$ בסביבת $x=0$.`, R`$f'(0)=1-\frac13=\frac23$.`),
  q(19, L2, '03-derivative', 1, 'פנימית ליניארית', R`נתונה $f(x)=\ln(4x)$. חשבו את $f'(2)$.`, n(0.5, R`\frac{1}{2}`), R`$\dfrac{u'}u$`, R`$f'(x)=\dfrac4{4x}=\dfrac1x$, ולכן $f'(2)=\frac12$.`),
  q(20, L2, '03-derivative', 1, 'בסיס 5', R`מהי הנגזרת של $\log_5x$?`, pick(0, R`$\dfrac1{x\ln5}$`, R`$\dfrac{\ln5}x$`, R`$\dfrac1{5x}$`, R`$\dfrac5x$`), R`$\log_5x=\dfrac{\ln x}{\ln5}$`, R`$\ln5$ הוא מספר, ולכן הנגזרת היא $\dfrac1{x\ln5}$.`),
  q(21, L2, '03-derivative', 2, 'מכפלה', R`נתונה $f(x)=x^3\ln x$. חשבו את $f'(1)$.`, n(1, '1'), R`$\ln1=0$`, R`$f'(x)=3x^2\ln x+x^2$, ולכן $f'(1)=1$.`),
  // L2 / 04-combined
  p(63, L2, '04-combined', 3, 'פרמטר משיפוע', R`נתונה $f(x)=\ln(x^2+a)$, ושיפוע המשיק ב־$x=1$ הוא $\frac12$. מצאו את $a$.`, n(3, '3'), R`$f'(x)=\dfrac{2x}{x^2+a}$`, R`$\dfrac2{1+a}=\dfrac12$, ולכן $1+a=4$ ו־$a=3$.`),
  p(64, L2, '04-combined', 3, 'פרמטר מקיצון', R`לפונקציה $f(x)=a\ln x-x^2$ מקסימום ב־$x=2$. מצאו את $a$.`, n(8, '8'), R`$f'(2)=0$`, R`$f'(x)=\dfrac ax-2x$.`, R`$\dfrac a2=4$, ולכן $a=8$.`),
  q(22, L2, '04-combined', 2, 'פרמטר', R`לפונקציה $f(x)=\ln x-ax$ מקסימום ב־$x=4$. מצאו את $a$.`, n(0.25, R`\frac{1}{4}`), R`$f'(x)=\dfrac1x-a$`, R`$\frac14-a=0$, ולכן $a=\frac14$.`),
  q(23, L2, '04-combined', 3, 'ערך מינימלי', R`מהו הערך הקטן ביותר של $f(x)=\ln(x^2+2x+2)$?`, n(0, '0'), 'השלימו לריבוע.', R`$x^2+2x+2=(x+1)^2+1\ge1$, ולכן הערך הקטן ביותר הוא $\ln1=0$.`),
  q(24, L2, '04-combined', 1, 'קיצון', R`באיזה $x$ יש ל־$f(x)=\ln x-2x$ נקודת קיצון?`, n(0.5, R`\frac{1}{2}`), 'גזרו והשוו לאפס.', R`$\frac1x-2=0$, ולכן $x=\frac12$.`),

  // L3 / 01-asymptotes
  p(65, L3, '01-asymptotes', 1, 'אסימפטוטה אנכית', R`לגרף $f(x)=\ln(x-3)$ אסימפטוטה אנכית $x=k$. מהו $k$?`, n(3, '3'), 'בדקו את קצה התחום.', R`התחום: $x>3$. כש־$x\to3^+$, $f(x)\to-\infty$, ולכן $x=3$.`),
  { id: 'exp-log-66', topic, lesson: L3, unit: L3 + '/01-asymptotes', level: 3, title: 'שתי אסימפטוטות אופקיות', stem: R`נתונה הפונקציה $f(x)=\dfrac{2e^x+1}{e^x+4}$.`, parts: [
    { prompt: R`לאיזה מספר שואפת $f$ כש־$x\to-\infty$?`, answer: n(0.25, R`\frac{1}{4}`), hints: [R`$e^x\to0$`], solution: [R`$\dfrac{0+1}{0+4}=\dfrac14$.`] },
    { prompt: R`לאיזה מספר שואפת $f$ כש־$x\to\infty$?`, answer: n(2, '2'), hints: [R`חלקו מונה ומכנה ב־$e^x$.`], solution: [R`$\dfrac{2+e^{-x}}{1+4e^{-x}}\to2$.`] },
  ] },
  q(25, L3, '01-asymptotes', 1, 'אופקית', R`לגרף $f(x)=2-e^{-x}$ אסימפטוטה אופקית $y=k$. מהו $k$?`, n(2, '2'), R`$e^{-x}\to0$ כש־$x\to\infty$.`, R`$f(x)\to2$ כש־$x\to\infty$.`),
  q(26, L3, '01-asymptotes', 2, 'תחרות בין גורמים', R`לאן שואף $x^2e^x$ כש־$x\to-\infty$?`, pick(1, R`$\infty$`, R`$0$`, R`$-\infty$`, R`$1$`), R`הציבו $x=-20$ במחשבון.`, '$e^x$ שואף לאפס מהר יותר מש־$x^2$ גדל, ולכן הביטוי שואף לאפס.'),
  q(27, L3, '01-asymptotes', 2, 'מכנה עם לוגריתם', R`לגרף $f(x)=\dfrac1{\ln x-1}$ אסימפטוטה אנכית $x=k$. מהו $k$?`, n(E, 'e'), 'מתי המכנה מתאפס?', R`$\ln x=1$, ולכן $x=e$. המונה שם אינו אפס.`),
  // L3 / 02-extrema
  p(67, L3, '02-extrema', 1, 'קיצון עם לוגריתם', R`באיזה $x$ יש ל־$f(x)=x-\ln x$ נקודת קיצון?`, n(1, '1'), R`$f'(x)=1-\frac1x$`, R`$1-\frac1x=0$, ולכן $x=1$. הנגזרת עוברת משלילית לחיובית: מינימום.`),
  p(68, L3, '02-extrema', 2, 'שתי נקודות קיצון', R`לפונקציה $f(x)=x^2e^x$ נקודת מקסימום אחת. מהו שיעור ה־$x$ שלה?`, n(-2, '-2'), R`$f'(x)=x(x+2)e^x$`, R`אפסי הנגזרת: $x=0$ ו־$x=-2$.`, R`$f'$ חיובית עבור $x\lt-2$ ושלילית אחרי, ולכן המקסימום ב־$x=-2$.`),
  { id: 'exp-log-69', topic, lesson: L3, unit: L3 + '/02-extrema', level: 3, title: 'לוגריתם חלקי ריבוע', stem: R`נתונה הפונקציה $f(x)=\dfrac{\ln x}{x^2}$.`, parts: [
    { prompt: R`מהו שיעור ה־$x$ של נקודת המקסימום?`, answer: n(sqrt(E), R`\sqrt{e}`), hints: ['כלל המנה, ואז צמצום.'], solution: [R`$f'(x)=\dfrac{x-2x\ln x}{x^4}=\dfrac{1-2\ln x}{x^3}$.`, R`$x^3>0$ בתחום. $\ln x=\frac12$, ולכן $x=\sqrt e$.`] },
    { prompt: 'מהו ערך הפונקציה שם?', answer: n(1 / (2 * E), R`\frac{1}{2e}`, 0.002), hints: [R`$(\sqrt e)^2=e$`], solution: [R`$\dfrac{1/2}{e}=\dfrac1{2e}\approx0.184$.`] },
  ] },
  q(28, L3, '02-extrema', 1, 'קיצון', R`באיזה $x$ יש ל־$f(x)=e^x-2x$ נקודת קיצון?`, n(LN2, R`\ln2`), R`$e^x=2$`, R`$f'(x)=e^x-2=0$, ולכן $x=\ln2$.`),
  q(29, L3, '02-extrema', 2, 'סוג הקיצון', R`לפונקציה $f(x)=x\,e^{-x}$ יש ב־$x=1$:`, pick(0, 'מקסימום', 'מינימום', 'פיתול בלבד', 'אסימפטוטה'), R`$f'(x)=e^{-x}(1-x)$`, R`הנגזרת חיובית לפני $1$ ושלילית אחריו.`),
  q(30, L3, '02-extrema', 2, 'פיתול', R`נתון $f'(x)=(x-5)e^{-x}$. באיזה $x$ יש ל־$f$ נקודת פיתול?`, n(6, '6'), 'גזרו פעם נוספת.', R`$f''(x)=e^{-x}-(x-5)e^{-x}=(6-x)e^{-x}$, ולכן $x=6$.`),
  // L3 / 03-sketch
  p(70, L3, '03-sketch', 1, 'מתי אין פתרון', R`למשוואה $e^x-3=k$ אין פתרון בדיוק כאשר $k\le m$. מהו $m$?`, n(-3, '-3'), R`מהי האסימפטוטה של $y=e^x-3$?`, R`$e^x-3>-3$ תמיד, וכל ערך גדול מ־$-3$ מתקבל. לכן $m=-3$.`),
  p(71, L3, '03-sketch', 2, 'ישר אופקי', R`כמה פתרונות יש למשוואה $x\,e^{-x}=0.2$?`, n(2, '2'), R`מצאו את המקסימום של $x\,e^{-x}$.`, R`המקסימום ב־$x=1$ הוא $\frac1e\approx0.368$, והאסימפטוטה מימין היא $y=0$.`, R`$0\lt0.2\lt0.368$, ולכן שני פתרונות.`),
  p(72, L3, '03-sketch', 3, 'שלושה פתרונות', R`למשוואה $x^2e^x=k$ יש שלושה פתרונות בדיוק כאשר $0\lt k\lt m$. מהו $m$?`, n(4 / E ** 2, R`\frac{4}{e^2}`, 0.005), R`$m$ הוא הגובה של נקודת המקסימום.`, R`המקסימום ב־$x=-2$: $f(-2)=4e^{-2}$.`, R`$m=\dfrac4{e^2}\approx0.541$. המינימום $(0,0)$ והאסימפטוטה $y=0$ נותנים את הגבול התחתון.`),
  q(31, L3, '03-sketch', 1, 'מספר פתרונות', R`כמה פתרונות יש למשוואה $\ln x=-7$?`, n(1, '1'), R`$\ln x$ עולה ולוקחת כל ערך.`, R`פתרון יחיד: $x=e^{-7}$.`),
  q(32, L3, '03-sketch', 1, 'קריאת סקיצה', R`$f$ רציפה לכל $x$, יש לה קיצון יחיד, מינימום $(2,3)$, והיא שואפת לאינסוף בשני הצדדים. כמה פתרונות יש ל־$f(x)=5$?`, n(2, '2'), 'סרטטו.', R`$5>3$, ולכן ישר אופקי חותך כל ענף פעם אחת.`),
  q(33, L3, '03-sketch', 2, 'גבוה מהמקסימום', R`כמה פתרונות יש למשוואה $\dfrac{\ln x}x=1$?`, n(0, '0'), R`המקסימום של $\frac{\ln x}x$ הוא $\frac1e$.`, R`$1>\frac1e$, ולכן אין פתרון.`),
  // L3 / 04-symmetry
  p(73, L3, '04-symmetry-and-absolute', 2, 'שפיץ', R`באיזה $x$ מתקבל הערך הקטן ביותר של $f(x)=|e^x-2|$?`, n(LN2, R`\ln2`), 'ערך מוחלט אינו שלילי.', R`הערך הקטן ביותר הוא $0$, כאשר $e^x=2$, כלומר $x=\ln2$.`),
  p(74, L3, '04-symmetry-and-absolute', 2, 'שימוש באי־זוגיות', R`$f$ פונקציה אי־זוגית ו־$f(3)=\ln5$. מהו $f(-3)$?`, n(-log(5), R`-\ln5`), R`$f(-x)=-f(x)$`, R`$f(-3)=-f(3)=-\ln5$.`),
  q(34, L3, '04-symmetry-and-absolute', 1, 'זיהוי אי־זוגית', 'איזו מהפונקציות היא אי־זוגית?', pick(2, R`$e^x+e^{-x}$`, R`$\ln(x^2+1)$`, R`$e^x-e^{-x}$`, R`$e^{x}$`), R`הציבו $-x$.`, R`$e^{-x}-e^{x}=-(e^x-e^{-x})$. שתי הראשונות זוגיות, והאחרונה אינה זוגית ואינה אי־זוגית.`),
  q(35, L3, '04-symmetry-and-absolute', 1, 'משוואה עם ערך מוחלט', R`כמה פתרונות יש למשוואה $|\ln x|=3$?`, n(2, '2'), R`$\ln x=\pm3$`, R`$x=e^3$ או $x=e^{-3}$.`),
  q(36, L3, '04-symmetry-and-absolute', 2, 'ערך מוחלט של המשתנה', R`נתונה $f(x)=e^x-3$ ו־$g(x)=f(|x|)$. מהו $g(-\ln4)$?`, n(1, '1'), R`$|-\ln4|=\ln4$`, R`$g(-\ln4)=f(\ln4)=4-3=1$.`),
  // L3 / 05-transformations
  p(75, L3, '05-transformations', 1, 'הזזה ימינה', R`מזיזים את הגרף של $e^x$ ב־$3$ יחידות ימינה. מהי הפונקציה החדשה?`, pick(1, R`$e^x+3$`, R`$e^{x-3}$`, R`$e^{x+3}$`, R`$e^{3x}$`), 'הזזה אופקית היא שינוי מבפנים, והפוך ממה שמצפים.', R`הנקודה $(0,1)$ עוברת ל־$(3,1)$. רק $e^{x-3}$ מקיימת זאת.`),
  p(76, L3, '05-transformations', 2, 'כפל במספר שלילי', R`ל־$f$ מינימום ב־$(4,-1)$. מהו שיעור ה־$y$ של נקודת המקסימום של $g(x)=-2f(x)$?`, n(2, '2'), 'השינוי מבחוץ, ולכן רק הגובה משתנה.', R`$-2\cdot(-1)=2$. המינימום הפך למקסימום ב־$(4,2)$.`),
  { id: 'exp-log-77', topic, lesson: L3, unit: L3 + '/05-transformations', level: 3, title: 'הזזה או מתיחה', parts: [
    { prompt: R`הגרף של $\ln(5x)$ מתקבל מהגרף של $\ln x$ בהזזה אנכית של $k$ יחידות. מהו $k$?`, answer: n(log(5), R`\ln5`), hints: ['לוגריתם של מכפלה.'], solution: [R`$\ln(5x)=\ln5+\ln x$.`] },
    { prompt: R`הגרף של $e^{x-1}$ מתקבל מהגרף של $e^x$ במתיחה אנכית פי $m$. מהו $m$?`, answer: n(1 / E, R`\frac{1}{e}`, 0.004), hints: ['חזקה של הפרש.'], solution: [R`$e^{x-1}=e^{-1}\cdot e^x$, ולכן $m=\frac1e$.`] },
  ] },
  q(37, L3, '05-transformations', 2, 'כיווץ אופקי', R`ל־$f$ מקסימום ב־$(6,1)$. מהו שיעור ה־$x$ של המקסימום של $f(3x)$?`, n(2, '2'), R`$3x=6$`, R`$x=2$.`),
  q(38, L3, '05-transformations', 1, 'אסימפטוטה', R`לגרף $f$ אסימפטוטה אופקית $y=4$. האסימפטוטה של $f(x)-7$ היא $y=k$. מהו $k$?`, n(-3, '-3'), 'כל הגרף יורד.', R`$4-7=-3$.`),
  q(39, L3, '05-transformations', 1, 'שיקוף', R`ל־$f$ מינימום ב־$(5,2)$. מהו שיעור ה־$x$ של המינימום של $f(-x)$?`, n(-5, '-5'), R`$-x=5$`, R`$x=-5$. השיקוף הוא בציר $y$, ולכן הסוג והגובה נשמרים.`),
  // L3 / 06-combined
  { id: 'exp-log-78', topic, lesson: L3, unit: L3 + '/08-combined', level: 3, title: 'פרמטר והרכבה', stem: R`לפונקציה $f(x)=(x-a)e^{-x}$ מקסימום ב־$x=3$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(2, '2'), hints: [R`$f'(3)=0$`], solution: [R`$f'(x)=e^{-x}(1-x+a)$, ולכן $1-3+a=0$ ו־$a=2$.`] },
    { prompt: R`מהו הערך הגדול ביותר של $g(x)=\ln f(x)$?`, answer: n(-3, '-3'), hints: ['אותו מקום קיצון.'], solution: [R`$f(3)=e^{-3}$, ולכן $g(3)=-3$.`] },
  ] },
  q(40, L3, '08-combined', 2, 'פרמטר', R`לפונקציה $f(x)=(x+a)e^x$ מינימום ב־$x=4$. מצאו את $a$.`, n(-5, '-5'), R`$f'(x)=e^x(x+a+1)$`, R`$4+a+1=0$, ולכן $a=-5$.`),
  q(41, L3, '08-combined', 2, 'הרכבה עם ln', R`$f$ חיובית, והמקסימום שלה הוא $(2,e)$. מהו הערך הגדול ביותר של $\ln f(x)$?`, n(1, '1'), R`$\ln$ פונקציה עולה.`, R`$\ln e=1$, ומתקבל ב־$x=2$.`),
  q(42, L3, '06-reciprocal', 2, 'הופכי', R`$f$ חיובית, והמינימום שלה הוא $(1,4)$. מהו הערך הגדול ביותר של $\dfrac1{f(x)}$?`, n(0.25, R`\frac{1}{4}`), 'ככל שהמכנה קטן, השבר גדול.', R`$\frac14$, ומתקבל ב־$x=1$.`),

  // L4 / 01-basic
  p(79, L4, '01-basic', 1, 'אינטגרל של e', R`חשבו: $\displaystyle\int_0^{\ln5}e^x\,dx$.`, n(4, '4'), R`$e^{\ln5}=5$`, R`$\Big[e^x\Big]_0^{\ln5}=5-1=4$.`),
  p(80, L4, '01-basic', 2, 'מכנה ליניארי', R`חשבו: $\displaystyle\int_0^1\frac{8}{4x+1}\,dx$.`, n(2 * log(5), R`2\ln5`), R`מחלקים ב־$4$.`, R`$\Big[2\ln|4x+1|\Big]_0^1=2\ln5\approx3.22$.`),
  q(43, L4, '01-basic', 1, 'אחת חלקי איקס', R`חשבו: $\displaystyle\int_1^{e^2}\frac1x\,dx$.`, n(2, '2'), R`$\ln(e^2)=2$`, R`$\ln(e^2)-\ln1=2$.`),
  q(44, L4, '01-basic', 1, 'קדומה', R`מהי פונקציה קדומה של $e^{5x}$?`, pick(0, R`$\dfrac{e^{5x}}5$`, R`$5e^{5x}$`, R`$e^{5x}$`, R`$\dfrac{e^{5x+1}}{5x+1}$`), 'בדקו בגזירה.', R`$\left(\frac{e^{5x}}5\right)'=e^{5x}$.`),
  q(45, L4, '01-basic', 2, 'בסיס 2', R`חשבו: $\displaystyle\int_0^12^x\,dx$.`, n(1 / LN2, R`\frac{1}{\ln2}`), R`$\dfrac{2^x}{\ln2}$`, R`$\dfrac{2-1}{\ln2}\approx1.44$.`),
  // L4 / 02-inner
  p(81, L4, '02-inner-derivative', 1, 'הנגזרת כבר שם', R`חשבו: $\displaystyle\int_0^1(2x+1)e^{x^2+x}dx$.`, n(E ** 2 - 1, R`e^2-1`), 'גזרו את המעריך.', R`$(x^2+x)'=2x+1$, ולכן הקדומה היא $e^{x^2+x}$.`, R`$e^2-1\approx6.39$.`),
  p(82, L4, '02-inner-derivative', 3, 'חזקה של ביטוי מעריכי', R`חשבו: $\displaystyle\int_0^{\ln2}e^x(e^x+1)^2dx$.`, n(19 / 3, R`\frac{19}{3}`, 0.03), R`$f=e^x+1$ ו־$f'=e^x$.`, R`הקדומה: $\dfrac{(e^x+1)^3}3$.`, R`$\dfrac{27-8}3=\dfrac{19}3\approx6.33$.`),
  q(46, L4, '02-inner-derivative', 1, 'איזו תבנית', R`מהי פונקציה קדומה של $\dfrac{2x}{x^2+4}$?`, pick(3, R`$\ln(2x)$`, R`$\dfrac{x^2}{x^2+4}$`, R`$2\ln(x^2+4)$`, R`$\ln(x^2+4)$`), 'מהי נגזרת המכנה?', R`המונה הוא נגזרת המכנה: $\dfrac{f'}f$.`),
  q(47, L4, '02-inner-derivative', 2, 'לוגריתם', R`חשבו: $\displaystyle\int_1^{e^2}\frac{\ln x}x\,dx$.`, n(2, '2'), R`$\dfrac{\ln^2x}2$`, R`$\dfrac{2^2}2-0=2$.`),
  q(48, L4, '02-inner-derivative', 2, 'תיקון קבוע', R`$\displaystyle\int x^2e^{x^3}dx=k\,e^{x^3}+C$. מהו $k$?`, n(1 / 3, R`\frac{1}{3}`, 0.004), R`$(x^3)'=3x^2$`, R`יש לנו שליש מהנגזרת, ולכן $k=\frac13$.`),
  // L4 / 03-area
  p(83, L4, '03-area', 1, 'שטח מתחת להיפרבולה', R`חשבו את השטח המוגבל על ידי $y=\dfrac1x$, ציר $x$ והישרים $x=2$, $x=6$.`, n(log(3), R`\ln3`), R`$\ln6-\ln2$`, R`$\Big[\ln x\Big]_2^6=\ln\frac62=\ln3\approx1.10$.`),
  q(49, L4, '03-area', 1, 'שטח מתחת ל־e', R`חשבו את השטח המוגבל על ידי $y=e^x$, הצירים והישר $x=1$.`, n(E - 1, R`e-1`), 'הגרף מעל הציר.', R`$e^1-e^0=e-1\approx1.72$.`),
  q(50, L4, '03-area', 2, 'שטח בין גרפים', R`חשבו את השטח בין $y=e^x$ לישר $y=1$, מ־$x=0$ עד $x=\ln3$.`, n(2 - log(3), R`2-\ln3`), R`$e^x\ge1$ בקטע.`, R`$\Big[e^x-x\Big]_0^{\ln3}=(3-\ln3)-1=2-\ln3\approx0.90$.`),
  q(51, L4, '03-area', 1, 'אינטגרל שלילי', R`$f(x)\le0$ בקטע $[a,b]$, ו־$\displaystyle\int_a^bf(x)\,dx=-3$. מהו השטח בין הגרף לציר $x$ בקטע?`, n(3, '3'), 'שטח אינו שלילי.', R`הגרף מתחת לציר, ולכן השטח הוא $3$.`),
  // L4 / 04-combined
  p(84, L4, '04-given-primitive', 3, 'קדומה מסעיף קודם', R`גזרו את $(x-1)e^x$, ובעזרת התוצאה חשבו את $\displaystyle\int_0^1x\,e^x\,dx$.`, n(1, '1'), 'כלל המכפלה.', R`$\left((x-1)e^x\right)'=e^x+(x-1)e^x=x\,e^x$.`, R`$\Big[(x-1)e^x\Big]_0^1=0-(-1)=1$.`),
  p(85, L4, '06-combined', 3, 'גבול מתוך שטח', R`השטח בין $y=\dfrac2x$ לציר $x$ מ־$x=1$ עד $x=t$ ($t>1$) הוא $6$. מצאו את $t$.`, n(E ** 3, R`e^3`), R`$2\ln t=6$`, R`$\Big[2\ln x\Big]_1^t=2\ln t=6$, ולכן $t=e^3\approx20.09$.`),
  q(52, L4, '06-combined', 2, 'גבול עליון', R`$\displaystyle\int_0^ae^x\,dx=9$. מצאו את $a$.`, n(log(10), R`\ln10`), R`$e^a-1=9$`, R`$e^a=10$, ולכן $a=\ln10$.`),
  q(53, L4, '06-combined', 2, 'פרמטר במונה', R`$\displaystyle\int_1^e\frac kx\,dx=7$. מצאו את $k$.`, n(7, '7'), R`$k\ln e$`, R`$k(\ln e-\ln1)=k=7$.`),
  q(54, L4, '05-without-computing', 2, 'סימטריה', R`חשבו: $\displaystyle\int_{-3}^3\left(e^x-e^{-x}\right)dx$.`, n(0, '0'), 'האם הפונקציה זוגית או אי־זוגית?', 'הפונקציה אי־זוגית והקטע סימטרי, ולכן האינטגרל אפס.'),

  // L5 / 01-read-derivative
  p(86, L5, '01-read-derivative', 1, 'קיצון מהנגזרת', R`נתון $f'(x)=(x+4)e^x$. באיזה $x$ יש ל־$f$ מינימום?`, n(-4, '-4'), R`$e^x>0$`, R`$f'$ מתאפסת ב־$x=-4$, ועוברת משלילית לחיובית.`),
  p(87, L5, '01-read-derivative', 2, 'נגיעה בציר', R`נתון $f'(x)=x^2e^x$. כמה נקודות קיצון יש ל־$f$?`, n(0, '0'), 'האם הנגזרת מחליפה סימן?', R`$f'\ge0$ לכל $x$, ומתאפסת רק ב־$x=0$ בלי להחליף סימן. הפונקציה עולה תמיד, ואין קיצון.`),
  q(55, L5, '01-read-derivative', 1, 'חציית הציר', R`הגרף של $f'$ חוצה את ציר $x$ ב־$x=3$ מלמעלה למטה. ב־$x=3$ יש ל־$f$:`, pick(1, 'מינימום', 'מקסימום', 'פיתול', 'חיתוך עם ציר x'), 'מה הסימן לפני ומה אחרי?', R`$f$ עולה לפני $3$ ויורדת אחריו.`),
  q(56, L5, '01-read-derivative', 1, 'קיצון של הנגזרת', R`ל־$f'$ מקסימום ב־$x=1$. ב־$x=1$ יש ל־$f$:`, pick(2, 'מקסימום', 'מינימום', 'פיתול', 'אסימפטוטה'), R`$f''$ היא הנגזרת של $f'$.`, R`$f''$ מתאפסת ומחליפה סימן, ולכן פיתול.`),
  q(57, L5, '01-read-derivative', 2, 'שני אפסים', R`נתון $f'(x)=\dfrac{(x-1)(x-6)}x$ עבור $x>0$. באיזה $x$ יש ל־$f$ מקסימום?`, n(1, '1'), 'חפשו מעבר מחיובי לשלילי.', R`$f'>0$ עבור $0\lt x\lt1$ ושלילית בין $1$ ל־$6$. המקסימום ב־$x=1$.`),
  // L5 / 02-area
  p(88, L5, '02-area-under-derivative', 1, 'הפרש ערכים', R`$f$ עולה בקטע $[0,3]$, $f(0)=2$ ו־$f(3)=11$. מהו השטח בין הגרף של $f'$ לציר $x$ בקטע?`, n(9, '9'), R`$f(3)-f(0)$`, R`$f'\ge0$, ולכן השטח הוא $11-2=9$.`),
  p(89, L5, '02-area-under-derivative', 3, 'נקודה וקבוע', R`נתון $f'(x)=e^{2x}$ ו־$f(0)=1$. חשבו את $f(\ln3)$.`, n(5, '5'), R`$f(\ln3)-f(0)=\int_0^{\ln3}f'$`, R`$f(x)=\frac12e^{2x}+C$. $f(0)=\frac12+C=1$, ולכן $C=\frac12$.`, R`$f(\ln3)=\frac92+\frac12=5$.`),
  q(58, L5, '02-area-under-derivative', 2, 'שחזור', R`נתון $f'(x)=\dfrac2x$ עבור $x>0$, ו־$f(1)=4$. מהו $f(e)$?`, n(6, '6'), R`$f(x)=2\ln x+C$`, R`$C=4$, ולכן $f(e)=2+4=6$.`),
  q(59, L5, '02-area-under-derivative', 1, 'אינטגרל של הנגזרת', R`$f(2)=7$ ו־$f(5)=3$. חשבו: $\displaystyle\int_2^5f'(x)\,dx$.`, n(-4, '-4'), 'גבול עליון פחות תחתון.', R`$f(5)-f(2)=-4$.`),
  q(60, L5, '02-area-under-derivative', 2, 'שטח', R`נתונה $f(x)=x\,e^x$. מהו השטח בין הגרף של $f'$ לציר $x$ מ־$x=0$ עד $x=1$?`, n(E, 'e'), R`$f'(x)=(x+1)e^x>0$ בקטע.`, R`$f(1)-f(0)=e$.`),
  // L5 / 03-combined
  { id: 'exp-log-90', topic, lesson: L5, unit: L5 + '/03-combined', level: 3, title: 'שתי הרכבות', stem: R`$f$ חיובית וגזירה לכל $x$, והמקסימום שלה הוא $(2,e^3)$. נתון גם $f(0)=e$.`, parts: [
    { prompt: R`מהו הערך הגדול ביותר של $\ln f(x)$?`, answer: n(3, '3'), hints: [R`$\ln$ עולה.`], solution: [R`$\ln(e^3)=3$.`] },
    { prompt: R`חשבו: $\displaystyle\int_0^2\frac{f'(x)}{f(x)}\,dx$.`, answer: n(2, '2'), hints: [R`הקדומה היא $\ln f(x)$.`], solution: [R`$\ln f(2)-\ln f(0)=3-1=2$.`] },
  ] },
  q(61, L5, '03-combined', 2, 'הרכבה עם e', R`המינימום של $f$ הוא $(4,0)$. מהו הערך הקטן ביותר של $e^{f(x)}$?`, n(1, '1'), R`$e^x$ פונקציה עולה.`, R`$e^0=1$, ומתקבל ב־$x=4$.`),
  q(62, L5, '03-combined', 2, 'נגזרת חלקי פונקציה', R`$f$ חיובית, $f(1)=2$ ו־$f(3)=10$. חשבו: $\displaystyle\int_1^3\frac{f'(x)}{f(x)}\,dx$.`, n(log(5), R`\ln5`), R`$\ln f(3)-\ln f(1)$`, R`$\ln10-\ln2=\ln5$.`),
  q(63, L5, '03-combined', 2, 'סימן', R`$g(x)=f'(x)\,e^{f(x)}$. באילו נקודות $g(x)=0$?`, pick(0, R`כאשר $f'(x)=0$`, R`כאשר $f(x)=0$`, R`כאשר $f(x)=0$ או $f'(x)=0$`, 'אין כאלה'), R`$e^{f(x)}>0$`, R`הגורם המעריכי לא מתאפס, ולכן רק $f'$ קובעת.`),

  // L6 / 01-objective
  p(91, L6, '01-objective', 1, 'פונקציית מטרה נתונה', R`באיזה $t>0$ הפונקציה $S(t)=t\,e^{-3t}$ מקבלת ערך מקסימלי?`, n(1 / 3, R`\frac{1}{3}`, 0.004), R`$S'(t)=e^{-3t}(1-3t)$`, R`$1-3t=0$, ולכן $t=\frac13$. הנגזרת עוברת מחיובית לשלילית.`),
  p(92, L6, '01-objective', 2, 'מלבן ולוגריתם', R`נקודה על הגרף $y=-\ln x$, $0\lt x\lt1$. ממנה מורידים אנכים לצירים. מהו שטח המלבן הגדול ביותר?`, n(1 / E, R`\frac{1}{e}`, 0.004), R`$S(t)=-t\ln t$`, R`$S'(t)=-\ln t-1$, מתאפסת ב־$t=\frac1e$, מחיובית לשלילית.`, R`$S\left(\frac1e\right)=\frac1e\approx0.368$.`),
  p(93, L6, '01-objective', 3, 'סכום שיעורים', R`נקודה ברביע הראשון על הגרף $y=4e^{-x}$. מהו הערך הקטן ביותר של סכום שיעוריה, $x+y$?`, n(log(4) + 1, R`\ln4+1`), R`$S(t)=t+4e^{-t}$`, R`$S'(t)=1-4e^{-t}=0$, ולכן $e^t=4$ ו־$t=\ln4$. משלילית לחיובית: מינימום.`, R`$S(\ln4)=\ln4+1\approx2.39$.`),
  q(64, L6, '01-objective', 1, 'מקום המקסימום', R`באיזה $t>0$ הפונקציה $S(t)=t^2e^{-t}$ מקסימלית?`, n(2, '2'), R`$S'(t)=t(2-t)e^{-t}$`, R`$t=2$.`),
  q(65, L6, '01-objective', 2, 'ערך מקסימלי', R`מהו הערך המקסימלי של $S(t)=8t\,e^{-2t}$ עבור $t>0$?`, n(4 / E, R`\frac{4}{e}`), R`המקסימום ב־$t=\frac12$.`, R`$S'(t)=8e^{-2t}(1-2t)$, ולכן $S\left(\frac12\right)=4e^{-1}\approx1.47$.`),
  q(66, L6, '01-objective', 1, 'בחירת הנקודה', R`נקודה ברביע הראשון על $y=e^{-x}$, ושיעור ה־$x$ שלה $t$. מהי פונקציית השטח של המלבן שהיא יוצרת עם הצירים?`, pick(2, R`$t+e^{-t}$`, R`$x\,e^{-t}$`, R`$t\,e^{-t}$`, R`$\frac12t\,e^{-t}$`), 'רוחב כפול גובה.', R`הרוחב $t$ והגובה $e^{-t}$.`),
  // L6 / 02-distance
  p(94, L6, '02-distance', 1, 'הגרף והישר', R`מהו המרחק האנכי הקטן ביותר בין הגרף $y=e^x$ לישר $y=x$?`, n(1, '1'), R`$d(x)=e^x-x$`, R`$d'(x)=e^x-1=0$, ולכן $x=0$. מינימום, $d(0)=1$.`),
  p(95, L6, '02-distance', 2, 'שני ענפים', R`מהו המרחק האנכי הקטן ביותר בין הגרפים $y=e^x$ ו־$y=-9e^{-x}$?`, n(6, '6'), R`$d(x)=e^x+9e^{-x}$`, R`$d'(x)=e^x-9e^{-x}=0$, ולכן $e^{2x}=9$ ו־$e^x=3$.`, R`$d=3+3=6$, מינימום.`),
  q(67, L6, '02-distance', 1, 'מקום המינימום', R`באיזה $x$ ההפרש $d(x)=x^2-2\ln x$ מינימלי?`, n(1, '1'), R`$d'(x)=2x-\frac2x$`, R`$x^2=1$ ו־$x>0$, ולכן $x=1$.`),
  q(68, L6, '02-distance', 2, 'ערך המינימום', R`מהו הערך הקטן ביותר של $d(x)=e^{2x}-2x$?`, n(1, '1'), R`$d'(x)=2e^{2x}-2$`, R`$x=0$ ו־$d(0)=1$.`),
  q(69, L6, '02-distance', 2, 'שיפועים שווים', R`באיזה $x$ המרחק האנכי בין הישר $y=2x$ לגרף $y=\ln x$ הוא הקטן ביותר?`, n(0.5, R`\frac{1}{2}`), 'שם השיפועים שווים.', R`$\frac1x=2$, ולכן $x=\frac12$.`),
  // L6 / 03-combined
  p(96, L6, '03-combined', 3, 'פרמטר מתוך מקסימום', R`נקודה ברביע הראשון על $y=a\,e^{-x}$ יוצרת מלבן עם הצירים. השטח המקסימלי הוא $3$. מצאו את $a$.`, n(3 * E, R`3e`), R`$S(t)=a\,t\,e^{-t}$`, R`המקסימום ב־$t=1$: $S(1)=\dfrac ae$.`, R`$\dfrac ae=3$, ולכן $a=3e\approx8.15$.`),
  q(70, L6, '03-combined', 2, 'קטע סגור', R`באיזה $t$ בקטע $[2,5]$ הפונקציה $S(t)=t\,e^{-t}$ מקבלת את הערך הגדול ביותר?`, n(2, '2'), R`הקיצון ב־$t=1$ לא בקטע.`, R`$S'\lt0$ בכל הקטע, ולכן הפונקציה יורדת והערך הגדול ביותר בקצה השמאלי, $t=2$.`),
  q(71, L6, '03-combined', 2, 'פרמטר במעריך', R`הפונקציה $S(t)=t\,e^{-kt}$ מקסימלית ב־$t=5$. מצאו את $k$.`, n(0.2, R`\frac{1}{5}`), R`$S'(t)=e^{-kt}(1-kt)$`, R`$1-5k=0$, ולכן $k=\frac15$.`),
  q(72, L6, '03-combined', 3, 'השוואת קצוות', R`באיזה $t$ בקטע $[0,3]$ הפונקציה $S(t)=(t+1)^2e^{-t}$ מקבלת את הערך הקטן ביותר?`, n(3, '3'), 'השוו את שני הקצוות.', R`$S'(t)=(t+1)(1-t)e^{-t}$: עולה עד $t=1$ ואז יורדת.`, R`$S(0)=1$, $S(3)=16e^{-3}\approx0.797$. הקטן ביותר ב־$t=3$.`),

  // ---------- 1/f, ln in the denominator, given primitives, integrals without computing ----------
  p(97, L3, '06-reciprocal', 1, 'אסימפטוטה אופקית של ההופכית', R`כש־$x\to\infty$ מתקיים $f(x)\to4$. לאן שואפת $\dfrac1{f(x)}$?`, n(0.25, R`\frac{1}{4}`), 'ההופכי של הגבול.', R`$\dfrac1{f(x)}\to\dfrac14$.`),
  { id: 'exp-log-98', topic, lesson: L3, unit: L3 + '/06-reciprocal', level: 2, title: 'אסימפטוטות של ההופכית', stem: R`נתונות $f(x)=e^x-5$ ו־$g(x)=\dfrac1{f(x)}$.`, parts: [
    { prompt: R`לגרף $g$ אסימפטוטה אנכית $x=k$. מהו $k$?`, answer: n(log(5), R`\ln5`), hints: [R`היכן $f(x)=0$?`], solution: [R`$e^x=5$, ולכן $k=\ln5$.`] },
    { prompt: R`לאן שואפת $g$ כש־$x\to-\infty$?`, answer: n(-0.2, R`-\frac{1}{5}`), hints: [R`לאן שואפת $f$?`], solution: [R`$f\to-5$, ולכן $g\to-\frac15$.`] },
  ] },
  { id: 'exp-log-99', topic, lesson: L3, unit: L3 + '/06-reciprocal', level: 2, title: 'קיצון של ההופכית', stem: R`ל־$f(x)=x^2e^{-x}$ מקסימום ב־$\left(2,\dfrac4{e^2}\right)$ ומינימום ב־$(0,0)$. נתונה $g(x)=\dfrac1{f(x)}$.`, parts: [
    { prompt: R`מהו שיעור ה־$y$ של נקודת המינימום של $g$?`, answer: n(E ** 2 / 4, R`\frac{e^2}{4}`), hints: ['המקסימום של אחת הוא המינימום של השנייה.'], solution: [R`$g(2)=\dfrac{e^2}4\approx1.85$.`] },
    { prompt: R`מה קורה ל־$g$ ב־$x=0$?`, answer: pick(1, 'מקסימום', 'אסימפטוטה אנכית, ומשני הצדדים הערכים שואפים לאינסוף', 'אסימפטוטה אנכית, ומשני הצדדים סימנים שונים', 'חיתוך עם ציר x'), hints: [R`$f(0)=0$, ומה הסימן של $f$ בסביבה?`], solution: [R`$f$ מתאפסת ב־$0$ וחיובית משני צדיו, ולכן $g\to\infty$ משני הצדדים.`] },
  ] },
  { id: 'exp-log-100', topic, lesson: L3, unit: L3 + '/06-reciprocal', level: 3, title: 'מתיאור הפונקציה לגרף ההופכית', stem: R`$f$ רציפה לכל $x$, מתאפסת רק ב־$x=-1$ וב־$x=3$, ויש לה קיצון יחיד: מינימום $(1,-4)$. כש־$x\to\pm\infty$, $f(x)\to\infty$. נתונה $g(x)=\dfrac1{f(x)}$.`, parts: [
    { prompt: R`כמה אסימפטוטות אנכיות יש ל־$g$?`, answer: n(2, '2'), hints: [R`אפסים של $f$.`], solution: [R`$x=-1$ ו־$x=3$.`] },
    { prompt: R`מהו שיעור ה־$y$ של נקודת המקסימום של $g$?`, answer: n(-0.25, R`-\frac{1}{4}`), hints: [R`$x=1$`], solution: [R`המינימום של $f$ הופך למקסימום $\left(1,-\frac14\right)$.`] },
    { prompt: R`כמה פתרונות יש למשוואה $g(x)=-1$?`, answer: n(2, '2'), hints: [R`תרגמו למשוואה על $f$.`], solution: [R`$g(x)=-1$ שקול ל־$f(x)=-1$. $-4\lt-1\lt0$, ולכן שני פתרונות.`] },
    { prompt: R`כמה פתרונות יש למשוואה $g(x)=-\dfrac18$?`, answer: n(0, '0'), hints: [R`$f(x)=-8$`], solution: [R`$f(x)\ge-4$ תמיד, ולכן אין פתרון. בגרף: $-\frac18$ מעל המקסימום $-\frac14$ ומתחת לציר.`] },
  ] },
  q(73, L3, '06-reciprocal', 1, 'כמה אסימפטוטות', R`נתונה $f(x)=(x-1)(x-6)e^x$. כמה אסימפטוטות אנכיות יש ל־$\dfrac1{f(x)}$?`, n(2, '2'), R`$e^x\neq0$`, R`$f$ מתאפסת ב־$x=1$ וב־$x=6$.`),
  q(74, L3, '06-reciprocal', 2, 'אסימפטוטה של f', R`ל־$f$ אסימפטוטה אנכית $x=3$. מה קורה ל־$\dfrac1f$ כש־$x\to3$?`, pick(3, 'אסימפטוטה אנכית', R`חיתוך עם ציר $x$ ב־$(3,0)$`, R`שואפת ל־$\frac13$`, R`שואפת ל־$0$, ויש חור ב־$(3,0)$`), R`האם $3$ בתחום?`, R`$|f|\to\infty$ ולכן $\frac1f\to0$. $x=3$ אינו בתחום של $f$, ולכן זה חור.`),
  q(75, L3, '06-reciprocal', 1, 'עלייה וירידה', R`$f$ חיובית ועולה בקטע. בקטע זה $\dfrac1f$:`, pick(1, 'חיובית ועולה', 'חיובית ויורדת', 'שלילית ועולה', 'שלילית ויורדת'), 'מכנה גדל.', 'הסימן נשמר, והכיוון מתהפך.'),
  q(76, L3, '08-combined', 2, 'תחום של הרכבה', R`נתונה $f(x)=(x-3)e^x$. התחום של $\ln f(x)$ הוא $x>k$. מהו $k$?`, n(3, '3'), R`$f(x)>0$`, R`$e^x>0$, ולכן צריך $x-3>0$.`),
  p(101, L3, '07-log-in-denominator', 1, 'אסימפטוטה אנכית', R`לגרף $f(x)=\dfrac4{\ln x+1}$ אסימפטוטה אנכית $x=k$. מהו $k$?`, n(1 / E, R`\frac{1}{e}`, 0.004), 'מתי המכנה מתאפס?', R`$\ln x=-1$, ולכן $k=\frac1e\approx0.368$.`),
  { id: 'exp-log-102', topic, lesson: L3, unit: L3 + '/07-log-in-denominator', level: 2, title: 'ריבוע חלקי לוגריתם', stem: R`נתונה הפונקציה $f(x)=\dfrac{x^2}{\ln x}$.`, parts: [
    { prompt: R`מהו שיעור ה־$x$ של נקודת המינימום?`, answer: n(sqrt(E), R`\sqrt{e}`), hints: ['כלל המנה, ואז גורם משותף.'], solution: [R`$f'(x)=\dfrac{2x\ln x-x}{\ln^2x}=\dfrac{x(2\ln x-1)}{\ln^2x}$.`, R`$x>0$ ולכן $\ln x=\frac12$, $x=\sqrt e$. הנגזרת עוברת שם משלילית לחיובית.`] },
    { prompt: 'מהו ערך הפונקציה שם?', answer: n(2 * E, '2e'), hints: [R`$(\sqrt e)^2=e$`], solution: [R`$\dfrac e{1/2}=2e\approx5.44$.`] },
  ] },
  { id: 'exp-log-103', topic, lesson: L3, unit: L3 + '/07-log-in-denominator', level: 2, title: 'שבר במעריך', stem: R`נתונה הפונקציה $f(x)=e^{2/x}+3$.`, parts: [
    { prompt: R`לאן שואפת $f$ כש־$x\to\infty$?`, answer: n(4, '4'), hints: [R`$\frac2x\to0$`], solution: [R`$e^0+3=4$.`] },
    { prompt: R`לאן שואפת $f$ כש־$x\to0^-$?`, answer: n(3, '3'), hints: [R`הציבו $x=-0.01$.`], solution: [R`$\frac2x\to-\infty$, ולכן $e^{2/x}\to0$ ו־$f\to3$.`] },
  ] },
  { id: 'exp-log-104', topic, lesson: L3, unit: L3 + '/07-log-in-denominator', level: 3, title: 'לוגריתם במונה ובמכנה', stem: R`נתונה הפונקציה $f(x)=\dfrac{\ln x}{\ln x-2}$.`, parts: [
    { prompt: R`לגרף אסימפטוטה אנכית $x=k$. מהו $k$?`, answer: n(E ** 2, 'e^2'), hints: ['אפסו את המכנה.'], solution: [R`$\ln x=2$, ולכן $k=e^2\approx7.39$.`] },
    { prompt: R`לאן שואפת $f$ כש־$x\to\infty$?`, answer: n(1, '1'), hints: [R`חלקו ב־$\ln x$.`], solution: [R`$\dfrac1{1-2/\ln x}\to1$.`] },
    { prompt: R`לאן שואפת $f$ כש־$x\to0^+$?`, answer: n(1, '1'), hints: [R`$\ln x\to-\infty$`], solution: [R`אותו חישוב: $\dfrac2{\ln x}\to0$, ולכן $f\to1$. זה חור ב־$(0,1)$, לא אסימפטוטה אנכית.`] },
    { prompt: R`כמה נקודות קיצון יש ל־$f$?`, answer: n(0, '0'), hints: ['גזרו ופשטו את המונה.'], solution: [R`$f'(x)=\dfrac{-2}{x(\ln x-2)^2}\lt0$ בכל התחום. אין קיצון.`] },
  ] },
  { id: 'exp-log-105', topic, lesson: L3, unit: L3 + '/07-log-in-denominator', level: 3, title: 'מכפלה עם שבר במעריך', stem: R`נתונה הפונקציה $f(x)=x\,e^{1/x}$.`, parts: [
    { prompt: R`מצאו את שיעור ה־$x$ של נקודת הקיצון.`, answer: n(1, '1'), hints: [R`$\left(\frac1x\right)'=-\frac1{x^2}$`], solution: [R`$f'(x)=e^{1/x}-\frac1xe^{1/x}=e^{1/x}\left(1-\frac1x\right)$, ומתאפסת ב־$x=1$.`, R`כש־$0<x<1$ מתקיים $\frac1x>1$ והנגזרת שלילית. כש־$x>1$ היא חיובית. לכן $(1,e)$ מינימום.`] },
    { prompt: R`כמה פתרונות יש למשוואה $f(x)=2$?`, answer: n(0, '0'), hints: [R`הפרידו בין $x>0$ ל־$x\lt0$.`], solution: [R`עבור $x>0$: $f(x)\ge e>2$. עבור $x\lt0$: $f(x)\lt0$. אין פתרון.`] },
  ] },
  q(77, L3, '07-log-in-denominator', 1, 'תחום', R`מהו תחום ההגדרה של $\dfrac1{\ln x}$?`, pick(2, R`$x>0$`, R`$x\neq0$`, R`$x>0,\quad x\neq1$`, R`$x>1$`), 'שני תנאים.', R`$x>0$ בגלל הלוגריתם, ו־$\ln x\neq0$ נותן $x\neq1$.`),
  q(78, L3, '07-log-in-denominator', 2, 'ריבוע במכנה', R`מה קורה ל־$\dfrac1{\ln^2x}$ כש־$x\to1$?`, pick(0, R`שואפת ל־$\infty$ משני הצדדים`, R`שואפת ל־$-\infty$ משמאל ול־$\infty$ מימין`, R`שואפת ל־$0$`, R`שואפת ל־$1$`), 'מה הסימן של ריבוע?', R`$\ln^2x\to0^+$ משני הצדדים.`),
  q(79, L3, '07-log-in-denominator', 1, 'אופקית', R`לגרף $f(x)=5e^{1/x}$ אסימפטוטה אופקית $y=k$. מהו $k$?`, n(5, '5'), R`$\frac1x\to0$`, R`$5e^0=5$.`),
  q(80, L3, '07-log-in-denominator', 2, 'ליד אפס', R`לאן שואפת $\dfrac1{\ln x}$ כש־$x\to0^+$?`, n(0, '0'), R`$\ln x\to-\infty$`, R`המכנה גדל בערכו המוחלט בלי גבול, ולכן $0$.`),
  { id: 'exp-log-118', topic, lesson: L3, unit: L3 + '/08-combined', level: 3, title: 'משפחה לפי זוגיות החזקה', stem: R`נתונה $f(x)=x^ne^x$, כאשר $n\ge2$ מספר טבעי.`, parts: [
    { prompt: R`כמה נקודות קיצון יש ל־$f$ כש־$n$ זוגי?`, answer: n(2, '2'), hints: [R`$f'(x)=x^{n-1}(x+n)e^x$`], solution: [R`$n-1$ אי־זוגי, ולכן $f'$ מחליפה סימן גם ב־$x=0$ וגם ב־$x=-n$.`] },
    { prompt: R`כמה נקודות קיצון יש ל־$f$ כש־$n$ אי־זוגי?`, answer: n(1, '1'), hints: [R`האם $x^{n-1}$ מחליף סימן?`], solution: [R`$n-1$ זוגי, ולכן אין החלפת סימן ב־$x=0$. קיצון רק ב־$x=-n$.`] },
  ] },
  { id: 'exp-log-119', topic, lesson: L3, unit: L3 + '/08-combined', level: 3, title: 'תנאי לשתי נקודות קיצון', stem: R`נתונה $f(x)=(x^2+a)e^x$.`, parts: [
    { prompt: R`ל־$f$ יש בדיוק שתי נקודות קיצון כאשר $a\lt k$. מהו $k$?`, answer: n(1, '1'), hints: ['כמה פתרונות יש למשוואה הריבועית של הנגזרת?'], solution: [R`$f'(x)=(x^2+2x+a)e^x$. דרוש $4-4a>0$, כלומר $a\lt1$.`] },
    { prompt: R`כמה נקודות קיצון יש כש־$a=1$?`, answer: n(0, '0'), hints: [R`$x^2+2x+1$`], solution: [R`$f'(x)=(x+1)^2e^x\ge0$. אין החלפת סימן, ולכן אין קיצון.`] },
  ] },
  { id: 'exp-log-120', topic, lesson: L3, unit: L3 + '/04-symmetry-and-absolute', level: 3, title: 'ערך מוחלט של המשתנה', stem: R`נתונות $f(x)=x\,e^{-x}$ ו־$g(x)=f(|x|)$.`, parts: [
    { prompt: R`כמה נקודות קיצון יש ל־$g$?`, answer: n(3, '3'), hints: [R`ל־$f$ מקסימום ב־$x=1$. שקפו, ובדקו גם את $x=0$.`], solution: [R`מקסימום ב־$x=1$ וב־$x=-1$, ומינימום ב־$x=0$: $g(0)=0$, ומשני הצדדים $g$ חיובית. שם יש שפיץ.`] },
    { prompt: R`מהו הערך הגדול ביותר של $g$?`, answer: n(1 / E, R`\frac{1}{e}`, 0.004), hints: [R`$g(1)=f(1)$`], solution: [R`$f(1)=\frac1e\approx0.368$.`] },
  ] },
  p(109, L4, '04-given-primitive', 1, 'קדומה נתונה', R`$F(x)=x^2e^x$ היא קדומה של $f(x)$. חשבו: $\displaystyle\int_0^2f(x)\,dx$.`, n(4 * E ** 2, '4e^2'), R`$F(2)-F(0)$`, R`$4e^2-0\approx29.56$.`),
  p(106, L4, '04-given-primitive', 2, 'לוגריתם של לוגריתם', R`גזרו את $\ln(\ln x)$, וחשבו: $\displaystyle\int_e^{e^3}\frac1{x\ln x}\,dx$.`, n(log(3), R`\ln3`), R`$\left(\ln(\ln x)\right)'=\dfrac{1/x}{\ln x}$`, R`$\Big[\ln(\ln x)\Big]_e^{e^3}=\ln3-\ln1=\ln3$.`),
  p(107, L4, '04-given-primitive', 2, 'קדומה עם לוגריתם', R`הראו שהנגזרת של $x^2\ln x-\dfrac{x^2}2$ היא $2x\ln x$, וחשבו: $\displaystyle\int_1^e2x\ln x\,dx$.`, n((E ** 2 + 1) / 2, R`\frac{e^2+1}{2}`), 'כלל המכפלה במחובר הראשון.', R`$2x\ln x+x-x=2x\ln x$.`, R`$\left(e^2-\dfrac{e^2}2\right)-\left(0-\dfrac12\right)=\dfrac{e^2+1}2\approx4.19$.`),
  { id: 'exp-log-108', topic, lesson: L4, unit: L4 + '/04-given-primitive', level: 3, title: 'השוואת מקדמים', stem: R`$F(x)=(ax+b)e^x$ היא קדומה של $f(x)=(3x+1)e^x$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(3, '3'), hints: [R`$F'(x)=(ax+a+b)e^x$`], solution: [R`המקדם של $x$: $a=3$.`] },
    { prompt: R`מצאו את $b$.`, answer: n(-2, '-2'), hints: [R`$a+b=1$`], solution: [R`$b=1-3=-2$.`] },
    { prompt: R`חשבו: $\displaystyle\int_0^1f(x)\,dx$.`, answer: n(E + 2, 'e+2'), hints: [R`$F(1)-F(0)$`], solution: [R`$F(1)=e$, $F(0)=-2$, ולכן $e+2\approx4.72$.`] },
  ] },
  q(81, L4, '04-given-primitive', 1, 'של מי הקדומה', R`$x\ln x-x$ היא קדומה של:`, pick(1, R`$\dfrac1x$`, R`$\ln x$`, R`$x\ln x$`, R`$\ln x-1$`), 'גזרו.', R`$\ln x+1-1=\ln x$.`),
  q(82, L4, '04-given-primitive', 2, 'אחת חלקי מכפלה', R`עבור $x>1$, מהי קדומה של $\dfrac1{x\ln x}$?`, pick(2, R`$\ln(x\ln x)$`, R`$\dfrac{\ln^2x}2$`, R`$\ln(\ln x)$`, R`$\dfrac1{\ln x}$`), R`$\dfrac{f'}f$ עם $f=\ln x$.`, R`$\left(\ln(\ln x)\right)'=\dfrac1x\cdot\dfrac1{\ln x}$.`),
  q(83, L4, '04-given-primitive', 2, 'שימוש בנגזרת', R`הנגזרת של $\ln^2x$ היא $\dfrac{2\ln x}x$. חשבו: $\displaystyle\int_1^{e^3}\frac{2\ln x}x\,dx$.`, n(9, '9'), R`הציבו ב־$\ln^2x$.`, R`$3^2-0=9$.`),
  p(110, L4, '05-without-computing', 1, 'הזזה', R`נתון $\displaystyle\int_2^7f(x)\,dx=12$. חשבו: $\displaystyle\int_0^5f(x+2)\,dx$.`, n(12, '12'), R`בין אילו ערכים נע $x+2$?`, R`$x+2$ נע מ־$2$ עד $7$, ולכן התוצאה זהה: $12$.`),
  p(111, L4, '05-without-computing', 2, 'אי־זוגית ועוד קבוע', R`$f$ פונקציה אי־זוגית. חשבו: $\displaystyle\int_{-4}^4\left(f(x)+3\right)dx$.`, n(24, '24'), 'פרקו לשני אינטגרלים.', R`$\displaystyle\int_{-4}^4f\,dx=0$, ונשאר מלבן: $3\cdot8=24$.`),
  { id: 'exp-log-112', topic, lesson: L4, unit: L4 + '/05-without-computing', level: 2, title: 'חסימה במלבנים', stem: R`בקטע $[1,3]$ הפונקציה $f$ עולה, $f(1)=2$ ו־$f(3)=5$. לכן $m\lt\displaystyle\int_1^3f(x)\,dx\lt M$ לפי המלבן הנמוך והמלבן הגבוה.`, parts: [
    { prompt: R`מהו $m$?`, answer: n(4, '4'), hints: ['רוחב כפול הגובה הקטן ביותר.'], solution: [R`$2\cdot2=4$.`] },
    { prompt: R`מהו $M$?`, answer: n(10, '10'), hints: ['רוחב כפול הגובה הגדול ביותר.'], solution: [R`$2\cdot5=10$.`] },
  ] },
  p(113, L4, '05-without-computing', 3, 'סידור לפי גודל', R`נתונים $I=\displaystyle\int_0^1e^{-x}dx$ ו־$J=\displaystyle\int_0^1e^{-x^2}dx$. מה נכון?`, pick(0, R`$I\lt J\lt1$`, R`$J\lt I\lt1$`, R`$1\lt I\lt J$`, R`$I=J$`), R`השוו את $x$ ל־$x^2$ בקטע $[0,1]$.`, R`$x^2\le x$, ולכן $-x^2\ge-x$ ו־$e^{-x^2}\ge e^{-x}$.`, R`שתי הפונקציות לכל היותר $1$ ורוחב הקטע $1$, ולכן $I\lt J\lt1$.`),
  p(114, L4, '05-without-computing', 3, 'זוגית ופיצול', R`$f$ פונקציה זוגית, $\displaystyle\int_{-3}^3f(x)\,dx=10$ ו־$\displaystyle\int_0^1f(x)\,dx=2$. חשבו: $\displaystyle\int_1^3f(x)\,dx$.`, n(3, '3'), 'מהו האינטגרל על חצי הקטע?', R`$\displaystyle\int_0^3f\,dx=5$, ולכן $5-2=3$.`),
  q(84, L4, '05-without-computing', 1, 'סימן', R`האינטגרל $\displaystyle\int_{1/3}^1\ln x\,dx$ הוא:`, pick(1, 'חיובי', 'שלילי', 'אפס', 'לא מוגדר'), R`מה הסימן של $\ln x$ בקטע?`, R`$\ln x\lt0$ עבור $0\lt x\lt1$.`),
  q(85, L4, '05-without-computing', 2, 'הזזה וכפל', R`נתון $\displaystyle\int_0^5f(x)\,dx=4$. חשבו: $\displaystyle\int_3^82f(x-3)\,dx$.`, n(8, '8'), R`$x-3$ נע מ־$0$ עד $5$.`, R`$2\cdot4=8$.`),
  q(86, L4, '05-without-computing', 2, 'השוואה', R`נתונים $I=\displaystyle\int_1^2\ln x\,dx$ ו־$J=\displaystyle\int_1^2\ln^2x\,dx$. מה נכון?`, pick(0, R`$I>J$`, R`$I\lt J$`, R`$I=J$`, 'אי אפשר לדעת'), R`$0\le\ln x\lt1$ בקטע.`, 'ריבוע של מספר בין אפס לאחת קטן מהמספר עצמו.'),
  p(115, L4, '03-area', 2, 'משמאל לציר y', R`חשבו את השטח המוגבל על ידי $y=\dfrac3x$, ציר $x$ והישרים $x=-6$, $x=-2$.`, n(3 * log(3), R`3\ln3`), R`$\ln|x|$, והגרף מתחת לציר.`, R`$-\Big[3\ln|x|\Big]_{-6}^{-2}=-(3\ln2-3\ln6)=3\ln3\approx3.30$.`),
  p(116, L4, '03-area', 3, 'שני אזורים', R`חשבו את סכום השטחים שבין $y=e^x-2$ לציר $x$, מ־$x=0$ עד $x=\ln4$.`, n(1, '1'), 'היכן הגרף חוצה את הציר?', R`הגרף חוצה ב־$x=\ln2$: מתחת לציר לפני, ומעליו אחרי.`, R`$\displaystyle\int_0^{\ln2}(2-e^x)dx=2\ln2-1$, ו־$\displaystyle\int_{\ln2}^{\ln4}(e^x-2)dx=2-2\ln2$.`, R`הסכום: $1$.`),
  p(117, L4, '06-combined', 3, 'פרמטר משטח בצד השלילי', R`השטח בין $y=\dfrac kx$ ($k>0$) לציר $x$, מ־$x=-e^2$ עד $x=-1$, הוא $6$. מצאו את $k$.`, n(3, '3'), R`$\ln|-e^2|=2$`, R`$-\Big[k\ln|x|\Big]_{-e^2}^{-1}=-(0-2k)=2k$.`, R`$2k=6$, ולכן $k=3$.`),
  q(87, L4, '06-combined', 2, 'גבול שלילי', R`השטח בין $y=\dfrac1x$ לציר $x$, מ־$x=-a$ עד $x=-1$ ($a>1$), הוא $2$. מצאו את $a$.`, n(E ** 2, 'e^2'), 'הגרף סימטרי ביחס לראשית. איזה שטח מימין שווה לשטח הזה?', R`מהסימטריה, השטח שווה לשטח שמ־$x=1$ עד $x=a$, והוא $\ln a-\ln1=\ln a$. לכן $\ln a=2$ ו־$a=e^2$.`),

  // ---------- reading and choosing graphs ----------
  { id: 'exp-log-121', topic, lesson: L5, unit: L5 + '/01-read-derivative', level: 2, title: 'איזה גרף הוא הנגזרת', figure: plot('גרף של פונקציה שעולה עד x=1, ואז יורדת ומתקרבת לציר x מלמעלה', [-1, 5], [-2, 2], [{ f: 'x*e^(-x)', from: -0.85 }]), parts: [
    { prompt: R`בסרטוט הגרף של $f$. איזה מהגרפים הוא הגרף של $f'$?`, answer: pick(2, 'גרף 1', 'גרף 2', 'גרף 3', 'גרף 4'),
      optionFigures: [['(x-1)*e^(-x)', 0.05], ['e^(-x)', -0.65], ['(1-x)*e^(-x)', -0.3], ['-x*e^(-x)', -0.85]].map(([f, from], i) => plot(`גרף אפשרי מספר ${i + 1}`, [-1, 5], [-2, 2], [{ f: f as string, from: Math.max(from as number, -0.35) }], false)),
      hints: [R`היכן $f$ עולה? שם $f'$ חיובית.`], solution: [R`$f$ עולה עד $x=1$ ויורדת אחריו, ולכן $f'$ חיובית לפני $1$, מתאפסת ב־$1$ ושלילית אחריו.`, 'רק גרף 3 מתאים. בגרף 1 הסימנים הפוכים, גרף 2 תמיד חיובי, וגרף 4 מתאפס במקום אחר.'] },
  ] },
  { id: 'exp-log-122', topic, lesson: L5, unit: L5 + '/01-read-derivative', level: 3, title: 'קריאה מתוך גרף הנגזרת', stem: R`בסרטוט הגרף של הנגזרת $f'$. אין ל־$f'$ אפסים או נקודות קיצון מחוץ לתחום שבסרטוט.`, figure: plot("הגרף של f': חותך את ציר x פעמיים ומתקרב אליו מלמעלה מימין", [-2, 10], [-2.5, 2.5], [{ f: '(x^2-2x-3)*e^(-x/2)/2', from: -1.5, label: "f'", labelAt: [7.5, 0.9] }]), parts: [
    { prompt: R`באיזה $x$ יש ל־$f$ מקסימום?`, answer: n(-1, '-1'), hints: ['חפשו מעבר מחיובי לשלילי.'], solution: [R`ב־$x=-1$ הגרף של $f'$ חוצה את הציר מלמעלה למטה.`] },
    { prompt: R`באיזה $x$ יש ל־$f$ מינימום?`, answer: n(3, '3'), hints: ['חפשו מעבר משלילי לחיובי.'], solution: [R`ב־$x=3$ הגרף של $f'$ חוצה את הציר מלמטה למעלה.`] },
    { prompt: R`כמה נקודות פיתול יש ל־$f$?`, answer: n(2, '2'), hints: [R`פיתול של $f$ הוא קיצון של $f'$.`], solution: [R`ל־$f'$ מינימום אחד ומקסימום אחד, ולכן שתי נקודות פיתול.`] },
  ] },
  { id: 'exp-log-123', topic, lesson: L5, unit: L5 + '/02-area-under-derivative', level: 2, title: 'שטחים מתחת לגרף הנגזרת', stem: R`בסרטוט הגרף של $f'$. השטח $S_1$ הוא $5$ והשטח $S_2$ הוא $3$. נתון $f(0)=1$.`,
    figure: { ...plot("הגרף של f' בין 0 ל-4: השטח S1 מעל ציר x מ-0 עד 2, והשטח S2 מתחתיו מ-2 עד 4", [-0.5, 4.5], [-3, 7], [{ f: AREA_F, from: 0, to: 4 }]), areas: [{ f: AREA_F, a: 0, b: 2 }, { f: AREA_F, a: 2, b: 4, color: 2 as const }], points: [{ at: [0.6, 1.2] as [number, number], label: 'S₁' }, { at: [3.2, -0.7] as [number, number], label: 'S₂' }] }, parts: [
    { prompt: R`חשבו את $f(2)$.`, answer: n(6, '6'), hints: [R`$\displaystyle\int_0^2f'(x)\,dx=f(2)-f(0)$`], solution: [R`$f(2)=1+5=6$.`] },
    { prompt: R`חשבו את $f(4)$.`, answer: n(3, '3'), hints: ['מתחת לציר האינטגרל שלילי.'], solution: [R`$f(4)=6-3=3$.`] },
  ] },
  { id: 'exp-log-124', topic, lesson: L3, unit: L3 + '/06-reciprocal', level: 2, title: 'איזה גרף הוא ההופכית', figure: { ...plot('גרף עולה שחותך את ציר x פעם אחת, ומשמאל מתקרב לישר y=-2', [-3, 3], [-4, 4], [{ f: 'e^x-2', to: 1.78 }]), asymptotes: [{ y: -2 }] }, parts: [
    { prompt: R`בסרטוט הגרף של $f$. איזה מהגרפים הוא הגרף של $\dfrac1{f(x)}$?`, answer: pick(1, 'גרף 1', 'גרף 2', 'גרף 3', 'גרף 4'),
      optionFigures: [
        plot('גרף אפשרי מספר 1', [-3, 3], [-4, 4], [{ f: 'e^(-x)-2', from: -1.78 }], false),
        plot('גרף אפשרי מספר 2', [-3, 3], [-4, 4], [{ f: '1/(e^x-2)', to: 0.56 }, { f: '1/(e^x-2)', from: 0.82 }], false),
        plot('גרף אפשרי מספר 3', [-3, 3], [-4, 4], [{ f: '1/(2-e^x)', to: 0.56 }, { f: '1/(2-e^x)', from: 0.82 }], false),
        plot('גרף אפשרי מספר 4', [-3, 3], [-4, 4], [{ f: '2-e^x', to: 1.78 }], false),
      ],
      hints: [R`מה קורה בנקודה שבה $f(x)=0$, ומה הסימן מימין לה?`], solution: ['באפס של הפונקציה יש להופכית אסימפטוטה אנכית: נשארים גרפים 2 ו־3.', R`מימין לאפס $f$ חיובית, ולכן גם $\frac1f$ חיובית: גרף 2.`] },
  ] },
  { id: 'exp-log-125', topic, lesson: L3, unit: L3 + '/05-transformations', level: 1, title: 'איזו הזזה', figure: plot('הגרף של ln x', [-4, 5], [-4, 4], [{ f: 'ln(x)', from: 0.02, label: 'ln x', labelAt: [4.2, 2] }]), parts: [
    { prompt: R`בסרטוט הגרף של $\ln x$. איזה מהגרפים הוא הגרף של $\ln(x+2)$?`, answer: pick(3, 'גרף 1', 'גרף 2', 'גרף 3', 'גרף 4'),
      optionFigures: ([['ln(x-2)', 2.02], ['ln(x)+2', 0.003], ['-ln(x)', 0.02], ['ln(x+2)', -1.98]] as [string, number][]).map(([f, from], i) => plot(`גרף אפשרי מספר ${i + 1}`, [-4, 5], [-4, 4], [{ f, from }], false)),
      hints: [R`היכן $x+2=1$?`], solution: [R`הגרף זז $2$ שמאלה: האסימפטוטה ב־$x=-2$ והחיתוך עם ציר $x$ ב־$x=-1$. זה גרף 4.`] },
  ] },
  { id: 'exp-log-126', topic, lesson: L3, unit: L3 + '/04-symmetry-and-absolute', level: 2, title: 'שני סוגי ערך מוחלט', figure: { ...plot('גרף עולה שחותך את ציר x פעם אחת, ומשמאל מתקרב לישר y=-2', [-2.5, 2.5], [-4, 4], [{ f: 'e^x-2', to: 1.78 }]), asymptotes: [{ y: -2 }] }, parts: [
    { prompt: R`בסרטוט הגרף של $f$. איזה מהגרפים הוא הגרף של $f(|x|)$?`, answer: pick(0, 'גרף 1', 'גרף 2', 'גרף 3', 'גרף 4'),
      optionFigures: ([['e^(abs(x))-2', -1.78, 1.78], ['abs(e^x-2)', -2.5, 1.78], ['e^(-x)-2', -1.78, 2.5], ['2-e^x', -2.5, 1.78]] as [string, number, number][]).map(([f, from, to], i) => plot(`גרף אפשרי מספר ${i + 1}`, [-2.5, 2.5], [-4, 4], [{ f, from, to }], false)),
      hints: ['הפונקציה החדשה חייבת להיות זוגית.'], solution: [R`משאירים את החלק של $x\ge0$ ומשקפים אותו שמאלה. מתקבל גרף סימטרי: גרף 1.`, R`גרף 2 הוא $|f(x)|$.`] },
  ] },
  { id: 'exp-log-127', topic, lesson: L5, unit: L5 + '/01-read-derivative', level: 3, title: 'מגרף הנגזרת לגרף הפונקציה', figure: plot("הגרף של f': שלילי משמאל לאפס, חיובי מימין לו, ומתקרב לציר x מימין", [-2, 4], [-3, 3], [{ f: '3x*e^(-x)', from: -0.55, label: "f'", labelAt: [2.6, 1.1] }]), parts: [
    { prompt: R`בסרטוט הגרף של $f'$. איזה מהגרפים יכול להיות הגרף של $f$?`, answer: pick(1, 'גרף 1', 'גרף 2', 'גרף 3', 'גרף 4'),
      optionFigures: ([['3*(1-x)*e^(-x)', -0.45], ['2-3*(x+1)*e^(-x)', -1.6], ['3*(x+1)*e^(-x)-1', -1.3], ['3x*e^(-x)', -0.55]] as [string, number][]).map(([f, from], i) => plot(`גרף אפשרי מספר ${i + 1}`, [-2, 4], [-3, 3], [{ f, from }], false)),
      hints: [R`היכן $f'$ שלילית? שם $f$ יורדת.`], solution: [R`$f'$ שלילית עבור $x\lt0$ וחיובית עבור $x>0$, ולכן ל־$f$ מינימום ב־$x=0$.`, 'רק בגרף 2 יש מינימום על ציר $y$. בגרף 3 יש שם מקסימום.'] },
  ] },
  { id: 'exp-log-q88', topic, lesson: L5, unit: L5 + '/01-read-derivative', use: 'quiz', level: 2, title: 'בחירת גרף הנגזרת', figure: plot('גרף של פונקציה עם מינימום ב-x=0', [-2.5, 2.5], [-3, 5], [{ f: 'e^x-x', to: 2 }]), parts: [
    { prompt: R`בסרטוט הגרף של $f$. איזה מהגרפים הוא הגרף של $f'$?`, answer: pick(0, 'גרף 1', 'גרף 2', 'גרף 3', 'גרף 4'),
      optionFigures: ([['e^x-1', 1.75], ['1-e^x', 1.35], ['e^x', 1.55], ['e^x+1', 1.35]] as [string, number][]).map(([f, to], i) => plot(`גרף אפשרי מספר ${i + 1}`, [-2.5, 2.5], [-3, 5], [{ f, to }], false)),
      hints: ['הנגזרת מתאפסת בנקודת המינימום.'], solution: [R`$f$ יורדת עד $x=0$ ועולה אחריו, ולכן $f'$ עוברת ב־$x=0$ משלילית לחיובית: גרף 1.`] },
  ] },

  // ---------- full questions, level 4: 01 exponential ----------
  { id: 'exp-log-128', topic, lesson: L1, unit: L1 + '/01-equations', level: 4, title: 'שני פתרונות בלי לגזור', stem: R`נתונה הפונקציה $f(x)=4^x-2^{x+3}+a$, כאשר $a$ פרמטר. הגרף חותך את ציר $y$ בנקודה $(0,5)$. את כל השאלה אפשר לפתור בלי נגזרת.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(12, '12'), hints: [R`הציבו $x=0$. שימו לב: $2^{0+3}=8$.`], solution: [R`$f(0)=1-8+a=5$, ולכן $a=12$.`] },
    { prompt: R`הגרף חותך את ציר $x$ בשתי נקודות. מצאו את שיעור ה־$x$ הגדול מביניהם.`, answer: n(log(6) / LN2, R`\frac{\ln6}{\ln2}`),
      hints: [R`$4^x=(2^x)^2$ ו־$2^{x+3}=8\cdot2^x$.`, R`הציבו $t=2^x$ ופתרו משוואה ריבועית.`], solution: [R`נסמן $t=2^x$, כאשר $t>0$. המשוואה היא $t^2-8t+12=0$.`, R`$t=2$ או $t=6$, ושניהם חיוביים.`, R`$2^x=2$ נותן $x=1$.`, R`$2^x=6$ נותן $x=\dfrac{\ln6}{\ln2}\approx2.585$, וזה הגדול.`] },
    { prompt: R`הציגו את $f$ בצורה $f(x)=(2^x-p)^2+c$, ומצאו את הערך הקטן ביותר של $f$.`, answer: n(-4, '-4'), hints: [R`השלימו לריבוע את $t^2-8t+12$.`, 'ריבוע אינו שלילי. האם הוא יכול להתאפס כאן?'], solution: [R`$t^2-8t+12=(t-4)^2-4$, ולכן $f(x)=(2^x-4)^2-4$.`, R`הריבוע אינו שלילי, ולכן $f(x)\ge-4$ לכל $x$.`, R`יש שוויון כאשר $2^x=4$, כלומר $x=2$. הערך הקטן ביותר הוא $-4$.`] },
    { prompt: R`עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ שני פתרונות שונים?`, answer: pick(1, R`$k>-4$`, R`$-4\lt k\lt12$`, R`$-4\lt k\lt5$`, R`$k>12$`),
      hints: [R`כתבו $(t-4)^2=k+4$. כמה ערכי $t$ מתקבלים?`, R`כל $t$ חיובי נותן $x$ אחד. $t$ שלילי או אפס לא נותן פתרון.`],
      solution: [R`$(t-4)^2=k+4$. כדי לקבל שני ערכי $t$ צריך $k>-4$.`, R`הערכים הם $t=4\pm\sqrt{k+4}$. הגדול תמיד חיובי.`, R`הקטן חיובי כאשר $\sqrt{k+4}\lt4$, כלומר $k\lt12$.`, R`לכן $-4\lt k\lt12$. בגרף רואים את הסיבה: משמאל הגרף מתקרב לישר $y=12$ מלמטה ולא מגיע אליו.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה, האסימפטוטה האופקית שלה ונקודת המינימום', x: [-4, 4], y: [-6, 16], curves: [{ f: '4^x-8*2^x+12', label: 'f', labelAt: [3.05, 10] }], asymptotes: [{ y: 12 }], points: [{ at: [2, -4], label: '(2,-4)', pos: 'sw' }, { at: [0, 5], label: '(0,5)', pos: 'ne' }] } },
    { prompt: R`למשוואה $f(x)=k$ יש שני פתרונות שסכומם $3$. מצאו את $k$.`, answer: n(4, '4'), hints: [R`אם $x_1+x_2=3$, מהי המכפלה $2^{x_1}\cdot2^{x_2}$?`, R`במשוואה הריבועית ב־$t$ מכפלת השורשים היא האיבר החופשי.`],
      solution: [R`$\begin{aligned}t_1t_2&= 2^{x_1}\cdot2^{x_2}\\[4pt]&= 2^{x_1+x_2}\\[4pt]&= 2^3\\[4pt]&= 8\end{aligned}$.`, R`המשוואה היא $t^2-8t+12-k=0$, ולכן $t_1t_2=12-k$.`, R`$12-k=8$, ולכן $k=4$.`, R`$4$ נמצא בתחום $-4\lt k\lt12$, ולכן אכן יש שני פתרונות.`] },
  ] },

  { id: 'exp-log-129', topic, lesson: L1, unit: L1 + '/02-derivative', level: 4, title: 'מעריכית חלקי ריבועית', stem: R`נתונה משפחת הפונקציות $f(x)=\dfrac{e^x}{x^2+a}$, כאשר $a>0$ פרמטר.`, parts: [
    { prompt: R`מהי הנגזרת של $f$?`, answer: pick(2, R`$\dfrac{e^x}{2x}$`, R`$\dfrac{e^x(x^2+2x+a)}{(x^2+a)^2}$`, R`$\dfrac{e^x(x^2-2x+a)}{(x^2+a)^2}$`, R`$\dfrac{e^x(x^2-2x+a)}{x^2+a}$`), hints: [R`כלל המנה. $e^x$ הוא גורם משותף במונה.`], solution: [R`$f'(x)=\dfrac{e^x(x^2+a)-e^x\cdot2x}{(x^2+a)^2}$.`, R`נוציא $e^x$: $f'(x)=\dfrac{e^x(x^2-2x+a)}{(x^2+a)^2}$.`] },
    { prompt: R`עבור אילו ערכי $a$ אין לפונקציה נקודות קיצון?`, answer: pick(3, R`$0\lt a\lt1$`, R`$a=1$ בלבד`, R`$a>1$ בלבד`, R`$a\ge1$`),
      hints: [R`הסימן של $f'$ הוא הסימן של $x^2-2x+a$.`, R`כתבו $\begin{aligned}&x^2-2x+a\\[4pt]&= (x-1)^2+a-1\end{aligned}$. מה קורה כש־$a=1$?`],
      solution: [R`המכנה ו־$e^x$ חיוביים, ולכן הסימן של $f'$ הוא הסימן של $(x-1)^2+a-1$.`, R`אם $a>1$, הביטוי חיובי תמיד והפונקציה עולה.`, R`אם $a=1$, הנגזרת מתאפסת ב־$x=1$ אבל לא מחליפה סימן. גם כאן אין קיצון.`, R`אם $0\lt a\lt1$, יש שני שורשים והנגזרת מחליפה סימן בשניהם.`, R`לכן אין קיצון כאשר $a\ge1$.`] },
    { prompt: R`לפונקציה יש נקודת קיצון ב־$x=\frac32$. מצאו את $a$.`, answer: n(0.75, R`\frac34`), hints: [R`הציבו $x=\frac32$ במשוואה $x^2-2x+a=0$.`], solution: [R`$\frac94-3+a=0$, ולכן $a=\frac34$. זה מתאים לתנאי $0\lt a\lt1$.`] },
    { prompt: R`הציבו $a=\frac34$. מצאו את הערך של $f$ בנקודת המקסימום.`, answer: n(sqrt(E), R`\sqrt e`), hints: [R`מהו השורש השני של $x^2-2x+\frac34$?`, 'בדקו את סימן הנגזרת לפני השורש הקטן ואחריו.'],
      solution: [R`$\begin{aligned}&x^2-2x+\frac34\\[4pt]&= \left(x-\frac12\right)\left(x-\frac32\right)\end{aligned}$.`, R`הנגזרת חיובית עד $x=\frac12$, שלילית עד $x=\frac32$ ואז שוב חיובית. לכן המקסימום הוא ב־$x=\frac12$.`, R`$f\left(\frac12\right)=\dfrac{e^{1/2}}{\frac14+\frac34}=\sqrt e\approx1.65$.`] },
    { prompt: R`כאשר $a=\frac34$, כמה פתרונות יש למשוואה $f(x)=1.6$?`, answer: n(3, '3'), hints: [R`חשבו גם את ערך המינימום $f\left(\frac32\right)$.`, R`כש־$x\to-\infty$ הפונקציה שואפת ל־$0$, וכש־$x\to\infty$ היא גדלה בלי גבול.`],
      solution: [R`$f\left(\frac32\right)=\dfrac{e^{3/2}}{\frac94+\frac34}=\dfrac{e^{3/2}}3\approx1.49$.`, R`$1.6$ נמצא בין המינימום $1.49$ למקסימום $1.65$.`, R`לפני המקסימום הפונקציה עולה מ־$0$ עד $1.65$: פתרון אחד.`, R`בין המקסימום למינימום יש עוד פתרון, ואחרי המינימום עוד אחד. בסך הכול $3$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה והישר האופקי', x: [-2, 3.2], y: [0, 3], curves: [{ f: 'e^x/(x^2+0.75)', label: 'f', labelAt: [-0.55, 1] }, { f: '1.6', color: 2, dash: true, label: 'y=1.6', labelAt: [-1.5, 1.8] }], points: [{ at: [0.5, 1.6487] }, { at: [1.5, 1.4939] }] } },
  ] },

  { id: 'exp-log-130', topic, lesson: L1, unit: L1 + '/03-tangent', level: 4, title: 'ישר אחד שמשיק לשני גרפים', stem: R`נתונה הפונקציה $f(x)=e^{ax}$, כאשר $a>0$ פרמטר. המשיק לגרף בנקודה $A$ עובר בראשית הצירים.`, parts: [
    { prompt: R`מהו שיעור ה־$x$ של $A$?`, answer: pick(1, R`$a$`, R`$\dfrac1a$`, '$1$', R`$\dfrac ea$`), hints: [R`סמנו את נקודת ההשקה ב־$t$. שיפוע המשיק הוא $f'(t)$, וגם $\dfrac{f(t)}t$.`], solution: [R`$f'(x)=a\,e^{ax}$. המשיק עובר דרך $(0,0)$ ודרך $(t,e^{at})$, ולכן $a\,e^{at}=\dfrac{e^{at}}t$.`, R`$e^{at}\neq0$, ולכן $a=\dfrac1t$ ו־$t=\dfrac1a$.`] },
    { prompt: R`משוואת המשיק היא $y=3e\,x$. מצאו את $a$.`, answer: n(3, '3'), hints: [R`השיפוע הוא $f'\left(\frac1a\right)$.`], solution: [R`$f'\left(\frac1a\right)=a\,e^{1}=ae$.`, R`$ae=3e$, ולכן $a=3$ ו־$A\left(\frac13,e\right)$.`] },
    { prompt: R`הוכיחו: $e^{3x}\ge3e\,x$ לכל $x$.`, answer: open(R`ל־$h(x)=e^{3x}-3e\,x$ יש מינימום מוחלט $h\left(\frac13\right)=0$`), hints: [R`הגדירו $h(x)=e^{3x}-3e\,x$ וחקרו אותה.`],
      solution: [R`$h'(x)=3e^{3x}-3e$. הנגזרת מתאפסת רק כאשר $3x=1$, כלומר $x=\frac13$.`, R`כאשר $x\lt\frac13$ מתקיים $h'(x)\lt0$, וכאשר $x>\frac13$ מתקיים $h'(x)>0$. לכן זהו מינימום מוחלט.`, R`$h\left(\frac13\right)=e-e=0$, ולכן $h(x)\ge0$ לכל $x$.`, 'במילים: הגרף אינו יורד מתחת למשיק.'] },
    { prompt: R`נגדיר $g(x)=-f(-x)$, כלומר $g(x)=-e^{-3x}$. הוכיחו שהישר $y=3e\,x$ משיק גם לגרף של $g$, ומצאו את נקודת ההשקה.`, answer: open(R`$B\left(-\frac13,-e\right)$`), hints: [R`מצאו היכן $g'(x)=3e$.`, 'בדקו שהנקודה שמצאתם נמצאת גם על הישר.'],
      solution: [R`$g'(x)=3e^{-3x}$. השוויון $3e^{-3x}=3e$ מתקיים כאשר $x=-\frac13$.`, R`$g\left(-\frac13\right)=-e$, וגם על הישר: $3e\cdot\left(-\frac13\right)=-e$.`, R`אותו שיפוע ואותה נקודה, ולכן הישר משיק ל־$g$ בנקודה $B\left(-\frac13,-e\right)$.`, R`הסיבה: $g$ מתקבלת מ־$f$ בשיקוף דרך הראשית, והישר עובר לעצמו בשיקוף הזה.`],
      solutionFigure: { kind: 'plot', alt: 'שני הגרפים והמשיק המשותף', x: [-1.2, 1.2], y: [-7, 7], curves: [{ f: 'e^(3*x)', label: 'f', labelAt: [0.42, 5.6] }, { f: '-e^(-3*x)', color: 2, label: 'g', labelAt: [-0.42, -5.6] }, { f: '3*e*x', color: 3, dash: true, from: -0.85, to: 0.85 }], points: [{ at: [1 / 3, E], label: 'A', pos: 'se' }, { at: [-1 / 3, -E], label: 'B', pos: 'nw' }] } },
    { prompt: R`עבור אילו ערכי $m$ הישר $y=mx$ אינו פוגש אף אחד משני הגרפים?`, answer: pick(0, R`$0\le m\lt3e$`, R`$m\lt3e$`, R`$0\lt m\le3e$`, R`$m>3e$`), hints: [R`הישר $y=mx$ עובר בראשית. סובבו אותו מהציר $y=0$ עד למשיק.`, R`מה קורה כש־$m$ שלילי?`],
      solution: [R`אם $m\lt0$, הישר יורד ו־$f$ עולה. רחוק משמאל הישר מעל $f$, ובראשית הוא מתחתיה, ולכן הם נחתכים.`, R`אם $m=0$, הישר הוא ציר $x$. $f$ חיובית ו־$g$ שלילית, ולכן אין מפגש.`, R`אם $0\lt m\lt3e$: כאשר $x>0$ מתקיים $mx\lt3e\,x\le f(x)$, וכאשר $x\le0$ מתקיים $mx\le0\lt f(x)$. אין מפגש עם $f$, ומהסימטריה גם לא עם $g$.`, R`ב־$m=3e$ יש השקה. כאשר $m>3e$, ב־$x=\frac13$ הישר מעל $f$, ולכן הוא חותך אותה.`, R`לכן $0\le m\lt3e$.`] },
  ] },

  { id: 'exp-log-131', topic, lesson: L1, unit: L1 + '/04-combined', level: 4, title: 'נקודה משותפת לכל המשפחה', stem: R`נתונה משפחת הפונקציות $f(x)=(x^2+ax+a)e^{-x}$, כאשר $a$ פרמטר.`, parts: [
    { prompt: R`כל הגרפים במשפחה עוברים באותה נקודה, לכל ערך של $a$. מצאו את שיעור ה־$y$ שלה.`, answer: n(E, 'e'), hints: [R`קבצו את האיברים עם $a$: $x^2+a(x+1)$.`, R`עבור איזה $x$ הביטוי לא תלוי ב־$a$?`], solution: [R`$x^2+ax+a=x^2+a(x+1)$. התלות ב־$a$ נעלמת כאשר $x=-1$.`, R`$f(-1)=1\cdot e^{1}=e$. הנקודה היא $(-1,e)$.`] },
    { prompt: R`הוכיחו: $f'(x)=x(2-a-x)e^{-x}$, וקבעו עבור איזה $a$ אין לפונקציה נקודת קיצון.`, answer: open(R`$a=2$`), hints: [R`כלל המכפלה, והוציאו $e^{-x}$ כגורם משותף.`, R`מתי שני האפסים של הנגזרת מתלכדים?`],
      solution: [R`$\begin{aligned}&f'(x)\\[4pt]&= (2x+a)e^{-x}\\&\quad{}-(x^2+ax+a)e^{-x}\end{aligned}$.`, R`$\begin{aligned}f'(x)&= (2x-x^2-ax)e^{-x}\\[4pt]&= x(2-a-x)e^{-x}\end{aligned}$.`, R`הנגזרת מתאפסת ב־$x=0$ וב־$x=2-a$. אם הם שונים, היא מחליפה סימן בשניהם.`, R`אם $a=2$, אז $f'(x)=-x^2e^{-x}\le0$. הנגזרת לא מחליפה סימן, ולכן אין קיצון.`] },
    { prompt: R`לפונקציה יש נקודת קיצון ב־$x=5$. מצאו את $a$.`, answer: n(-3, '-3'), hints: [R`$2-a=5$`], solution: [R`$x=5$ הוא האפס השני של הנגזרת: $2-a=5$, ולכן $a=-3$.`] },
    { prompt: R`הציבו $a=-3$. מצאו את שתי נקודות הקיצון וקבעו את סוגן. מהו ערך הפונקציה בנקודת המקסימום?`, answer: n(7 * exp(-5), R`7e^{-5}`), hints: [R`$f'(x)=x(5-x)e^{-x}$. מה הסימן בין $0$ ל־$5$?`],
      solution: [R`$f'(x)=x(5-x)e^{-x}$ חיובית רק כאשר $0\lt x\lt5$.`, R`לכן $(0,-3)$ מינימום.`, R`$\begin{aligned}f(5)&= (25-15-3)e^{-5}\\[4pt]&= 7e^{-5}\\[4pt]&\approx 0.047\end{aligned}$, ו־$(5,7e^{-5})$ מקסימום.`] },
    { prompt: R`כאשר $a=-3$, עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ בדיוק שלושה פתרונות? $M$ הוא ערך הפונקציה בנקודת המקסימום.`, answer: pick(2, R`$-3\lt k\lt M$`, R`$-3\lt k\lt0$`, R`$0\lt k\lt M$`, R`$k>M$`), hints: [R`לאן שואפת $f$ כש־$x\to\infty$? ומאיזה צד?`, 'ספרו פתרונות בכל אחד משלושת קטעי העלייה והירידה.'],
      solution: [R`כש־$x\to-\infty$: $f\to\infty$. כש־$x\to\infty$: $f\to0$, והערכים חיוביים.`, R`בקטע $x\lt0$ הפונקציה יורדת מאינסוף ל־$-3$. בקטע $(0,5)$ היא עולה מ־$-3$ ל־$7e^{-5}$. אחרי $5$ היא יורדת מ־$7e^{-5}$ לכיוון $0$ ולא מגיעה אליו.`, R`פתרון שלישי קיים רק כאשר $k$ חיובי וקטן מהמקסימום: $0\lt k\lt M$, כאשר $M=7e^{-5}$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה סביב נקודת המקסימום, בקנה מידה מוגדל בציר האנכי', x: [2.5, 14], y: [-0.06, 0.08], curves: [{ f: '(x^2-3*x-3)*e^(-x)', label: 'f', labelAt: [7.6, 0.03] }, { f: '0.025', dash: true, color: 2, label: 'y=k', labelAt: [11.5, 0.032] }], points: [{ at: [5, 7 * exp(-5)] }] } },
  ] },

  { id: 'exp-log-132', topic, lesson: L1, unit: L1 + '/04-combined', level: 4, title: 'חזקה שלישית של ביטוי מעריכי', stem: R`נתונה הפונקציה $f(x)=(e^x-a)^3$, כאשר $a>0$ פרמטר. הישר $y=-8$ הוא אסימפטוטה אופקית של הגרף.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(2, '2'), hints: [R`האסימפטוטה מתקבלת כש־$x\to-\infty$. לאן שואף $e^x$?`], solution: [R`כש־$x\to-\infty$: $e^x\to0$, ולכן $f(x)\to(-a)^3=-a^3$.`, R`$-a^3=-8$, ולכן $a=2$.`] },
    { prompt: R`הוכיחו שהנגזרת מתאפסת בנקודה אחת, ושהנקודה הזאת אינה נקודת קיצון.`, answer: open(R`$f'(x)=3e^x(e^x-2)^2\ge0$, והיא מתאפסת רק ב־$x=\ln2$`), hints: ['כלל השרשרת. מה הסימן של ריבוע?'],
      solution: [R`$f'(x)=3(e^x-2)^2\cdot e^x$.`, R`הנגזרת מתאפסת רק כאשר $e^x=2$, כלומר $x=\ln2$.`, R`משני צדי הנקודה הנגזרת חיובית, ולכן הפונקציה עולה לפניה וגם אחריה. אין שם קיצון.`] },
    { prompt: R`לגרף יש שתי נקודות פיתול. מצאו את שיעור ה־$x$ של הנקודה שבה המשיק אינו אופקי.`, answer: n(log(2 / 3), R`\ln\frac23`), hints: [R`גזרו את $3e^x(e^x-2)^2$ כמכפלה והוציאו גורמים משותפים.`],
      solution: [R`$\begin{aligned}&f''(x)\\[4pt]&= 3e^x(e^x-2)^2\\&\quad{}+3e^x\cdot2(e^x-2)e^x\end{aligned}$.`, R`$f''(x)=3e^x(e^x-2)(3e^x-2)$.`, R`האפסים הם $x=\ln2$ (שם המשיק אופקי) ו־$x=\ln\frac23\approx-0.41$. בשניהם $f''$ מחליפה סימן.`] },
    { prompt: R`הראו שיש בדיוק שלוש נקודות על הגרף שבהן שיפוע המשיק הוא $3$, ומצאו את סכום שיעורי ה־$x$ שלהן.`, answer: n(0, '0'), hints: [R`$3t(t-2)^2=3$, כאשר $t=e^x$. נסו לנחש שורש שלם.`, R`$\begin{aligned}x_1+x_2&= \ln t_1+\ln t_2\\[4pt]&= \ln(t_1t_2)\end{aligned}$`],
      solution: [R`$t(t-2)^2=1$, כלומר $t^3-4t^2+4t-1=0$.`, R`$t=1$ הוא שורש, והפירוק הוא $(t-1)(t^2-3t+1)=0$.`, R`השורשים הנוספים: $t=\dfrac{3\pm\sqrt5}2$. שניהם חיוביים ושונים מ־$1$, ולכן יש שלוש נקודות.`, R`$t=1$ נותן $x=0$. מכפלת שני השורשים האחרים היא $1$, ולכן סכום ה־$x$ שלהם הוא $\ln1=0$.`, R`הסכום כולו הוא $0$.`] },
    { prompt: R`עבור אילו ערכי $k$ יש למשוואה $|f(x)|=k$ שני פתרונות שונים?`, answer: pick(1, R`$k>0$`, R`$0\lt k\lt8$`, R`$0\lt k\le8$`, R`$k>8$`), hints: [R`הגרף של $f$ עולה מ־$-8$ (לא כולל) ועד אינסוף. שקפו את החלק השלילי.`],
      solution: [R`$f$ עולה, מתאפסת ב־$\ln2$ ומתקרבת ל־$-8$ משמאל.`, R`ב־$|f|$ החלק השמאלי יורד מ־$8$ (לא כולל) עד $0$, והחלק הימני עולה מ־$0$ לאינסוף.`, R`החלק הימני נותן פתרון אחד לכל $k>0$. החלק השמאלי נותן פתרון רק כאשר $0\lt k\lt8$.`, R`לכן שני פתרונות מתקבלים כאשר $0\lt k\lt8$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הערך המוחלט של הפונקציה והאסימפטוטה שלו', x: [-5, 2.5], y: [-1, 14], curves: [{ f: 'abs((e^x-2)^3)', label: '|f|', labelAt: [1.75, 11] }], asymptotes: [{ y: 8 }], points: [{ at: [LN2, 0] }] } },
  ] },

  // ---------- full questions, level 4: 02 logarithmic ----------
  { id: 'exp-log-133', topic, lesson: L2, unit: L2 + '/01-domain', level: 4, title: 'תחום הגדרה עם פרמטר', stem: R`נתונה הפונקציה $f(x)=\ln(x^2+ax+16)$, כאשר $a$ פרמטר.`, parts: [
    { prompt: R`עבור אילו ערכי $a$ הפונקציה מוגדרת לכל $x$?`, answer: pick(2, R`$a\lt8$`, R`$-8\le a\le8$`, R`$-8\lt a\lt8$`, R`$a>8$`), hints: [R`הפרבולה צריכה להיות כולה מעל ציר $x$. מה זה אומר על הדיסקרימיננטה?`], solution: [R`צריך $x^2+ax+16>0$ לכל $x$, כלומר אין לפרבולה נקודות משותפות עם ציר $x$.`, R`$\Delta=a^2-64\lt0$, ולכן $-8\lt a\lt8$.`, R`הקצוות אינם מתאימים: ב־$a=8$ הביטוי הוא $(x+4)^2$, והוא מתאפס ב־$x=-4$.`] },
    { prompt: R`תחום ההגדרה הוא $x\lt2$ או $x>8$. מצאו את $a$.`, answer: n(-10, '-10'), hints: [R`$2$ ו־$8$ הם שורשי הפרבולה.`], solution: [R`$\begin{aligned}&(x-2)(x-8)\\[4pt]&= x^2-10x+16\end{aligned}$, ולכן $a=-10$. האיבר החופשי אכן $16$.`] },
    { prompt: R`הציבו $a=-10$. הגרף חותך את ציר $x$ בשתי נקודות. מצאו את שיעור ה־$x$ הגדול מביניהם.`, answer: n(5 + sqrt(10), R`5+\sqrt{10}`), hints: [R`$\ln(\ldots)=0$ כאשר הביטוי שבסוגריים שווה $1$.`, 'בדקו שהפתרונות בתחום.'],
      solution: [R`$x^2-10x+16=1$, כלומר $x^2-10x+15=0$.`, R`$x=5\pm\sqrt{10}$, כלומר בערך $1.84$ ו־$8.16$. שניהם בתחום.`, R`הגדול הוא $5+\sqrt{10}$.`] },
    { prompt: R`הוכיחו שהישר $x=5$ הוא ציר סימטריה של הגרף.`, answer: open(R`$f(5+t)=\ln(t^2-9)=f(5-t)$`), hints: [R`השוו בין $f(5+t)$ ל־$f(5-t)$.`, R`כתבו $\begin{aligned}&x^2-10x+16\\[4pt]&= (x-5)^2-9\end{aligned}$.`],
      solution: [R`$\begin{aligned}&x^2-10x+16\\[4pt]&= (x-5)^2-9\end{aligned}$.`, R`$f(5+t)=\ln(t^2-9)$ וגם $\begin{aligned}f(5-t)&= \ln\left((-t)^2-9\right)\\[4pt]&= \ln(t^2-9)\end{aligned}$.`, R`גם התחום סימטרי סביב $5$: הוא $|x-5|>3$. לכן $x=5$ הוא ציר סימטריה, אף שאין על הגרף נקודה עם $x=5$.`],
      solutionFigure: { kind: 'plot', alt: 'שני ענפי הגרף, האסימפטוטות האנכיות וציר הסימטריה', x: [-4, 14], y: [-4, 5], curves: [{ f: 'ln(x^2-10*x+16)', to: 1.998 }, { f: 'ln(x^2-10*x+16)', from: 8.002, label: 'f', labelAt: [12, 4.3] }], asymptotes: [{ x: 2 }, { x: 8 }], segments: [{ from: [5, -4], to: [5, 5], color: 3, dash: true, label: 'x=5' }], points: [{ at: [5 - sqrt(10), 0] }, { at: [5 + sqrt(10), 0] }] } },
    { prompt: R`נתונה גם הפונקציה $g(x)=\ln(x-2)+\ln(x-8)$. פתרו את המשוואה $g(x)=\ln9$, והסבירו למה למשוואה $f(x)=\ln9$ יש פתרון נוסף.`, answer: n(5 + 3 * sqrt(2), R`5+3\sqrt2`), hints: [R`מהו התחום של $g$? שני הלוגריתמים צריכים להיות מוגדרים.`, R`$x^2-10x+7=0$`],
      solution: [R`בשני המקרים מתקבל $x^2-10x+16=9$, כלומר $x^2-10x+7=0$.`, R`$x=5\pm\sqrt{18}=5\pm3\sqrt2$, כלומר בערך $0.76$ ו־$9.24$.`, R`התחום של $f$ כולל את שניהם: שני פתרונות.`, R`$g$ מוגדרת רק כאשר $x>8$, ולכן רק $x=5+3\sqrt2$ מתאים: פתרון אחד.`, R`השוויון $\ln(uv)=\ln u+\ln v$ נכון רק כאשר $u$ ו־$v$ חיוביים.`] },
  ] },

  { id: 'exp-log-134', topic, lesson: L2, unit: L2 + '/02-rules-and-equations', level: 4, title: 'מכפלה של שני לוגריתמים', stem: R`נתונה הפונקציה $f(x)=\ln x\cdot\ln\dfrac ax$, כאשר $a>1$ פרמטר. הגרף עובר בנקודה $(e,3)$. את כל השאלה אפשר לפתור בלי נגזרת.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(exp(4), 'e^4'), hints: [R`$\ln\dfrac ae=\ln a-1$`], solution: [R`$f(e)=1\cdot(\ln a-1)=3$.`, R`$\ln a=4$, ולכן $a=e^4$.`] },
    { prompt: R`הוכיחו שהערך הגדול ביותר של $f$ הוא $4$, ומצאו היכן הוא מתקבל.`, answer: open(R`$f(x)=4-(\ln x-2)^2$, מקסימום ב־$x=e^2$`), hints: [R`הציבו $t=\ln x$. מתקבלת פרבולה.`, 'השלימו לריבוע.'],
      solution: [R`נסמן $t=\ln x$. אז $\ln\dfrac{e^4}x=4-t$ ולכן $f(x)=t(4-t)$.`, R`$t(4-t)=4-(t-2)^2\le4$.`, R`שוויון מתקבל כאשר $t=2$, כלומר $x=e^2$.`] },
    { prompt: R`מצאו את הפתרון הגדול של המשוואה $f(x)=-5$.`, answer: n(exp(5), 'e^5'), hints: [R`$t^2-4t-5=0$`], solution: [R`$4t-t^2=-5$, כלומר $t^2-4t-5=0$ ו־$(t-5)(t+1)=0$.`, R`$t=5$ נותן $x=e^5$, ו־$t=-1$ נותן $x=\dfrac1e$.`, R`הגדול הוא $e^5\approx148.4$.`] },
    { prompt: R`הוכיחו: $f(x)=f\left(\dfrac ax\right)$ לכל $x>0$, עבור ה־$a$ שמצאתם. מה מכפלת שני הפתרונות של $f(x)=k$, כאשר $k\lt4$?`, answer: n(exp(4), 'e^4'), hints: [R`הציבו $\dfrac ax$ במקום $x$ בכל אחד מהגורמים.`],
      solution: [R`$f\left(\dfrac{e^4}x\right)=\ln\dfrac{e^4}x\cdot\ln\left(e^4\cdot\dfrac x{e^4}\right)$.`, R`הגורם השני הוא $\ln x$, ולכן קיבלנו בדיוק את $f(x)$.`, R`לכן אם $x_1$ פתרון, גם $\dfrac{e^4}{x_1}$ פתרון. כאשר $k\lt4$ הפתרונות שונים, כי הם שווים רק ב־$x=e^2$.`, R`המכפלה היא $x_1\cdot\dfrac{e^4}{x_1}=e^4$, והיא לא תלויה ב־$k$.`, R`בדיקה: $e^5\cdot\dfrac1e=e^4$.`] },
    { prompt: R`לאילו ערכי $x$ מתקיים $f(x)>3$?`, answer: pick(3, R`$1\lt x\lt3$`, R`$x>e^3$`, R`$x\lt e\quad\text{או}\quad x>e^3$`, R`$e\lt x\lt e^3$`), hints: [R`$4-(t-2)^2>3$`, R`$\ln x$ עולה, ולכן אפשר לעבור מ־$t$ ל־$x$ בלי להפוך את הסימן.`],
      solution: [R`$(t-2)^2\lt1$, כלומר $1\lt t\lt3$.`, R`$1\lt\ln x\lt3$, ולכן $e\lt x\lt e^3$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה והישר בגובה 3', x: [0, 60], y: [-3, 5], curves: [{ f: 'ln(x)*(4-ln(x))', from: 0.4, label: 'f', labelAt: [40, 1.9] }, { f: '3', color: 2, dash: true, label: 'y=3', labelAt: [50, 3.4] }], points: [{ at: [E, 3] }, { at: [exp(2), 4] }, { at: [exp(3), 3] }] } },
  ] },

  { id: 'exp-log-135', topic, lesson: L2, unit: L2 + '/03-derivative', level: 4, title: 'כל שיפוע מופיע פעם אחת', stem: R`נתונה הפונקציה $f(x)=4\ln x-x^2+ax$, כאשר $a$ פרמטר. לפונקציה יש נקודת קיצון ב־$x=4$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(7, '7'), hints: [R`$f'(4)=0$`], solution: [R`$f'(x)=\dfrac4x-2x+a$.`, R`$f'(4)=1-8+a=0$, ולכן $a=7$.`] },
    { prompt: R`מצאו את תחומי העלייה והירידה. מהו הערך של $f$ בנקודת הקיצון?`, answer: n(8 * LN2 + 12, R`8\ln2+12`), hints: [R`הביאו את $f'$ למכנה משותף ופרקו את המונה.`, 'זכרו את תחום ההגדרה.'],
      solution: [R`$\begin{aligned}f'(x)&= \dfrac{-2x^2+7x+4}x\\[4pt]&= \dfrac{-(2x+1)(x-4)}x\end{aligned}$.`, R`$x=-\frac12$ אינו בתחום $x>0$, ולכן יש נקודת קיצון אחת.`, R`הפונקציה עולה כאשר $0\lt x\lt4$ ויורדת כאשר $x>4$. ב־$x=4$ יש מקסימום.`, R`$\begin{aligned}f(4)&= 4\ln4-16+28\\[4pt]&= 8\ln2+12\\[4pt]&\approx 17.55\end{aligned}$.`] },
    { prompt: R`הוכיחו שלכל מספר $m$ יש בדיוק נקודה אחת על הגרף שבה שיפוע המשיק הוא $m$.`, answer: open(R`$f'$ יורדת בכל התחום ומקבלת את כל הערכים מ־$\infty$ עד $-\infty$`), hints: [R`חקרו את $f'$: האם היא עולה או יורדת? מה קורה לה בקצות התחום?`],
      solution: [R`$f''(x)=-\dfrac4{x^2}-2\lt0$ לכל $x>0$, ולכן $f'$ יורדת בכל התחום.`, R`כש־$x\to0^+$: $f'(x)\to\infty$. כש־$x\to\infty$: $f'(x)\to-\infty$.`, R`$f'$ רציפה, ולכן היא מקבלת כל ערך $m$. היא יורדת, ולכן היא מקבלת אותו פעם אחת בלבד.`] },
    { prompt: R`משיק לגרף מקביל לישר $y=7x$. באיזו נקודה הוא חותך את ציר $y$? מצאו את שיעור ה־$y$.`, answer: n(2 * LN2 - 2, R`2\ln2-2`), hints: [R`$\dfrac4x-2x+7=7$`, R`$4\ln\sqrt2=2\ln2$`],
      solution: [R`$\dfrac4x=2x$, ולכן $x^2=2$ ו־$x=\sqrt2$ (רק החיובי בתחום).`, R`$\begin{aligned}f(\sqrt2)&= 4\ln\sqrt2-2+7\sqrt2\\[4pt]&= 2\ln2-2+7\sqrt2\end{aligned}$.`, R`המשיק: $\begin{aligned}&y\\[4pt]&= 7(x-\sqrt2)\\&\quad{}+2\ln2-2+7\sqrt2\\[4pt]&= 7x+2\ln2-2\end{aligned}$.`, R`החיתוך עם ציר $y$ הוא $2\ln2-2\approx-0.61$.`] },
    { prompt: R`העזרו במשיק מהסעיף הקודם, ומצאו מספר $c$ כך ש־$4\ln x\le x^2+c$ לכל $x>0$, עם שוויון בנקודה אחת. נמקו.`, answer: open(R`$c=2\ln2-2$, כי הגרף קעור כלפי מטה ואינו עולה מעל המשיק`), hints: [R`לאיזה צד של המשיק נמצא גרף שקעור כלפי מטה?`, R`כתבו אי־שוויון בין $f(x)$ לבין המשיק, ובודדו את $4\ln x$.`],
      solution: [R`$f''\lt0$ בכל התחום, ולכן הגרף נמצא מתחת לכל משיק שלו, פרט לנקודת ההשקה.`, R`$\begin{aligned}&4\ln x-x^2+7x\\[4pt]&\le 7x+2\ln2-2\end{aligned}$.`, R`נחסר $7x$ ונעביר את $x^2$: $4\ln x\le x^2+2\ln2-2$. שוויון מתקיים רק ב־$x=\sqrt2$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה והמשיק שלה', x: [0, 7.5], y: [-6, 24], curves: [{ f: '4*ln(x)-x^2+7*x', from: 0.1, label: 'f', labelAt: [5.6, 13] }, { f: '7*x+2*ln(2)-2', color: 2, dash: true, to: 3.5 }], points: [{ at: [sqrt(2), 2 * LN2 - 2 + 7 * sqrt(2)] }, { at: [4, 8 * LN2 + 12] }] } },
  ] },

  { id: 'exp-log-136', topic, lesson: L2, unit: L2 + '/04-combined', level: 4, title: 'גרף שמתקרב לגרף אחר', stem: R`נתונה הפונקציה $f(x)=\ln\left(x+\dfrac ax\right)$ בתחום $x>0$, כאשר $a>0$ פרמטר. לפונקציה יש נקודת קיצון ב־$x=3$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(9, '9'), hints: [R`כתבו $x+\dfrac ax=\dfrac{x^2+a}x$ והשתמשו בחוקי הלוגריתמים לפני הגזירה.`], solution: [R`$f(x)=\ln(x^2+a)-\ln x$.`, R`$\begin{aligned}f'(x)&= \dfrac{2x}{x^2+a}-\dfrac1x\\[4pt]&= \dfrac{x^2-a}{x(x^2+a)}\end{aligned}$.`, R`$f'(3)=0$, ולכן $a=9$.`] },
    { prompt: R`קבעו את סוג הקיצון. מהו הערך של $f$ שם?`, answer: n(log(6), R`\ln6`), hints: [R`הסימן של $f'$ הוא הסימן של $x^2-9$.`], solution: [R`כאשר $0\lt x\lt3$ הנגזרת שלילית, וכאשר $x>3$ היא חיובית. לכן זהו מינימום, והוא גם מוחלט.`, R`$f(3)=\ln(3+3)=\ln6\approx1.79$.`] },
    { prompt: R`הוכיחו: $f(x)=f\left(\dfrac ax\right)$, עבור ה־$a$ שמצאתם. מה מכפלת שני הפתרונות של $f(x)=k$, כאשר $k$ גדול מערך המינימום?`, answer: n(9, '9'), hints: [R`מה קורה לסכום $x+\dfrac ax$ כשמחליפים את $x$ ב־$\dfrac ax$?`],
      solution: [R`$a=9$: $\dfrac9x+\dfrac9{9/x}=\dfrac9x+x$. שני המחוברים רק התחלפו, ולכן $f\left(\dfrac9x\right)=f(x)$.`, R`כאשר $k>\ln6$ יש שני פתרונות, אחד מכל צד של $3$. אם אחד הוא $x_1$, השני הוא $\dfrac9{x_1}$.`, R`המכפלה היא $9$. לדוגמה, $f(x)=\ln10$ מתקיים עבור $x=1$ ו־$x=9$.`] },
    { prompt: R`הוכיחו שהגרף של $f$ נמצא תמיד מעל הגרף של $y=\ln x$, ושההפרש ביניהם שואף ל־$0$ כש־$x\to\infty$.`, answer: open(R`$f(x)-\ln x=\ln\left(1+\dfrac9{x^2}\right)>0$`), hints: [R`$\ln u-\ln v=\ln\dfrac uv$`],
      solution: [R`$\begin{aligned}f(x)-\ln x&= \ln\dfrac{x+\frac9x}x\\[4pt]&= \ln\left(1+\dfrac9{x^2}\right)\end{aligned}$.`, R`$1+\dfrac9{x^2}>1$, ולכן ההפרש חיובי והגרף של $f$ מעל.`, R`כש־$x\to\infty$: $\dfrac9{x^2}\to0$ וההפרש שואף ל־$\ln1=0$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה וגרף הלוגריתם', x: [0, 14], y: [-2, 5], curves: [{ f: 'ln(x+9/x)', from: 0.06, label: 'f', labelAt: [1.6, 3] }, { f: 'ln(x)', from: 0.13, color: 2, label: 'ln x', labelAt: [2.2, 0.2] }], points: [{ at: [3, log(6)] }] } },
    { prompt: R`מצאו את הערך $x_0$ כך שלכל $x>x_0$ ההפרש קטן מ־$\ln1.01$, ולכל $x\lt x_0$ הוא גדול מ־$\ln1.01$.`, answer: n(30, '30'), hints: [R`$1+\dfrac9{x^2}\lt1.01$`], solution: [R`$\ln$ עולה, ולכן ההפרש קטן מ־$\ln1.01$ בדיוק כאשר $\dfrac9{x^2}\lt0.01$.`, R`$x^2>900$, ולכן $x>30$ ו־$x_0=30$.`] },
  ] },

  { id: 'exp-log-137', topic, lesson: L2, unit: L2 + '/04-combined', level: 4, title: 'לוגריתם ופרבולה שמשיקים', stem: R`נתונות הפונקציות $f(x)=\ln x$ ו־$g(x)=ax^2$, כאשר $a>0$ פרמטר. לשני הגרפים יש נקודה משותפת $P$, ובה יש להם אותו משיק.`, parts: [
    { prompt: R`מצאו את שיעור ה־$x$ של $P$.`, answer: n(sqrt(E), R`\sqrt e`), hints: [R`כתבו שתי משוואות: ערכים שווים ושיפועים שווים.`, R`מהמשוואה של השיפועים חלצו את $ax^2$.`], solution: [R`שיפועים שווים: $\dfrac1x=2ax$, ולכן $ax^2=\dfrac12$.`, R`ערכים שווים: $\ln x=ax^2=\dfrac12$, ולכן $x=e^{1/2}=\sqrt e$.`] },
    { prompt: R`מצאו את $a$.`, answer: n(1 / (2 * E), R`\frac1{2e}`), hints: [R`הציבו $x^2=e$ ב־$ax^2=\frac12$.`], solution: [R`$a\cdot e=\dfrac12$, ולכן $a=\dfrac1{2e}\approx0.184$.`] },
    { prompt: R`המשיק המשותף חותך את ציר $y$ בנקודה $(0,b)$. מצאו את $b$.`, answer: n(-0.5, R`-\frac12`), hints: [R`$P\left(\sqrt e,\frac12\right)$ והשיפוע הוא $\dfrac1{\sqrt e}$.`], solution: [R`$\begin{aligned}y&= \dfrac1{\sqrt e}(x-\sqrt e)+\dfrac12\\[4pt]&= \dfrac x{\sqrt e}-\dfrac12\end{aligned}$.`, R`לכן $b=-\dfrac12$.`] },
    { prompt: R`הוכיחו: $\ln x\le ax^2$ לכל $x>0$, עבור ה־$a$ שמצאתם.`, answer: open(R`ל־$h(x)=ax^2-\ln x$ יש מינימום מוחלט $h(\sqrt e)=0$`), hints: [R`חקרו את ההפרש בין שתי הפונקציות.`],
      solution: [R`נגדיר $h(x)=\dfrac{x^2}{2e}-\ln x$. אז $h'(x)=\dfrac xe-\dfrac1x=\dfrac{x^2-e}{ex}$.`, R`הנגזרת שלילית כאשר $0\lt x\lt\sqrt e$ וחיובית כאשר $x>\sqrt e$, ולכן $x=\sqrt e$ מינימום מוחלט.`, R`$h(\sqrt e)=\dfrac12-\dfrac12=0$, ולכן $h(x)\ge0$ לכל $x>0$.`] },
    { prompt: R`נסמן ב־$a_0$ את הערך שמצאתם. כעת $a$ יכול להיות כל מספר חיובי. עבור אילו ערכי $a$ הגרפים נחתכים בשתי נקודות שונות?`, answer: pick(0, R`$0\lt a\lt a_0$`, R`$a>a_0$`, R`$0\lt a\lt2a_0$`, R`$a\neq a_0$`), hints: [R`כתבו $a=\dfrac{\ln x}{x^2}$ וחקרו את אגף ימין.`],
      solution: [R`המשוואה $\ln x=ax^2$ שקולה ל־$a=\dfrac{\ln x}{x^2}$. נסמן $q(x)=\dfrac{\ln x}{x^2}$.`, R`$q'(x)=\dfrac{1-2\ln x}{x^3}$. לכן $q$ עולה עד $x=\sqrt e$ ואז יורדת, והמקסימום הוא $\dfrac1{2e}$.`, R`$q\to-\infty$ כש־$x\to0^+$, ו־$q\to0^+$ כש־$x\to\infty$.`, R`המקסימום הוא בדיוק $a_0$, ולכן שני פתרונות מתקבלים כאשר $0\lt a\lt a_0$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הלוגריתם ושלוש פרבולות עם פרמטרים שונים', x: [0, 5], y: [-1.5, 2.5], curves: [{ f: 'ln(x)', from: 0.1, label: 'ln x', labelAt: [4.4, 1.2] }, { f: 'x^2/(2*e)', color: 2, label: 'a=1/(2e)', labelAt: [3.95, 2.2] }, { f: 'x^2/e^2', color: 3, dash: true }, { f: '0.4*x^2', color: 4, dash: true }], points: [{ at: [sqrt(E), 0.5], label: 'P', pos: 'se' }] } },
    { prompt: R`כאשר $a=\dfrac1{e^2}$, אחד מפתרונות המשוואה $f(x)=g(x)$ הוא מספר פשוט. מצאו אותו, וקבעו אם הוא הפתרון הגדול או הקטן.`, answer: n(E, 'e'), hints: [R`נסו $x=e$.`, R`השוו ל־$\sqrt e$, מקום המקסימום של $\dfrac{\ln x}{x^2}$.`],
      solution: [R`$\ln e=1$ ו־$\dfrac{e^2}{e^2}=1$, ולכן $x=e$ פתרון.`, R`$\dfrac1{e^2}\approx0.135\lt\dfrac1{2e}$, ולכן יש שני פתרונות, אחד מכל צד של $\sqrt e$.`, R`$e>\sqrt e$, ולכן זהו הפתרון הגדול.`] },
  ] },

  // ---------- full questions, level 4: 03 investigation ----------
  { id: 'exp-log-138', topic, lesson: L3, unit: L3 + '/06-reciprocal', level: 4, title: 'ההופכית משתנה עם הפרמטר', stem: R`נתונה הפונקציה $f(x)=e^x-ax$, כאשר $a>0$ פרמטר. נגדיר גם $g(x)=\dfrac1{f(x)}$.`, parts: [
    { prompt: R`מהו הערך הקטן ביותר של $f$?`, answer: pick(1, R`$a-\ln a$`, R`$a(1-\ln a)$`, R`$1-\ln a$`, R`$\ln a$`), hints: [R`מצאו היכן $f'(x)=0$. התשובה תלויה ב־$a$.`], solution: [R`$f'(x)=e^x-a$, והיא מתאפסת ב־$x=\ln a$.`, R`לפני הנקודה הנגזרת שלילית ואחריה חיובית, ולכן זהו מינימום מוחלט.`, R`$\begin{aligned}f(\ln a)&= a-a\ln a\\[4pt]&= a(1-\ln a)\end{aligned}$.`] },
    { prompt: R`עבור אילו ערכי $a$ הפונקציה $g$ מוגדרת לכל $x$?`, answer: pick(3, R`$a>e$`, R`$0\lt a\le e$`, R`$0\lt a\lt1$`, R`$0\lt a\lt e$`), hints: [R`$g$ לא מוגדרת במקום שבו $f$ מתאפסת. מתי המינימום של $f$ חיובי?`],
      solution: [R`כש־$x\to\pm\infty$ מתקיים $f(x)\to\infty$. לכן ל־$f$ אין אפסים בדיוק כאשר המינימום חיובי.`, R`$a(1-\ln a)>0$ כאשר $\ln a\lt1$, כלומר $0\lt a\lt e$.`, R`כאשר $a=e$ המינימום הוא $0$, ו־$g$ לא מוגדרת בנקודה אחת.`] },
    { prompt: R`הציבו $a=2$. מצאו את הערך הגדול ביותר של $g$.`, answer: n(1 / (2 - 2 * LN2), R`\frac1{2-2\ln2}`), hints: [R`כאשר $f$ חיובית, $g$ גדולה במקום שבו $f$ קטנה.`], solution: [R`$2\lt e$, ולכן $f$ חיובית לכל $x$. המינימום שלה הוא $f(\ln2)=2-2\ln2$.`, R`לכן המקסימום של $g$ הוא $\dfrac1{2-2\ln2}\approx1.63$, והוא מתקבל ב־$x=\ln2$.`] },
    { prompt: R`כאשר $a=2$, כמה פתרונות יש למשוואה $g(x)=1$?`, answer: n(2, '2'), hints: [R`לאן שואפת $g$ בשני הצדדים?`, R`פתרון אחד קל לנחש: $e^x-2x=1$.`],
      solution: [R`$f\to\infty$ בשני הצדדים, ולכן $g\to0$ בשניהם.`, R`$g$ עולה מ־$0$ עד $1.63$ ואז יורדת לכיוון $0$. הישר $y=1$ חותך אותה פעם אחת בכל צד של המקסימום: $2$ פתרונות.`, R`אחד מהם הוא $x=0$. השני גדול מ־$\ln2$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה ההופכית והישר בגובה 1', x: [-4, 4], y: [-0.3, 2], curves: [{ f: '1/(e^x-2*x)', label: 'g', labelAt: [1.9, 0.75] }, { f: '1', color: 2, dash: true, label: 'y=1', labelAt: [-3, 1.1] }], points: [{ at: [LN2, 1 / (2 - 2 * LN2)] }, { at: [0, 1] }] } },
    { prompt: R`כעת $a=e$. איזה מהגרפים הוא הגרף של $g$?`, answer: pick(2, 'גרף 1', 'גרף 2', 'גרף 3', 'גרף 4'), hints: [R`היכן $f$ מתאפסת? האם היא מחליפה שם סימן?`],
      optionFigures: ([
        [['1/(e^x-e)', -3, 0.9], ['1/(e^x-e)', 1.1, 4]],
        [['e^x-e*x', -1.7, 2.7]],
        [['1/(e^x-e*x)', -3, 0.62], ['1/(e^x-e*x)', 1.33, 4]],
        [['1/(e*x-e^x)', -3, 0.62], ['1/(e*x-e^x)', 1.33, 4]],
      ] as [string, number, number][][]).map((c, i) => plot(`גרף אפשרי מספר ${i + 1}`, [-3, 4], [-5, 5], c.map(([f, from, to]) => ({ f, from, to })), false)),
      solution: [R`כאשר $a=e$ המינימום הוא $f(1)=e-e=0$. לכן $f(1)=0$, ובכל $x$ אחר $f(x)>0$.`, R`ל־$g$ יש אסימפטוטה אנכית $x=1$, ומשני צדיה $g\to+\infty$, כי $f$ לא מחליפה סימן.`, R`$g$ חיובית בכל התחום ושואפת ל־$0$ בשני הצדדים. זה גרף 3.`] },
  ] },

  { id: 'exp-log-139', topic, lesson: L3, unit: L3 + '/07-log-in-denominator', level: 4, title: 'שני אפסים במכנה', stem: R`נתונה הפונקציה $f(x)=\dfrac1{\ln^2x-a\ln x}$, כאשר $a>0$ פרמטר. לפונקציה יש נקודת קיצון ב־$x=e$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(2, '2'), hints: [R`הנגזרת של $\dfrac1{u(x)}$ היא $-\dfrac{u'(x)}{u^2(x)}$. מתי היא מתאפסת?`], solution: [R`נסמן $u(x)=\ln^2x-a\ln x$. אז $u'(x)=\dfrac{2\ln x-a}x$.`, R`$f'(x)=-\dfrac{u'(x)}{u^2(x)}$, והיא מתאפסת כאשר $2\ln x=a$.`, R`ב־$x=e$: $2=a$.`] },
    { prompt: R`מהו תחום ההגדרה?`, answer: pick(3, R`$x>0$`, R`$x>0,\quad x\neq1$`, R`$x\neq0,\quad x\neq a$`, R`$x>0,\quad x\neq1,\quad x\neq e^a$`), hints: [R`$\ln x(\ln x-a)\neq0$`], solution: [R`הלוגריתם דורש $x>0$.`, R`המכנה הוא $\ln x(\ln x-2)$. הוא מתאפס כאשר $\ln x=0$ או $\ln x=2$, כלומר $x=1$ או $x=e^2=e^a$.`] },
    { prompt: R`חקרו את התנהגות הפונקציה ליד $x=0$, ליד שתי הנקודות שבהן המכנה מתאפס וכש־$x\to\infty$. לאיזה ערך היא שואפת כש־$x\to0^+$?`, answer: n(0, '0'), hints: [R`בדקו את סימן המכנה בכל קטע.`],
      solution: [R`כש־$x\to0^+$: $\ln x\to-\infty$, המכנה שואף ל־$+\infty$ ולכן $f\to0$. הגרף מתקרב לראשית, אבל לא מגיע אליה.`, R`המכנה חיובי כאשר $x\lt1$, שלילי כאשר $1\lt x\lt e^2$ וחיובי כאשר $x>e^2$.`, R`לכן ב־$x=1$: משמאל $f\to+\infty$ ומימין $f\to-\infty$.`, R`ב־$x=e^2$: משמאל $f\to-\infty$ ומימין $f\to+\infty$.`, R`כש־$x\to\infty$: $f\to0$, ולכן $y=0$ אסימפטוטה אופקית.`] },
    { prompt: R`קבעו את סוג נקודת הקיצון ומצאו את ערך הפונקציה בה.`, answer: n(-1, '-1'), hints: [R`$f'(x)=\dfrac{2(1-\ln x)}{x(\ln^2x-2\ln x)^2}$`], solution: [R`הסימן של $f'$ הוא הסימן של $1-\ln x$: חיובי לפני $x=e$ ושלילי אחריו. לכן זהו מקסימום.`, R`$f(e)=\dfrac1{1-2}=-1$.`, 'זהו מקסימום מקומי בלבד. בענפים האחרים הפונקציה חיובית.'] },
    { prompt: R`נסמן ב־$M$ את ערך הפונקציה בנקודת הקיצון. עבור אילו ערכי $k$ אין למשוואה $f(x)=k$ פתרון?`, answer: pick(0, R`$M\lt k\le0$`, R`$M\le k\le0$`, R`$k\lt M$`, R`$M\lt k\lt0$`), hints: ['אילו ערכים מתקבלים בכל אחד משלושת הענפים?'],
      solution: [R`בענף האמצעי הפונקציה עולה מ־$-\infty$ ל־$-1$ ויורדת חזרה: כל הערכים $k\le-1$.`, R`בכל אחד משני הענפים האחרים מתקבלים כל הערכים $k>0$. הערך $0$ לא מתקבל, כי המונה הוא $1$.`, R`נשארו הערכים $-1\lt k\le0$, כלומר $M\lt k\le0$.`],
      solutionFigure: { kind: 'plot', alt: 'שלושת ענפי הגרף והאסימפטוטות האנכיות', x: [0, 14], y: [-5, 5], curves: [{ f: '1/(ln(x)^2-2*ln(x))', from: 0.001, to: 0.92 }, { f: '1/(ln(x)^2-2*ln(x))', from: 1.1, to: 6.7 }, { f: '1/(ln(x)^2-2*ln(x))', from: 8.1, label: 'f', labelAt: [10.5, 2.2] }], asymptotes: [{ x: 1 }, { x: exp(2) }], points: [{ at: [E, -1] }] } },
    { prompt: R`מצאו את הפתרון הגדול של $f(x)=\dfrac13$.`, answer: n(exp(3), 'e^3'), hints: [R`$\ln^2x-2\ln x=3$`], solution: [R`$t=\ln x$: $t^2-2t-3=0$, כלומר $(t-3)(t+1)=0$.`, R`$x=e^3$ או $x=\dfrac1e$, אחד בכל ענף חיובי. הגדול הוא $e^3\approx20.1$.`] },
  ] },

  { id: 'exp-log-140', topic, lesson: L3, unit: L3 + '/04-symmetry-and-absolute', level: 4, title: 'זוגית עם לוגריתם וערך מוחלט', stem: R`נתונה הפונקציה $f(x)=x^2-a\ln(x^2)$, כאשר $a>0$ פרמטר. לפונקציה יש נקודת קיצון ב־$x=2$.`, parts: [
    { prompt: R`מצאו את תחום ההגדרה והוכיחו שהפונקציה זוגית.`, answer: open(R`$x\neq0$; $\;f(-x)=x^2-a\ln(x^2)=f(x)$`), hints: [R`מתי $x^2>0$?`], solution: [R`$x^2>0$ לכל $x\neq0$, ולכן התחום הוא $x\neq0$, והוא סימטרי.`, R`$\begin{aligned}&f(-x)\\[4pt]&= (-x)^2-a\ln\left((-x)^2\right)\\[4pt]&= x^2-a\ln(x^2)\\[4pt]&= f(x)\end{aligned}$.`] },
    { prompt: R`מצאו את $a$.`, answer: n(4, '4'), hints: [R`$\left(\ln(x^2)\right)'=\dfrac{2x}{x^2}=\dfrac2x$, גם כאשר $x$ שלילי.`], solution: [R`$f'(x)=2x-\dfrac{2a}x$.`, R`$f'(2)=4-a=0$, ולכן $a=4$.`] },
    { prompt: R`מהו הערך הקטן ביותר של $f$?`, answer: n(4 - 8 * LN2, R`4-8\ln2`), hints: [R`חקרו רק את $x>0$, והשתמשו בסימטריה.`],
      solution: [R`כאשר $x>0$: $f'(x)=\dfrac{2(x^2-4)}x$, שלילית עד $x=2$ וחיובית אחריו. לכן יש שם מינימום.`, R`$\begin{aligned}f(2)&= 4-4\ln4\\[4pt]&= 4-8\ln2\\[4pt]&\approx -1.55\end{aligned}$.`, R`מהסימטריה גם ב־$x=-2$ יש מינימום עם אותו ערך. זה הערך הקטן ביותר.`] },
    { prompt: R`כמה פתרונות יש למשוואה $f(x)=0$?`, answer: n(4, '4'), hints: [R`מה קורה ל־$f$ כש־$x\to0$ וכש־$x\to\infty$?`], solution: [R`כש־$x\to0^+$: $\ln(x^2)\to-\infty$, ולכן $f\to+\infty$. גם כש־$x\to\infty$: $f\to\infty$.`, R`המינימום $4-8\ln2$ שלילי. לכן בצד $x>0$ יש פתרון אחד לפני $2$ ואחד אחריו.`, R`מהסימטריה יש עוד שניים בצד השלילי, ובסך הכול $4$.`] },
    { prompt: R`נתבונן במשוואה $|f(x)|=k$, כאשר $k>0$. עבור איזה $k$ יש לה בדיוק $6$ פתרונות?`, answer: n(8 * LN2 - 4, R`8\ln2-4`), hints: [R`$|f(x)|=k$ פירושו $f(x)=k$ או $f(x)=-k$. ספרו כל אחת בנפרד.`, R`מתי הישר $y=-k$ פוגש את הגרף רק בנקודות המינימום?`],
      solution: [R`ל־$f(x)=k$ יש תמיד $4$ פתרונות כאשר $k>0$.`, R`כדי להגיע ל־$6$ צריך בדיוק $2$ פתרונות של $f(x)=-k$.`, R`זה קורה רק כאשר $-k$ הוא ערך המינימום: $-k=4-8\ln2$, ולכן $k=8\ln2-4\approx1.55$.`, R`אם $k$ קטן יותר יש $8$ פתרונות, ואם הוא גדול יותר יש $4$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הערך המוחלט של הפונקציה והישר האופקי', x: [-4, 4], y: [-1, 6], curves: [{ f: 'abs(x^2-4*ln(x^2))', to: -0.4, label: '|f|', labelAt: [-1.05, 3.6] }, { f: 'abs(x^2-4*ln(x^2))', from: 0.4 }, { f: '8*ln(2)-4', color: 2, dash: true, label: 'y=k', labelAt: [3.4, 1.8] }], points: [{ at: [2, 8 * LN2 - 4] }, { at: [-2, 8 * LN2 - 4] }] } },
  ] },

  { id: 'exp-log-141', topic, lesson: L3, unit: L3 + '/05-transformations', level: 4, title: 'מגרף אחד למשפחה שלמה', stem: R`נתונה הפונקציה $f(x)=x\,e^{1-x}$. הפונקציה $g$ מתקבלת ממנה במתיחה ובהזזה: $g(x)=a\,f(x-b)+c$, כאשר $a>0$. נקודת המקסימום של $g$ היא $(3,5)$, והאסימפטוטה האופקית שלה היא $y=2$.`, parts: [
    { prompt: R`חקרו את $f$: קיצון, פיתול והתנהגות בקצוות. מהו שיעור ה־$y$ של נקודת הפיתול?`, answer: n(2 / E, R`\frac2e`), hints: [R`$f'(x)=(1-x)e^{1-x}$. גזרו שוב.`],
      solution: [R`$f'(x)=(1-x)e^{1-x}$. חיובית לפני $1$ ושלילית אחריו: מקסימום $(1,1)$.`, R`$f''(x)=(x-2)e^{1-x}$. מחליפה סימן ב־$x=2$: פיתול $\left(2,\frac2e\right)$.`, R`כש־$x\to-\infty$: $f\to-\infty$. כש־$x\to\infty$: $f\to0^+$, ולכן $y=0$ אסימפטוטה מימין.`] },
    { prompt: R`מצאו את $c$ ואת $b$. מהו $b+c$?`, answer: n(4, '4'), hints: [R`מתיחה אנכית לא מזיזה את האסימפטוטה $y=0$.`, R`המקסימום של $f$ הוא ב־$x=1$. לאן הוא זז?`], solution: [R`האסימפטוטה $y=0$ עוברת ל־$y=c$, ולכן $c=2$.`, R`המקסימום עובר מ־$x=1$ ל־$x=1+b=3$, ולכן $b=2$.`, R`$b+c=4$.`] },
    { prompt: R`מצאו את $a$.`, answer: n(3, '3'), hints: [R`$g(3)=a\,f(1)+c$`], solution: [R`$g(3)=a\cdot1+2=5$, ולכן $a=3$.`, R`לכן $g(x)=3(x-2)e^{3-x}+2$.`] },
    { prompt: R`מצאו את שיעור ה־$y$ של נקודת הפיתול של $g$, בלי לגזור את $g$.`, answer: n(2 + 6 / E, R`2+\frac6e`), hints: [R`העבירו את הנקודה $\left(2,\frac2e\right)$ באותן פעולות.`], solution: [R`הזזה ומתיחה חיובית שומרות על כיוון הקעירות, ולכן פיתול עובר לפיתול.`, R`$x=2+2=4$, ו־$y=3\cdot\dfrac2e+2=2+\dfrac6e\approx4.21$.`] },
    { prompt: R`עבור אילו ערכי $k$ יש למשוואה $g(x)=k$ שני פתרונות?`, answer: pick(1, R`$0\lt k\lt5$`, R`$2\lt k\lt5$`, R`$2\le k\lt5$`, R`$k\lt5$`), hints: [R`לאילו $k$ יש שני פתרונות ל־$f(x)=k$? העבירו את הקטע.`],
      solution: [R`למשוואה $f(x)=k$ יש שני פתרונות כאשר $0\lt k\lt1$: אחד בעלייה ואחד בירידה.`, R`הקטע $(0,1)$ עובר ל־$(3\cdot0+2,\,3\cdot1+2)=(2,5)$.`, R`ב־$k=2$ יש פתרון אחד בלבד, $x=2$, כי מימין הגרף רק מתקרב לישר $y=2$.`],
      solutionFigure: { kind: 'plot', alt: 'שני הגרפים, לפני ההזזה והמתיחה ואחריהן', x: [-1, 9], y: [-3, 6], curves: [{ f: 'x*e^(1-x)', color: 2, label: 'f', labelAt: [1.5, 1.4] }, { f: '3*(x-2)*e^(3-x)+2', label: 'g', labelAt: [4.8, 4.2] }], asymptotes: [{ y: 2 }], points: [{ at: [1, 1], color: 2 }, { at: [3, 5], label: '(3,5)' }, { at: [4, 2 + 6 / E] }] } },
    { prompt: R`כמה פתרונות יש למשוואה $f(|x|)=\frac12$?`, answer: n(4, '4'), hints: [R`הגרף של $f(|x|)$ הוא החלק של $f$ שמימין לציר $y$, יחד עם השיקוף שלו.`], solution: [R`כאשר $x\ge0$ פותרים $f(x)=\frac12$. הערך $\frac12$ בין $0$ ל־$1$, ושני הפתרונות חיוביים.`, R`השיקוף בציר $y$ מוסיף שני פתרונות שליליים. בסך הכול $4$.`] },
  ] },

  { id: 'exp-log-142', topic, lesson: L3, unit: L3 + '/08-combined', level: 4, title: 'חקירה מלאה עם שתי פונקציות מורכבות', stem: R`נתונה הפונקציה $f(x)=\dfrac{e^{ax}}{x-1}$, כאשר $a>0$ פרמטר. לפונקציה יש נקודת קיצון ב־$x=\frac32$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(2, '2'), hints: [R`כלל המנה, והוציאו $e^{ax}$ מהמונה.`], solution: [R`$f'(x)=\dfrac{e^{ax}\left(a(x-1)-1\right)}{(x-1)^2}$.`, R`ב־$x=\frac32$: $\dfrac a2-1=0$, ולכן $a=2$.`] },
    { prompt: R`מצאו את האסימפטוטות, את תחומי העלייה והירידה ואת סוג הקיצון. מהו הערך בנקודת הקיצון?`, answer: n(2 * exp(3), '2e^3'), hints: [R`$f'(x)=\dfrac{e^{2x}(2x-3)}{(x-1)^2}$`, R`האסימפטוטה האופקית קיימת רק בצד אחד.`],
      solution: [R`$x=1$ אסימפטוטה אנכית: משמאל $f\to-\infty$ ומימין $f\to+\infty$.`, R`כש־$x\to-\infty$: $f\to0^-$, ולכן $y=0$ אסימפטוטה משמאל. כש־$x\to\infty$: $f\to\infty$.`, R`הפונקציה יורדת כאשר $x\lt1$ וכאשר $1\lt x\lt\frac32$, ועולה כאשר $x>\frac32$. לכן זהו מינימום.`, R`$f\left(\frac32\right)=\dfrac{e^3}{1/2}=2e^3\approx40.2$.`] },
    { prompt: R`נסמן ב־$m$ את ערך הפונקציה בנקודת הקיצון. עבור אילו ערכי $k$ אין למשוואה $f(x)=k$ פתרון?`, answer: pick(2, R`$k\lt m$`, R`$0\lt k\lt m$`, R`$0\le k\lt m$`, R`$0\le k\le m$`), hints: [R`אילו ערכים מקבלת $f$ משמאל ל־$1$, ואילו מימין?`],
      solution: [R`משמאל ל־$1$ הפונקציה יורדת מ־$0$ (לא כולל) ל־$-\infty$: כל הערכים $k\lt0$.`, R`מימין ל־$1$ מתקבלים כל הערכים $k\ge2e^3$.`, R`לכן אין פתרון כאשר $0\le k\lt2e^3$, כלומר $0\le k\lt m$.`],
      solutionFigure: { kind: 'plot', alt: 'שני ענפי הגרף והאסימפטוטה האנכית', x: [-2, 3], y: [-60, 120], curves: [{ f: 'e^(2*x)/(x-1)', to: 0.93 }, { f: 'e^(2*x)/(x-1)', from: 1.05, label: 'f', labelAt: [2.55, 95] }], asymptotes: [{ x: 1 }], points: [{ at: [1.5, 2 * exp(3)] }, { at: [0, -1] }] } },
    { prompt: R`עבור ה־$a$ שמצאתם, הוכיחו שלמשוואה $e^{ax}=1-x$ יש פתרון אחד בלבד, ומצאו אותו.`, answer: n(0, '0'), hints: [R`חלקו ב־$x-1$. איזו משוואה מתקבלת עם $f$?`],
      solution: [R`$x=1$ אינו פתרון, ולכן מותר לחלק ב־$x-1$: $\dfrac{e^{2x}}{x-1}=-1$, כלומר $f(x)=-1$.`, R`ערכים שליליים מתקבלים רק כאשר $x\lt1$, ושם $f$ יורדת. לכן יש פתרון אחד בלבד.`, R`$f(0)=\dfrac1{-1}=-1$, ולכן הפתרון הוא $x=0$.`] },
    { prompt: R`נגדיר $g(x)=\ln f(x)$. מצאו את תחום ההגדרה של $g$ ואת הערך הקטן ביותר שלה.`, answer: n(3 + LN2, R`3+\ln2`), hints: [R`$\ln$ מוגדר רק במקום שבו $f$ חיובית. $\ln$ עולה, ולכן הוא שומר על מקום הקיצון.`], solution: [R`$f(x)>0$ רק כאשר $x>1$. זה התחום של $g$.`, R`$\ln$ פונקציה עולה, ולכן המינימום של $g$ הוא באותו $x=\frac32$.`, R`$\begin{aligned}g\left(\frac32\right)&= \ln(2e^3)\\[4pt]&= 3+\ln2\\[4pt]&\approx 3.69\end{aligned}$.`] },
    { prompt: R`נגדיר $h(x)=\dfrac1{f(x)}$. מהי הטענה הנכונה?`, answer: pick(3, R`ל־$h$ יש אסימפטוטה אנכית $x=1$`, R`ל־$h$ יש מינימום ב־$x=\frac32$`, R`$h$ חיובית בכל תחום ההגדרה`, R`ל־$h$ יש חור ב־$(1,0)$ ומקסימום ב־$x=\frac32$`), hints: [R`כאשר $f\to\pm\infty$, לאן שואפת $\dfrac1f$?`],
      solution: [R`$h(x)=(x-1)e^{-2x}$, אבל רק במקום שבו $f$ מוגדרת, כלומר $x\neq1$.`, R`כש־$x\to1$ מתקיים $h\to0$, ולכן יש חור ב־$(1,0)$ ולא אסימפטוטה.`, R`ליד $x=\frac32$ הפונקציה $f$ חיובית ויש לה מינימום, ולכן ל־$h$ יש שם מקסימום, $\dfrac1{2e^3}$.`, R`כאשר $x\lt1$ הפונקציה $h$ שלילית.`] },
  ] },

  // ---------- full questions, level 4: 04 integrals ----------
  { id: 'exp-log-143', topic, lesson: L4, unit: L4 + '/03-area', level: 4, title: 'שטח שנחצה בדיוק באמצע', stem: R`נתונות הפונקציות $f(x)=e^x$ ו־$g(x)=a-4e^{-x}$, כאשר $a$ פרמטר. הגרפים נחתכים בנקודה שעל ציר $y$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(5, '5'), hints: [R`$f(0)=g(0)$`], solution: [R`$f(0)=1$ ו־$g(0)=a-4$.`, R`$a-4=1$, ולכן $a=5$.`] },
    { prompt: R`מצאו את שיעור ה־$x$ של נקודת החיתוך השנייה.`, answer: n(log(4), R`\ln4`), hints: [R`כפלו את המשוואה ב־$e^x$ והציבו $t=e^x$.`], solution: [R`$e^x=5-4e^{-x}$. נכפול ב־$e^x$: $t^2-5t+4=0$.`, R`$t=1$ נותן $x=0$, ו־$t=4$ נותן $x=\ln4\approx1.386$.`] },
    { prompt: R`חשבו את השטח הכלוא בין הגרפים.`, answer: n(5 * log(4) - 6, R`5\ln4-6`), hints: [R`מי למעלה בין שתי הנקודות? בדקו ב־$x=\ln2$.`, R`קדומה של $-4e^{-x}$ היא $4e^{-x}$.`],
      solution: [R`ב־$x=\ln2$: $f=2$ ו־$g=5-2=3$, ולכן $g$ למעלה.`, R`$S=\displaystyle\int_0^{\ln4}\left(5-4e^{-x}-e^x\right)dx$.`, R`הקדומה היא $H(x)=5x+4e^{-x}-e^x$.`, R`$H(\ln4)=5\ln4+1-4$ ו־$H(0)=4-1=3$.`, R`$\begin{aligned}S&= 5\ln4-3-3\\[4pt]&= 5\ln4-6\\[4pt]&\approx 0.93\end{aligned}$.`],
      solutionFigure: { kind: 'plot', alt: 'שני הגרפים והשטח ביניהם', x: [-0.5, 2], y: [-1, 6], curves: [{ f: 'e^x', label: 'f', labelAt: [1.62, 5.6] }, { f: '5-4*e^(-x)', color: 2, label: 'g', labelAt: [1.75, 3.9] }], areas: [{ f: '5-4*e^(-x)', g: 'e^x', a: 0, b: log(4) }], points: [{ at: [0, 1] }, { at: [log(4), 4] }] } },
    { prompt: R`הוכיחו שהישר $x=\ln2$ מחלק את השטח לשני חלקים שווים.`, answer: open(R`השטח מ־$0$ עד $\ln2$ הוא $5\ln2-3$, בדיוק חצי מ־$5\ln4-6$`), hints: [R`חשבו רק את החלק השמאלי. זכרו: $\ln4=2\ln2$.`],
      solution: [R`$\begin{aligned}H(\ln2)&= 5\ln2+2-2\\[4pt]&= 5\ln2\end{aligned}$.`, R`השטח השמאלי: $H(\ln2)-H(0)=5\ln2-3$.`, R`השטח כולו: $\begin{aligned}5\ln4-6&= 10\ln2-6\\[4pt]&= 2(5\ln2-3)\end{aligned}$.`, 'לכן החלק השמאלי הוא בדיוק חצי, וגם החלק הימני.'] },
    { prompt: R`כעת $a$ יכול להיות כל מספר. עבור איזה $a$ יש לגרפים בדיוק נקודה משותפת אחת?`, answer: n(4, '4'), hints: [R`$t^2-at+4=0$. מתי יש פתרון חיובי אחד?`], solution: [R`$t^2-at+4=0$, כאשר $t=e^x>0$.`, R`מכפלת השורשים היא $4$, ולכן אם יש שורשים, לשניהם אותו סימן.`, R`נקודה אחת מתקבלת כאשר $\Delta=a^2-16=0$ והשורש חיובי: $a=4$, $t=2$ ו־$x=\ln2$.`, R`$a=-4$ נותן $t=-2$, ולכן אינו מתאים.`] },
  ] },

  { id: 'exp-log-144', topic, lesson: L4, unit: L4 + '/04-given-primitive', level: 4, title: 'השטח שלא עובר את השטח האמצעי', stem: R`נתונה הפונקציה $f(x)=(x^2-1)e^{-x}$. לפונקציה $F(x)=(ax^2+bx+c)e^{-x}$ מתקיים $F'(x)=f(x)$ לכל $x$.`, parts: [
    { prompt: R`מהי $F$?`, answer: pick(2, R`$(x+1)^2e^{-x}$`, R`$-(x-1)^2e^{-x}$`, R`$-(x+1)^2e^{-x}$`, R`$-(x^2-1)e^{-x}$`), hints: [R`גזרו את $F$ והשוו מקדמים של $x^2$, של $x$ ושל המספר החופשי.`],
      solution: [R`$F'(x)=q(x)e^{-x}$, כאשר $\begin{aligned}&q(x)\\[4pt]&= -ax^2+(2a-b)x+b-c\end{aligned}$.`, R`מקדם $x^2$: $-a=1$, ולכן $a=-1$.`, R`מקדם $x$: $2a-b=0$, ולכן $b=-2$.`, R`מספר חופשי: $b-c=-1$, ולכן $c=-1$.`, R`$\begin{aligned}F(x)&= -(x^2+2x+1)e^{-x}\\[4pt]&= -(x+1)^2e^{-x}\end{aligned}$.`] },
    { prompt: R`חשבו את השטח המוגבל על ידי הגרף של $f$ וציר $x$, בין שתי נקודות החיתוך שלהם.`, answer: n(4 / E, R`\frac4e`), hints: [R`הנקודות הן $x=\pm1$. מה הסימן של $f$ ביניהן?`], solution: [R`בין $-1$ ל־$1$ מתקיים $x^2-1\lt0$, ולכן הגרף מתחת לציר.`, R`$F(1)=-\dfrac4e$ ו־$F(-1)=0$.`, R`השטח הוא $-\left(F(1)-F(-1)\right)=\dfrac4e\approx1.47$.`] },
    { prompt: R`הוכיחו: $\displaystyle\int_{-1}^tf(x)\,dx\lt0$ לכל $t>-1$.`, answer: open(R`האינטגרל הוא $-(t+1)^2e^{-t}\lt0$`), hints: [R`חשבו את האינטגרל עם $F$. מהו $F(-1)$?`], solution: [R`$\begin{aligned}\displaystyle\int_{-1}^tf(x)\,dx&= F(t)-F(-1)\\[4pt]&= -(t+1)^2e^{-t}\end{aligned}$.`, R`כאשר $t\gt-1$ הריבוע חיובי וגם $e^{-t}$ חיובי, ולכן התוצאה שלילית.`] },
    { prompt: R`הסיקו: לכל $t>1$, השטח שבין הגרף לציר $x$ מ־$x=1$ עד $x=t$ קטן מהשטח שמצאתם בסעיף ב.`, answer: open(R`השטח הימני הוא $\dfrac4e-(t+1)^2e^{-t}\lt\dfrac4e$`), hints: [R`האינטגרל מ־$-1$ עד $t$ הוא השטח שמעל הציר פחות השטח שמתחתיו.`],
      solution: [R`כאשר $x>1$ הפונקציה חיובית. נסמן את השטח הימני ב־$T$.`, R`$\displaystyle\int_{-1}^tf(x)\,dx=-\dfrac4e+T$.`, R`לפי הסעיף הקודם האינטגרל שלילי, ולכן $T\lt\dfrac4e$.`, R`כש־$t$ גדל, $(t+1)^2e^{-t}\to0$. השטח הימני מתקרב ל־$\dfrac4e$, אבל לא מגיע אליו.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה והשטחים משני צדי נקודת החיתוך הימנית', x: [-1.5, 7], y: [-1.3, 1.3], curves: [{ f: '(x^2-1)*e^(-x)', label: 'f', labelAt: [3.4, 0.55] }], areas: [{ f: '(x^2-1)*e^(-x)', a: -1, b: 1, color: 2 }, { f: '(x^2-1)*e^(-x)', a: 1, b: 6 }] } },
    { prompt: R`חשבו: $\displaystyle\int_0^3f(x)\,dx$. מה משמעות הסימן של התוצאה?`, answer: n(1 - 16 * exp(-3), R`1-16e^{-3}`), hints: [R`$F(3)-F(0)$`, R`השוו בין השטח מ־$0$ עד $1$ לבין השטח מ־$1$ עד $3$.`], solution: [R`$F(3)=-16e^{-3}$ ו־$F(0)=-1$.`, R`$\begin{aligned}F(3)-F(0)&= 1-16e^{-3}\\[4pt]&\approx 0.20\end{aligned}$.`, R`התוצאה חיובית, ולכן השטח שמעל הציר, מ־$1$ עד $3$, גדול מהשטח שמתחת לציר, מ־$0$ עד $1$.`] },
  ] },

  { id: 'exp-log-145', topic, lesson: L4, unit: L4 + '/05-without-computing', level: 4, title: 'אינטגרל שאין לו קדומה פשוטה', stem: R`נתונה הפונקציה $f(x)=e^{-x^2}$. אי אפשר לכתוב לה קדומה בעזרת הפונקציות שלמדנו. נסמן $S=\displaystyle\int_0^1e^{-x^2}dx$, ונביע דרכו אינטגרלים אחרים.`, parts: [
    { prompt: R`חקרו את $f$: סימן, זוגיות וקיצון. הביעו באמצעות $S$ את השטח הכלוא בין הגרף, הישר $y=1$ והישרים $x=-1$ ו־$x=1$.`, answer: pick(1, R`$2-S$`, R`$2-2S$`, R`$1-S$`, R`$2S-1$`), hints: [R`הישר $y=1$ עובר דרך המקסימום של $f$.`, 'הפונקציה זוגית. מה זה אומר על שני הצדדים?'],
      solution: [R`$f$ חיובית, זוגית, ו־$f'(x)=-2x\,e^{-x^2}$. לכן $(0,1)$ מקסימום מוחלט.`, R`השטח מתחת לגרף מ־$-1$ עד $1$ הוא $2S$, מסימטריה.`, R`הגרף מתחת לישר $y=1$. שטח המלבן הוא $2\cdot1=2$, ולכן השטח המבוקש הוא $2-2S$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה, הישר בגובה 1 והשטח ביניהם', x: [-2.2, 2.2], y: [-0.2, 1.4], curves: [{ f: 'e^(-x^2)', label: 'f', labelAt: [1.35, 0.35] }, { f: '1', color: 2, dash: true, label: 'y=1', labelAt: [1.7, 1.12] }], areas: [{ f: '1', g: 'e^(-x^2)', a: -1, b: 1, color: 2 }] } },
    { prompt: R`הביעו באמצעות $S$: $\displaystyle\int_1^2e^{2x-x^2}dx$.`, answer: pick(3, R`$S$`, R`$2S$`, R`$\dfrac Se$`, R`$e\,S$`), hints: [R`השלימו לריבוע: $2x-x^2=1-(x-1)^2$.`, R`איזו הזזה מעבירה את הקטע $[1,2]$ ל־$[0,1]$?`],
      solution: [R`$\begin{aligned}e^{2x-x^2}&= e^{1-(x-1)^2}\\[4pt]&= e\cdot f(x-1)\end{aligned}$.`, R`הגרף של $f(x-1)$ הוא הגרף של $f$ בהזזה של $1$ ימינה. לכן השטח מתחתיו מ־$1$ עד $2$ הוא $S$.`, R`הגורם $e$ מותח את הגובה, ולכן התוצאה $e\,S$.`] },
    { prompt: R`הביעו באמצעות $S$: $\displaystyle\int_0^{1/2}e^{-4x^2}dx$.`, answer: pick(0, R`$\dfrac S2$`, '$S$', '$2S$', R`$\dfrac S4$`), hints: [R`$e^{-4x^2}=f(2x)$. אם $F'=f$, מהי הנגזרת של $F(2x)$?`],
      solution: [R`$4x^2=(2x)^2$, ולכן $e^{-4x^2}=f(2x)$.`, R`אם $F$ קדומה של $f$, אז $\left(\dfrac12F(2x)\right)'=f(2x)$.`, R`האינטגרל הוא $\dfrac12\left(F(1)-F(0)\right)=\dfrac S2$.`, R`בציור: הגרף התכווץ פי $2$ לרוחב, והגובה לא השתנה.`] },
    { prompt: R`הוכיחו: $1-\dfrac1e\lt S\lt1$.`, answer: open(R`בקטע $(0,1)$ מתקיים $e^{-x}\lt e^{-x^2}\lt1$`), hints: [R`מה גדול יותר בקטע $(0,1)$: $x$ או $x^2$?`, R`את $\displaystyle\int_0^1e^{-x}dx$ אפשר לחשב.`],
      solution: [R`בקטע $(0,1)$ מתקיים $0\lt x^2\lt x$, ולכן $-x\lt-x^2\lt0$.`, R`$e^x$ עולה, ולכן $e^{-x}\lt e^{-x^2}\lt1$.`, R`נבצע אינטגרל מ־$0$ עד $1$ על שלושת הגרפים: השטחים מסודרים באותו סדר.`, R`$\displaystyle\int_0^1e^{-x}dx=1-\dfrac1e$ ו־$\displaystyle\int_0^11\,dx=1$, ולכן $1-\dfrac1e\lt S\lt1$.`] },
    { prompt: R`גזרו את $x\,e^{-x^2}$, והביעו באמצעות $S$ את $\displaystyle\int_0^12x^2e^{-x^2}dx$.`, answer: pick(2, R`$S$`, R`$\dfrac1e-S$`, R`$S-\dfrac1e$`, R`$1-S$`), hints: [R`$\begin{aligned}&\left(x\,e^{-x^2}\right)'\\[4pt]&= e^{-x^2}-2x^2e^{-x^2}\end{aligned}$`, R`בצעו אינטגרל מ־$0$ עד $1$ על שני האגפים.`],
      solution: [R`כלל המכפלה: $\begin{aligned}&\left(x\,e^{-x^2}\right)'\\[4pt]&= e^{-x^2}-2x^2e^{-x^2}\end{aligned}$.`, R`אינטגרל של נגזרת הוא הפרש הערכים: $\Big[x\,e^{-x^2}\Big]_0^1=\dfrac1e$.`, R`לכן $\dfrac1e=S-\displaystyle\int_0^12x^2e^{-x^2}dx$.`, R`האינטגרל המבוקש הוא $S-\dfrac1e$. הוא חיובי, כי $S>1-\dfrac1e>\dfrac1e$.`] },
  ] },

  { id: 'exp-log-146', topic, lesson: L4, unit: L4 + '/02-inner-derivative', level: 4, title: 'היפרבולה דרך נקודת המקסימום', stem: R`נתונות הפונקציות $f(x)=\dfrac{\ln^2x}x$ ו־$g(x)=\dfrac kx$, כאשר $k>0$ פרמטר. שתיהן בתחום $x>0$.`, parts: [
    { prompt: R`לפונקציה $f$ יש מינימום ומקסימום. מצאו את שיעור ה־$x$ של נקודת המקסימום.`, answer: n(exp(2), 'e^2'), hints: [R`במונה של הנגזרת אפשר להוציא $\ln x$ כגורם משותף.`], solution: [R`$\begin{aligned}f'(x)&= \dfrac{2\ln x-\ln^2x}{x^2}\\[4pt]&= \dfrac{\ln x(2-\ln x)}{x^2}\end{aligned}$.`, R`הנגזרת חיובית רק כאשר $0\lt\ln x\lt2$, כלומר $1\lt x\lt e^2$.`, R`לכן $(1,0)$ מינימום ו־$\left(e^2,\dfrac4{e^2}\right)$ מקסימום.`] },
    { prompt: R`הגרף של $g$ עובר בנקודת המקסימום של $f$. מצאו את $k$.`, answer: n(4, '4'), hints: [R`$\dfrac k{e^2}=\dfrac4{e^2}$`], solution: [R`$g(e^2)=\dfrac k{e^2}$ צריך להיות שווה ל־$f(e^2)=\dfrac4{e^2}$.`, R`לכן $k=4$.`] },
    { prompt: R`הציבו $k=4$. לגרפים יש נקודת חיתוך נוספת. מצאו את שיעור ה־$x$ שלה.`, answer: n(exp(-2), 'e^{-2}'), hints: [R`$\ln^2x=4$`], solution: [R`$\dfrac{\ln^2x}x=\dfrac4x$ שקול ל־$\ln^2x=4$, כלומר $\ln x=\pm2$.`, R`הנקודה הנוספת היא $x=e^{-2}\approx0.135$.`] },
    { prompt: R`חשבו את השטח הכלוא בין הגרפים.`, answer: n(32 / 3, R`\frac{32}{3}`), hints: [R`$\dfrac{\ln^2x}x=u^2\cdot u'$, כאשר $u=\ln x$.`, R`בין הנקודות $\ln^2x\lt4$.`],
      solution: [R`בין הנקודות $\ln^2x\lt4$, ולכן $g$ למעלה.`, R`קדומה של $\dfrac4x$ היא $4\ln x$. קדומה של $\ln^2x\cdot\dfrac1x$ היא $\dfrac{\ln^3x}3$.`, R`$H(x)=4\ln x-\dfrac{\ln^3x}3$.`, R`$H(e^2)=8-\dfrac83=\dfrac{16}3$ ו־$H(e^{-2})=-\dfrac{16}3$.`, R`השטח הוא $\dfrac{16}3+\dfrac{16}3=\dfrac{32}3\approx10.67$.`],
      solutionFigure: { kind: 'plot', alt: 'שני הגרפים והשטח ביניהם', x: [0, 9], y: [-1, 8], curves: [{ f: 'ln(x)^2/x', from: 0.06, label: 'f', labelAt: [3.2, 0.85] }, { f: '4/x', from: 0.3, color: 2, label: 'g', labelAt: [1.3, 4.2] }], areas: [{ f: '4/x', g: 'ln(x)^2/x', a: 0.1353353, b: 7.3890561 }], points: [{ at: [exp(2), 4 * exp(-2)] }, { at: [1, 0] }] } },
    { prompt: R`השטח בין הגרף של $f$ לציר $x$, מ־$x=\dfrac1t$ עד $x=t$, הוא $18$ ($t>1$). מצאו את $t$.`, answer: n(exp(3), 'e^3'), hints: [R`$\ln\dfrac1t=-\ln t$`], solution: [R`$f\ge0$, ולכן השטח הוא $\Big[\dfrac{\ln^3x}3\Big]_{1/t}^t$.`, R`$\dfrac{\ln^3t}3-\dfrac{(-\ln t)^3}3=\dfrac{2\ln^3t}3$.`, R`$\dfrac{2\ln^3t}3=18$, ולכן $\ln^3t=27$, $\ln t=3$ ו־$t=e^3$.`] },
  ] },

  { id: 'exp-log-147', topic, lesson: L4, unit: L4 + '/06-combined', level: 4, title: 'פונקציה שמקיימת קשר עם הנגזרת שלה', stem: R`נתונה הפונקציה $f(x)=\dfrac{e^x-a\,e^{-x}}{e^x+a\,e^{-x}}$, כאשר $a>0$ פרמטר. הגרף חותך את ציר $x$ בנקודה $(\ln2,0)$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(4, '4'), hints: [R`$e^{\ln2}=2$ ו־$e^{-\ln2}=\frac12$.`], solution: [R`המונה מתאפס: $2-\dfrac a2=0$, ולכן $a=4$.`] },
    { prompt: R`הוכיחו: $f'(x)=1-f^2(x)$, והסיקו שהפונקציה עולה בכל תחום הגדרתה.`, answer: open(R`$f'(x)=\dfrac{16}{(e^x+4e^{-x})^2}>0$`), hints: [R`סמנו $u=e^x+4e^{-x}$ ו־$v=e^x-4e^{-x}$. מהן $u'$ ו־$v'$?`],
      solution: [R`נסמן $u=e^x+4e^{-x}$ ו־$v=e^x-4e^{-x}$. אז $u'=v$ ו־$v'=u$.`, R`$f=\dfrac vu$, ולכן $f'=\dfrac{u\cdot u-v\cdot v}{u^2}$.`, R`זה שווה ל־$1-\dfrac{v^2}{u^2}=1-f^2$.`, R`$u^2-v^2=4\cdot e^x\cdot4e^{-x}=16$, ולכן $f'=\dfrac{16}{u^2}>0$ לכל $x$.`] },
    { prompt: R`חשבו את השטח המוגבל על ידי הגרף של $f$, ציר $x$ וציר $y$.`, answer: n(log(5 / 4), R`\ln\frac54`), hints: [R`המונה הוא הנגזרת של המכנה.`, R`מה הסימן של $f$ בין $0$ ל־$\ln2$?`],
      solution: [R`$f=\dfrac{u'}u$, ולכן $\ln(e^x+4e^{-x})$ קדומה של $f$.`, R`$f$ עולה ומתאפסת ב־$\ln2$, ולכן היא שלילית בקטע $(0,\ln2)$.`, R`$u(0)=5$ ו־$u(\ln2)=2+2=4$.`, R`השטח הוא $-(\ln4-\ln5)=\ln\dfrac54\approx0.22$.`] },
    { prompt: R`חשבו: $\displaystyle\int_0^{\ln2}f^2(x)\,dx$.`, answer: n(LN2 - 0.6, R`\ln2-\frac35`), hints: [R`לפי סעיף ב: $f^2=1-f'$.`], solution: [R`$f^2(x)=1-f'(x)$, ולכן קדומה שלה היא $x-f(x)$.`, R`$f(0)=\dfrac{1-4}{1+4}=-\dfrac35$ ו־$f(\ln2)=0$.`, R`$\begin{aligned}&(\ln2-0)-\left(0+\dfrac35\right)\\[4pt]&= \ln2-\dfrac35\\[4pt]&\approx 0.093\end{aligned}$.`] },
    { prompt: R`השטח הכלוא בין הגרף של $f$, האסימפטוטה $y=1$ והישרים $x=\ln2$ ו־$x=t$ הוא $\ln\frac85$, כאשר $t>\ln2$. מצאו את $t$.`, answer: n(log(4), R`\ln4`), hints: [R`$\begin{aligned}&\displaystyle\int_{\ln2}^t(1-f(x))\,dx\\[4pt]&= \Big[x-\ln u(x)\Big]_{\ln2}^t\end{aligned}$`, R`כתבו $t=\ln e^t$ ואחדו ללוגריתם אחד.`],
      solution: [R`קדומה של $1-f$: $x-\ln u(x)=\ln\dfrac{e^x}{u(x)}$.`, R`$\dfrac{e^x}{e^x+4e^{-x}}=\dfrac1{1+4e^{-2x}}$. ב־$x=\ln2$ מתקבל $\dfrac12$.`, R`השטח הוא $\begin{aligned}&\ln\dfrac1{1+4e^{-2t}}-\ln\dfrac12\\[4pt]&= \ln\dfrac2{1+4e^{-2t}}\end{aligned}$.`, R`$\dfrac2{1+4e^{-2t}}=\dfrac85$, ולכן $4e^{-2t}=\dfrac14$.`, R`$e^{2t}=16$, ולכן $t=\ln4\approx1.386$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה, האסימפטוטות שלה והשטח עד האסימפטוטה העליונה', x: [-2, 3.5], y: [-1.4, 1.4], curves: [{ f: '(e^x-4*e^(-x))/(e^x+4*e^(-x))', label: 'f', labelAt: [-0.35, -0.6] }], asymptotes: [{ y: 1 }, { y: -1 }], areas: [{ f: '1', g: '(e^x-4*e^(-x))/(e^x+4*e^(-x))', a: LN2, b: log(4) }], points: [{ at: [LN2, 0] }] } },
  ] },

  // ---------- full questions, level 4: 05 derivative graphs ----------
  { id: 'exp-log-148', topic, lesson: L5, unit: L5 + '/01-read-derivative', level: 4, title: 'הנגזרת נוגעת בציר', stem: R`הפונקציה $f$ מוגדרת וגזירה לכל $x$, ונגזרתה $f'(x)=x^2(x+a)e^x$, כאשר $a>0$ פרמטר. בציור נתון הגרף של $f'$. לפונקציה $f$ יש נקודת קיצון אחת בלבד, ב־$x=-2$.`,
    figure: plot('גרף הנגזרת: חותך את ציר x פעם אחת ונוגע בו פעם נוספת, בראשית', [-9, 1], [-1.2, 1.6], [{ f: 'x^2*(x+2)*e^x', label: "f'", labelAt: [-6.5, -0.7] }], false), parts: [
    { prompt: R`מצאו את $a$ וקבעו את סוג הקיצון.`, answer: n(2, '2'), hints: [R`בנקודת קיצון $f'(x)=0$.`, R`$x^2e^x\ge0$. איזה גורם קובע את הסימן?`], solution: [R`$f'(-2)=4(a-2)e^{-2}=0$, ולכן $a=2$.`, R`הסימן של $f'$ הוא הסימן של $x+2$: שלילי לפני $-2$ וחיובי אחריו. לכן זהו מינימום.`] },
    { prompt: R`$f'(0)=0$. הסבירו למה $x=0$ אינה נקודת קיצון, ומה קורה שם לגרף של $f$.`, answer: open(R`$f'$ חיובית משני צדי $0$: יש שם פיתול עם משיק אופקי`), hints: [R`הסתכלו על $f'$ מימין ל־$0$ ומשמאלו.`],
      solution: [R`ליד $x=0$ מתקיים $x+2>0$ ו־$x^2\ge0$, ולכן $f'$ חיובית משני הצדדים.`, R`$f$ עולה לפני $0$ וגם אחריו. אין שם קיצון.`, R`ל־$f'$ יש ב־$0$ מינימום מקומי, והיא עוברת שם מירידה לעלייה. לכן ל־$f$ יש פיתול, והמשיק בו אופקי.`] },
    { prompt: R`ל־$f$ יש שלוש נקודות פיתול. מצאו את שיעור ה־$x$ של השמאלית ביותר.`, answer: n(-4, '-4'), hints: [R`גזרו את $(x^3+2x^2)e^x$.`, R`$\begin{aligned}&x^2+5x+4\\[4pt]&= (x+1)(x+4)\end{aligned}$`],
      solution: [R`$f'(x)=(x^3+2x^2)e^x$.`, R`$\begin{aligned}&f''(x)\\[4pt]&= (3x^2+4x+x^3+2x^2)e^x\end{aligned}$.`, R`$\begin{aligned}f''(x)&= x(x^2+5x+4)e^x\\[4pt]&= x(x+1)(x+4)e^x\end{aligned}$.`, R`כל האפסים פשוטים, ולכן $f''$ מחליפה סימן בכל אחד: $x=-4$, $x=-1$, $x=0$.`] },
    { prompt: R`איזה מהגרפים יכול להיות הגרף של $f$?`, answer: pick(1, 'גרף 1', 'גרף 2', 'גרף 3', 'גרף 4'), hints: [R`כמה נקודות קיצון יש ל־$f$, ומאיזה סוג?`, R`מה צריך לקרות ב־$x=0$?`],
      optionFigures: ['3-4*x^2*e^x', '3+(x^3-x^2+2*x-2)*e^x', '3-(x^3-x^2+2*x-2)*e^x', 'x^2*(x+2)*e^x'].map((f, i) => plot(`גרף אפשרי מספר ${i + 1}`, [-9, 1.4], [-1.4, 6.4], [{ f }], false)),
      solution: [R`לגרף של $f$ יש מינימום אחד, ב־$x=-2$, ואחריו הוא עולה כל הזמן.`, R`ב־$x=0$ הוא משתטח לרגע וממשיך לעלות.`, 'רק גרף 2 מתאים. בגרף 1 יש גם מקסימום, בגרף 3 יש מקסימום במקום מינימום, וגרף 4 הוא הגרף של הנגזרת עצמה.'] },
    { prompt: R`נתון: $f(x)=(x^3-x^2+2x+c)e^x+d$. מצאו את $c$.`, answer: n(-2, '-2'), hints: [R`גזרו והשוו ל־$(x^3+2x^2)e^x$.`], solution: [R`בסוגריים אחרי הגזירה: $x^3-x^2+2x+c$ ועוד $3x^2-2x+2$.`, R`הסכום הוא $x^3+2x^2+c+2$.`, R`הוא צריך להיות שווה ל־$x^3+2x^2$, ולכן $c=-2$.`] },
    { prompt: R`הישר $y=3$ הוא אסימפטוטה אופקית של $f$. מצאו את $f(0)$.`, answer: n(1, '1'), hints: [R`כש־$x\to-\infty$ המכפלה של פולינום ב־$e^x$ שואפת ל־$0$.`], solution: [R`כש־$x\to-\infty$: $f(x)\to d$, ולכן $d=3$.`, R`$f(0)=c+d=-2+3=1$.`] },
  ] },

  { id: 'exp-log-149', topic, lesson: L5, unit: L5 + '/02-area-under-derivative', level: 4, title: 'משטחים של הנגזרת ללוגריתם של הפונקציה', stem: R`הפונקציה $f$ מוגדרת וגזירה בקטע $[-2,5]$. בציור נתון הגרף של $f'$, שחותך את ציר $x$ ב־$x=-2$ וב־$x=1$. השטח המוגבל על ידי הגרף וציר $x$ בין $-2$ ל־$1$ הוא $4$. השטח המוגבל על ידי הגרף, ציר $x$ והישר $x=5$ הוא $7$. נתון גם $f(-2)=3$.`,
    figure: { kind: 'plot', alt: 'גרף הנגזרת בקטע הנתון, עם שטח 4 מתחת לציר ושטח 7 מעליו', x: [-2.5, 5.5], y: [-3, 3.5], curves: [{ f: '0.6961*(x+2)*(x-1)*e^(-0.4127*x)', from: -2, to: 5, label: "f'", labelAt: [3.4, 2.7] }], areas: [{ f: '0.6961*(x+2)*(x-1)*e^(-0.4127*x)', a: -2, b: 1, color: 2 }, { f: '0.6961*(x+2)*(x-1)*e^(-0.4127*x)', a: 1, b: 5 }], segments: [{ from: [5, 0], to: [5, 2.475] }], points: [{ at: [-2, 0] }, { at: [1, 0] }, { at: [5, 0] }] }, parts: [
    { prompt: R`מצאו את $f(1)$.`, answer: n(-1, '-1'), hints: [R`$\begin{aligned}&\displaystyle\int_{-2}^1f'(x)\,dx\\[4pt]&= f(1)-f(-2)\end{aligned}$. מה הסימן של האינטגרל?`], solution: [R`בקטע $(-2,1)$ הנגזרת שלילית, ולכן $\displaystyle\int_{-2}^1f'(x)\,dx=-4$.`, R`$\begin{aligned}f(1)&= f(-2)-4\\[4pt]&= 3-4\\[4pt]&= -1\end{aligned}$.`] },
    { prompt: R`מצאו את הערך הגדול ביותר של $f$ בקטע.`, answer: n(6, '6'), hints: [R`בדקו את שני קצות הקטע.`], solution: [R`$f$ יורדת עד $x=1$ ואז עולה. לכן הערך הגדול ביותר נמצא באחד הקצוות.`, R`$f(5)=f(1)+7=-1+7=6$, וזה גדול מ־$f(-2)=3$.`] },
    { prompt: R`כמה פתרונות יש למשוואה $f(x)=0$ בקטע?`, answer: n(2, '2'), hints: ['מה הסימן של הפונקציה בקצוות ובמינימום?'], solution: [R`$f$ יורדת מ־$3$ ל־$-1$: פתרון אחד בקטע $(-2,1)$.`, R`$f$ עולה מ־$-1$ ל־$6$: עוד פתרון בקטע $(1,5)$. בסך הכול $2$.`] },
    { prompt: R`נגדיר $g(x)=\ln\left(f(x)+2\right)$. הסבירו למה $g$ מוגדרת בכל הקטע, ומצאו את הערך הקטן ביותר שלה.`, answer: n(0, '0'), hints: [R`מהו הערך הקטן ביותר של $f(x)+2$?`], solution: [R`הערך הקטן ביותר של $f$ הוא $-1$, ולכן $f(x)+2\ge1>0$ בכל הקטע.`, R`$\ln$ עולה, ולכן המינימום של $g$ הוא גם ב־$x=1$: $g(1)=\ln1=0$.`] },
    { prompt: R`חשבו: $\displaystyle\int_{-2}^5\dfrac{f'(x)}{f(x)+2}\,dx$.`, answer: n(log(8 / 5), R`\ln\frac85`), hints: [R`המונה הוא הנגזרת של המכנה.`], solution: [R`$\dfrac{f'(x)}{f(x)+2}=g'(x)$.`, R`$\begin{aligned}g(5)-g(-2)&= \ln8-\ln5\\[4pt]&= \ln\dfrac85\\[4pt]&\approx 0.47\end{aligned}$.`] },
    { prompt: R`חשבו את השטח שבין הגרף של $y=\dfrac{f'(x)}{f(x)+2}$ לציר $x$, מ־$x=-2$ עד $x=5$.`, answer: n(log(40), R`\ln40`), hints: [R`היכן הביטוי מחליף סימן? חשבו כל חלק בנפרד.`], solution: [R`המכנה חיובי, ולכן הסימן הוא הסימן של $f'$: שלילי עד $1$ וחיובי אחריו.`, R`החלק השמאלי: $g(-2)-g(1)=\ln5-0=\ln5$.`, R`החלק הימני: $g(5)-g(1)=\ln8$.`, R`השטח הוא $\ln5+\ln8=\ln40\approx3.69$.`] },
  ] },

  { id: 'exp-log-150', topic, lesson: L5, unit: L5 + '/03-combined', level: 4, title: 'חוקרים קודם את הנגזרת', stem: R`הפונקציה $f$ מוגדרת בתחום $x>0$, ונגזרתה $f'(x)=x-5+\dfrac ax$, כאשר $a>0$ פרמטר. הערך הקטן ביותר של $f'$ הוא $-1$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(4, '4'), hints: [R`חקרו את $f'$ כמו כל פונקציה: גזרו אותה.`, R`המינימום מתקבל ב־$x=\sqrt a$.`], solution: [R`$f''(x)=1-\dfrac a{x^2}$, והיא מתאפסת ב־$x=\sqrt a$. לפני כן $f'$ יורדת ואחר כך עולה.`, R`$\begin{aligned}f'(\sqrt a)&= \sqrt a-5+\sqrt a\\[4pt]&= 2\sqrt a-5\end{aligned}$.`, R`$2\sqrt a-5=-1$, ולכן $\sqrt a=2$ ו־$a=4$.`] },
    { prompt: R`סרטטו סקיצה של הגרף של $f'$. סמנו אסימפטוטה, נקודות חיתוך עם ציר $x$ ונקודת קיצון.`, answer: open(R`אסימפטוטה $x=0$, חיתוך ב־$(1,0)$ וב־$(4,0)$, מינימום $(2,-1)$`), hints: [R`$x-5+\dfrac4x=\dfrac{x^2-5x+4}x$`],
      solution: [R`$f'(x)=\dfrac{(x-1)(x-4)}x$: חיתוך עם ציר $x$ ב־$1$ וב־$4$.`, R`כש־$x\to0^+$: $f'\to\infty$, ולכן $x=0$ אסימפטוטה אנכית. גם כש־$x\to\infty$: $f'\to\infty$.`, R`המינימום הוא $(2,-1)$.`],
      solutionFigure: { kind: 'plot', alt: 'סקיצה של גרף הנגזרת', x: [0, 9], y: [-2, 5], curves: [{ f: 'x-5+4/x', from: 0.4, label: "f'", labelAt: [7, 3.1] }], points: [{ at: [1, 0] }, { at: [4, 0] }, { at: [2, -1], label: '(2,-1)', pos: 'se' }] } },
    { prompt: R`מצאו את שיעור ה־$x$ של נקודת המקסימום של $f$, ואת תחומי הקעירות של $f$.`, answer: n(1, '1'), hints: [R`קראו את הסימן של $f'$ מהסקיצה. לקעירות בדקו היכן $f'$ עולה והיכן היא יורדת.`], solution: [R`$f'$ חיובית עד $1$, שלילית בין $1$ ל־$4$ וחיובית אחרי $4$. לכן $x=1$ מקסימום ו־$x=4$ מינימום.`, R`$f'$ יורדת כאשר $0\lt x\lt2$: שם $f$ קעורה כלפי מטה.`, R`$f'$ עולה כאשר $x>2$: שם $f$ קעורה כלפי מעלה. ב־$x=2$ יש פיתול.`] },
    { prompt: R`חשבו את השטח הכלוא בין הגרף של $f'$ לציר $x$.`, answer: n(7.5 - 8 * LN2, R`\frac{15}{2}-8\ln2`), hints: [R`השטח נמצא מתחת לציר, בין שתי נקודות החיתוך.`], solution: [R`קדומה של $f'$: $\dfrac{x^2}2-5x+4\ln x$.`, R`ב־$x=4$: $8-20+4\ln4=8\ln2-12$. ב־$x=1$: $\dfrac12-5=-\dfrac92$.`, R`ההפרש הוא $8\ln2-\dfrac{15}2$, והוא שלילי.`, R`השטח הוא $\dfrac{15}2-8\ln2\approx1.95$.`] },
    { prompt: R`נתון שהערך של $f$ בנקודת המקסימום הוא $\frac12$. מצאו את הערך שלה בנקודת המינימום.`, answer: n(8 * LN2 - 7, R`8\ln2-7`), hints: [R`הירידה של $f$ מהמקסימום למינימום שווה לשטח שמצאתם.`], solution: [R`$\begin{aligned}f(4)-f(1)&= \displaystyle\int_1^4f'(x)\,dx\\[4pt]&= 8\ln2-\dfrac{15}2\end{aligned}$.`, R`$\begin{aligned}f(4)&= \dfrac12-\dfrac{15}2+8\ln2\\[4pt]&= 8\ln2-7\\[4pt]&\approx -1.45\end{aligned}$.`] },
    { prompt: R`כמה פתרונות יש למשוואה $f(x)=0$?`, answer: n(3, '3'), hints: [R`לאן שואפת $f$ בקצות התחום? מה הסימן בכל קיצון?`], solution: [R`$f(x)=\dfrac{x^2}2-5x+4\ln x+5$, כי $f(1)=\dfrac12$.`, R`כש־$x\to0^+$: $f\to-\infty$. כש־$x\to\infty$: $f\to\infty$.`, R`$f$ עולה מ־$-\infty$ ל־$\frac12$, יורדת ל־$-1.45$ ואז עולה לאינסוף. בכל קטע יש חיתוך אחד, ובסך הכול $3$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה ונקודות הקיצון שלה', x: [0, 8], y: [-3, 4], curves: [{ f: 'x^2/2-5*x+4*ln(x)+5', from: 0.2, label: 'f', labelAt: [6.4, 2.6] }], points: [{ at: [1, 0.5] }, { at: [4, 8 * LN2 - 7] }] } },
  ] },

  { id: 'exp-log-151', topic, lesson: L5, unit: L5 + '/03-combined', level: 4, title: 'נגזרת אי־זוגית', stem: R`הפונקציה $f$ מוגדרת וגזירה לכל $x$, ונגזרתה $f'(x)=2x(x^2-a)e^{-x^2}$, כאשר $a>0$ פרמטר. ל־$f$ יש נקודת קיצון ב־$x=\sqrt2$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(2, '2'), hints: [R`$f'(\sqrt2)=0$`], solution: [R`$2\sqrt2\,(2-a)e^{-2}=0$, ולכן $a=2$.`] },
    { prompt: R`מצאו את כל נקודות הקיצון של $f$ וקבעו את סוגן. מהו שיעור ה־$x$ של נקודת המקסימום?`, answer: n(0, '0'), hints: [R`הסימן של $f'$ הוא הסימן של $x(x^2-2)$.`], solution: [R`$f'$ מתאפסת ב־$x=0$ וב־$x=\pm\sqrt2$.`, R`הסימנים משמאל לימין: שלילי, חיובי, שלילי, חיובי.`, R`לכן $x=\pm\sqrt2$ מינימום ו־$x=0$ מקסימום.`] },
    { prompt: R`הוכיחו ש־$f'$ אי־זוגית, והסיקו ש־$f$ זוגית.`, answer: open(R`הנגזרת של $f(x)-f(-x)$ היא $f'(x)+f'(-x)=0$, ולכן ההפרש קבוע ושווה ל־$0$`), hints: [R`גזרו את $h(x)=f(x)-f(-x)$. זכרו את הנגזרת הפנימית.`],
      solution: [R`$\begin{aligned}f'(-x)&= 2(-x)(x^2-2)e^{-x^2}\\[4pt]&= -f'(x)\end{aligned}$.`, R`נגדיר $h(x)=f(x)-f(-x)$. אז $h'(x)=f'(x)+f'(-x)=0$.`, R`לכן $h$ קבועה. $h(0)=f(0)-f(0)=0$, ולכן $f(x)=f(-x)$ לכל $x$.`] },
    { prompt: R`$f$ היא מהצורה $f(x)=(bx^2+c)e^{-x^2}+d$, והישר $y=3$ הוא אסימפטוטה אופקית שלה. מצאו את הערך של $f$ בנקודת המקסימום.`, answer: n(4, '4'), hints: [R`גזרו והשוו מקדמים כדי למצוא את $b$ ואת $c$.`, R`האסימפטוטה נותנת את $d$.`],
      solution: [R`$\begin{aligned}&\left((bx^2+c)e^{-x^2}\right)'\\[4pt]&= 2x(b-c-bx^2)e^{-x^2}\end{aligned}$.`, R`נשווה ל־$2x(x^2-2)e^{-x^2}$: $b=-1$ ו־$b-c=-2$, ולכן $c=1$.`, R`כש־$x\to\pm\infty$ החלק עם $e^{-x^2}$ שואף ל־$0$, ולכן $d=3$.`, R`$f(x)=(1-x^2)e^{-x^2}+3$ ו־$f(0)=4$.`] },
    { prompt: R`חשבו את השטח הכלוא בין הגרף של $f'$ לציר $x$ ברביע הרביעי.`, answer: n(1 + exp(-2), '1+e^{-2}'), hints: [R`זה הקטע $0\lt x\lt\sqrt2$. השטח שווה לירידה של $f$.`], solution: [R`בקטע $(0,\sqrt2)$ הנגזרת שלילית, ולכן השטח הוא $f(0)-f(\sqrt2)$.`, R`$\begin{aligned}f(\sqrt2)&= (1-2)e^{-2}+3\\[4pt]&= 3-e^{-2}\end{aligned}$.`, R`השטח הוא $4-3+e^{-2}=1+e^{-2}\approx1.14$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הנגזרת והשטח ברביע הרביעי', x: [-3.5, 3.5], y: [-1.6, 1.6], curves: [{ f: '2*x*(x^2-2)*e^(-x^2)', label: "f'", labelAt: [-1.2, 1.2] }], areas: [{ f: '2*x*(x^2-2)*e^(-x^2)', a: 0, b: 1.41421 }] } },
    { prompt: R`נסמן ב־$m$ את ערך המינימום של $f$ וב־$M$ את ערך המקסימום. עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ בדיוק ארבעה פתרונות?`, answer: pick(3, R`$m\lt k\lt M$`, R`$3\lt k\lt M$`, R`$m\le k\lt3$`, R`$m\lt k\lt3$`), hints: [R`מימין ל־$\sqrt2$ הגרף עולה, אבל רק עד האסימפטוטה.`],
      solution: [R`בצד $x>0$: $f$ יורדת מ־$M$ ל־$m$, ואז עולה לכיוון $3$ ולא מגיעה אליו.`, R`שני פתרונות בצד הזה מתקבלים רק כאשר $m\lt k\lt3$.`, R`מהסימטריה יש עוד שניים בצד השלילי, ובסך הכול ארבעה.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הפונקציה והאסימפטוטה האופקית שלה', x: [-4, 4], y: [2.5, 4.3], curves: [{ f: '(1-x^2)*e^(-x^2)+3', label: 'f', labelAt: [0.75, 3.7] }], asymptotes: [{ y: 3 }], points: [{ at: [0, 4] }, { at: [sqrt(2), 3 - exp(-2)] }, { at: [-sqrt(2), 3 - exp(-2)] }] } },
  ] },

  { id: 'exp-log-152', topic, lesson: L5, unit: L5 + '/02-area-under-derivative', level: 4, title: 'מסקנות בלי נוסחה של הפונקציה', stem: R`הפונקציה $f$ מוגדרת וגזירה לכל $x$, ונגזרתה $f'(x)=\ln(x^2+1)-\ln a$, כאשר $a>1$ פרמטר. נתון: $f(0)=0$, ול־$f$ יש מינימום ב־$x=2$. לא צריך למצוא נוסחה ל־$f$.`, parts: [
    { prompt: R`מצאו את $a$.`, answer: n(5, '5'), hints: [R`$f'(2)=0$`], solution: [R`$\ln5-\ln a=0$, ולכן $a=5$.`] },
    { prompt: R`מצאו את שיעור ה־$x$ של נקודת המקסימום של $f$ ואת שיעור ה־$x$ של נקודת הפיתול. הזינו את הראשון.`, answer: n(-2, '-2'), hints: [R`$f'(x)=0$ כאשר $x^2+1=5$.`, R`$f''(x)=\dfrac{2x}{x^2+1}$`], solution: [R`$x^2+1=5$, ולכן $x=\pm2$.`, R`$f'(x)>0$ כאשר $x^2+1>5$, כלומר $|x|>2$. בין $-2$ ל־$2$ הנגזרת שלילית.`, R`לכן $x=-2$ מקסימום ו־$x=2$ מינימום.`, R`$f''(x)=\dfrac{2x}{x^2+1}$ מחליפה סימן ב־$x=0$: זו נקודת הפיתול.`] },
    { prompt: R`נסמן ב־$S$ את השטח הכלוא בין הגרף של $f'$ לציר $x$. מהו $f(2)$?`, answer: pick(2, R`$\dfrac S2$`, R`$-S$`, R`$-\dfrac S2$`, R`$0$`), hints: [R`$f'$ זוגית. איזה חלק מהשטח נמצא מימין לציר $y$?`, R`$f(2)-f(0)=\displaystyle\int_0^2f'(x)\,dx$`],
      solution: [R`$f'$ זוגית, ולכן ציר $y$ מחלק את השטח לשני חלקים שווים.`, R`השטח מתחת לציר $x$, ולכן $\displaystyle\int_0^2f'(x)\,dx=-\dfrac S2$.`, R`$f(2)=f(0)-\dfrac S2=-\dfrac S2$. באותה דרך $f(-2)=\dfrac S2$.`],
      solutionFigure: { kind: 'plot', alt: 'גרף הנגזרת והשטח הכלוא בינה לבין ציר x', x: [-5, 5], y: [-2.2, 2], curves: [{ f: 'ln(x^2+1)-ln(5)', label: "f'", labelAt: [3.9, 0.7] }], areas: [{ f: 'ln(x^2+1)-ln(5)', a: -2, b: 0 }, { f: 'ln(x^2+1)-ln(5)', a: 0, b: 2, color: 2 }], points: [{ at: [2, 0] }, { at: [-2, 0] }] } },
    { prompt: R`הוכיחו: $S\lt4\ln a$, עבור ה־$a$ שמצאתם.`, answer: open(R`השטח נמצא בתוך מלבן ברוחב $4$ ובגובה $\ln5$`), hints: [R`מהו הערך הקטן ביותר של $f'$?`], solution: [R`הערך הקטן ביותר של $f'$ הוא $f'(0)=\ln1-\ln5=-\ln5$.`, R`לכן השטח $S$ נמצא כולו במלבן שבין $x=-2$ ל־$x=2$ ובין $y=-\ln5$ ל־$y=0$.`, R`שטח המלבן הוא $4\ln5$. הגרף נוגע בצלע התחתונה רק בנקודה אחת, ולכן $S\lt4\ln5$.`] },
    { prompt: R`כמה פתרונות שונים יש למשוואה $f(x)=f(-2)$?`, answer: n(2, '2'), hints: [R`מה עושה $f$ אחרי $x=2$? האם $f'$ חסומה?`], solution: [R`עד $x=-2$ הפונקציה עולה, ולכן הערך $f(-2)$ מתקבל לראשונה ב־$x=-2$ עצמו.`, R`בין $-2$ ל־$2$ היא יורדת, ולכן קטנה ממנו.`, R`אחרי $x=2$ היא עולה, והשיפוע שלה הולך וגדל. לכן היא עוברת כל ערך, וגם את $f(-2)$, פעם אחת.`, R`בסך הכול $2$ פתרונות.`] },
    { prompt: R`נגדיר $g(x)=f(x)+mx$. עבור אילו ערכי $m$ אין ל־$g$ נקודות קיצון?`, answer: pick(0, R`$m\ge\ln a$`, R`$m\le-\ln a$`, R`$m>0$`, R`$-\ln a\lt m\lt\ln a$`), hints: [R`$g'(x)=f'(x)+m$. הגרף של $f'$ עולה ב־$m$ יחידות.`], solution: [R`$g'(x)=f'(x)+m$, והערך הקטן ביותר שלה הוא $m-\ln a$.`, R`אם $m>\ln a$, הנגזרת חיובית תמיד ואין קיצון.`, R`אם $m=\ln a$, הנגזרת מתאפסת ב־$x=0$ בלבד ולא מחליפה סימן. גם כאן אין קיצון.`, R`אם $m\lt\ln a$, הנגזרת שלילית ליד $0$ וחיובית רחוק ממנו, ולכן יש קיצון.`] },
  ] },
] satisfies Exercise[] as Exercise[];

/** Rising level inside every unit. */
export default all.sort((a, b) => a.level - b.level);
