import type { Answer, Exercise } from '../types';
import basics from './sequences/basics';
import finite from './sequences/finite';
import infinite from './sequences/infinite';
import recursion from './sequences/recursion';
const r = String.raw;
const num = (value: number, display = String(value), tol?: number): Answer => ({ kind: 'number', value, display, tol });
const open = (display: string): Answer => ({ kind: 'open', display });
const topic = 'sequences' as const;

export default [
  ...basics,
  ...finite,
  ...infinite,
  ...recursion,
  // ---------- 01-basics ----------
  {
    id: 'sequences-01', topic, lesson: 'sequences/01-basics', unit: 'sequences/01-basics/02-general-term', level: 1, title: 'איבר כללי',
    stem: r`נתונה סדרה הנדסית $5, 15, 45, \ldots$`,
    parts: [
      { prompt: r`מהי מנת הסדרה?`, answer: num(3), hints: [r`חלקו איבר באיבר שלפניו.`], solution: [r`$q = \dfrac{15}{5} = 3$, וגם $\dfrac{45}{15} = 3$.`] },
      { prompt: r`חשבו את $a_7$.`, answer: num(3645), hints: [r`כמה צעדים יש מ־$a_1$ ל־$a_7$?`, r`$a_7 = a_1q^6$.`], solution: [r`מ־$a_1$ ל־$a_7$ יש $6$ צעדים, ולכן $a_7 = 5\cdot 3^6$.`, r`$3^6 = 729$, ולכן $a_7 = 5\cdot729 = 3645$.`] },
    ],
  },
  {
    id: 'sequences-02', topic, lesson: 'sequences/01-basics', unit: 'sequences/01-basics/02-general-term', level: 1, title: 'איזה מקום?',
    parts: [{
      prompt: r`בסדרה ההנדסית $7, 14, 28, \ldots$ באיזה מקום נמצא האיבר $896$?`, answer: num(8),
      hints: [r`כתבו את המשוואה $7\cdot2^{n-1} = 896$.`, r`חלקו ב־$7$ וכתבו את התוצאה כחזקה של $2$.`],
      solution: [r`$q=2$, ולכן $a_n = 7\cdot2^{n-1}$.`, r`$7\cdot2^{n-1} = 896 \Rightarrow 2^{n-1} = 128 = 2^7$.`, r`$n-1 = 7$, ולכן $n=8$.`],
    }],
  },
  {
    id: 'sequences-03', topic, lesson: 'sequences/01-basics', unit: 'sequences/01-basics/03-two-terms', level: 2, title: 'שני איברים נתונים',
    stem: r`בסדרה הנדסית $a_4 = 24$ ו־$a_7 = -192$.`,
    parts: [
      { prompt: r`מצאו את $q$.`, answer: num(-2), hints: [r`מ־$a_4$ ל־$a_7$ יש שלושה צעדים.`, r`$q^3 = \dfrac{a_7}{a_4}$. שורש שלישי של מספר שלילי הוא שלילי.`], solution: [r`$q^3 = \dfrac{-192}{24} = -8$.`, r`המעריך אי־זוגי, ולכן יש פתרון ממשי יחיד: $q=-2$.`] },
      { prompt: r`מצאו את $a_1$.`, answer: num(-3), hints: [r`$a_4 = a_1q^3$.`], solution: [r`$a_1 = \dfrac{a_4}{q^3} = \dfrac{24}{-8} = -3$.`, r`בדיקה: $-3, 6, -12, 24$.`] },
    ],
  },
  {
    id: 'sequences-04', topic, lesson: 'sequences/01-basics', unit: 'sequences/01-basics/03-two-terms', level: 2, title: 'שתי סדרות אפשריות',
    stem: r`בסדרה הנדסית $a_3 = 20$ ו־$a_5 = 80$.`,
    parts: [
      { prompt: r`כמה סדרות שונות מתאימות לנתונים?`, answer: { kind: 'choice', options: ['אחת', 'שתיים', 'אינסוף', 'אף אחת'], correct: 1 }, hints: [r`כתבו את $q^2$. כמה ערכי $q$ מתאימים?`], solution: [r`$q^2 = \dfrac{80}{20} = 4$, ולכן $q=2$ או $q=-2$.`, r`בשני המקרים $a_1 = \dfrac{20}{q^2} = 5$. הסדרות הן $5, 10, 20, 40, 80$ וכן $5, -10, 20, -40, 80$.`] },
      { prompt: r`ידוע גם ש־$a_4 < 0$. מצאו את $a_6$.`, answer: num(-160), hints: [r`איזה ערך של $q$ נותן $a_4$ שלילי?`], solution: [r`$a_4 = 20q$, ולכן $a_4<0$ מחייב $q=-2$.`, r`$a_6 = a_5\cdot q = 80\cdot(-2) = -160$.`] },
    ],
  },
  {
    id: 'sequences-05', topic, lesson: 'sequences/01-basics', unit: 'sequences/01-basics/04-system', level: 2, title: 'סכומי זוגות',
    stem: r`בסדרה הנדסית $a_1+a_4 = 27$ ו־$a_2+a_3 = 18$. ידוע שהסדרה עולה.`,
    parts: [
      { prompt: r`מצאו את $q$.`, answer: num(2), hints: [r`$a_1(1+q^3) = 27$ ו־$a_1q(1+q) = 18$.`, r`פרקו: $1+q^3 = (1+q)(1-q+q^2)$, ואז חלקו.`, r`מתקבלת המשוואה $2q^2-5q+2=0$.`],
        solution: [r`נכתוב בעזרת $a_1,q$: $a_1(1+q^3) = 27$, $a_1q(1+q) = 18$.`, r`הצד הימני של שתי המשוואות אינו $0$, ולכן מותר לחלק: $\dfrac{(1+q)(1-q+q^2)}{q(1+q)} = \dfrac{27}{18} = \dfrac32$.`, r`$2(1-q+q^2) = 3q \Rightarrow 2q^2-5q+2 = 0 \Rightarrow q=2$ או $q=\frac12$.`, r`עבור $q=2$: $a_1 = \dfrac{27}{9} = 3$, והסדרה $3,6,12,24$ עולה. עבור $q=\frac12$: $a_1=24$, והסדרה יורדת. לכן $q=2$.`] },
      { prompt: r`מצאו את $a_1$.`, answer: num(3), hints: [r`הציבו את $q$ במשוואה הראשונה.`], solution: [r`$a_1(1+8) = 27 \Rightarrow a_1 = 3$.`] },
    ],
  },
  {
    id: 'sequences-06', topic, lesson: 'sequences/01-basics', unit: 'sequences/01-basics/05-middle-term', level: 2, title: 'שלושה איברים עם פרמטר',
    stem: r`המספרים $x-3,\ x+1,\ 2x+8$ הם, בסדר הזה, שלושה איברים עוקבים בסדרה הנדסית שכל איבריה חיוביים.`,
    parts: [{
      prompt: r`מצאו את $x$.`, answer: num(5),
      hints: [r`ריבוע האיבר האמצעי שווה למכפלת השכנים.`, r`אחרי פתיחת סוגריים מקבלים $x^2 = 25$.`],
      solution: [r`$(x+1)^2 = (x-3)(2x+8)$.`, r`$x^2+2x+1 = 2x^2+2x-24 \Rightarrow x^2 = 25$.`, r`$x=5$ נותן $2, 6, 18$: כולם חיוביים, $q=3$. $x=-5$ נותן $-8, -4, -2$: סדרה הנדסית, אבל האיברים שליליים, ולכן נפסל.`],
    }],
  },
  {
    id: 'sequences-07', topic, lesson: 'sequences/01-basics', unit: 'sequences/01-basics/06-prove-geometric', level: 2, title: 'הוכחה מתוך האיבר הכללי',
    stem: r`נתונה הסדרה $a_n = \dfrac{6\cdot 2^{3n}}{3^{n}}$.`,
    parts: [
      { prompt: r`הוכיחו שהסדרה הנדסית.`, answer: open(r`\frac{a_{n+1}}{a_n} = \frac{8}{3}`), hints: [r`רשמו את $a_{n+1}$: במקום כל $n$ הציבו $n+1$ בסוגריים.`, r`$2^{3(n+1)} = 2^{3n+3}$.`],
        solution: [r`$\dfrac{a_{n+1}}{a_n} = \dfrac{6\cdot2^{3n+3}}{3^{n+1}}\cdot\dfrac{3^n}{6\cdot2^{3n}}$.`, r`הגורמים $6$, $2^{3n}$ ו־$3^n$ מצטמצמים, ונשאר $\dfrac{2^3}{3} = \dfrac83$.`, r`היחס קבוע ואינו תלוי ב־$n$, ולכן הסדרה הנדסית.`] },
      { prompt: r`חשבו את $a_1$.`, answer: num(16), hints: [r`הציבו $n=1$.`], solution: [r`$a_1 = \dfrac{6\cdot8}{3} = 16$. שימו לב: $a_1$ אינו $6$, כי המעריך בנוסחה אינו $n-1$.`] },
    ],
  },
  // ---------- 02-finite-sum ----------
  {
    id: 'sequences-08', topic, lesson: 'sequences/02-finite-sum', unit: 'sequences/02-finite-sum/01-formula', level: 1, title: 'סכום סופי',
    parts: [
      { prompt: r`חשבו: $2+6+18+\cdots$, סכום $7$ איברים.`, answer: num(2186), hints: [r`$a_1 = 2$, $q=3$, $n=7$.`, r`$3^7 = 2187$.`], solution: [r`$S_7 = \dfrac{2(3^7-1)}{3-1} = 3^7-1 = 2186$.`] },
      { prompt: r`חשבו: $64-32+16-\cdots$, סכום $7$ איברים.`, answer: num(43), hints: [r`$q=-\frac12$. חשבו קודם את $q^7$, עם הסימן.`, r`$1-q^7 = 1+\frac1{128}$.`], solution: [r`$q=-\frac12$ ו־$q^7 = -\frac{1}{128}$.`, r`$S_7 = \dfrac{64\left(1+\frac1{128}\right)}{1+\frac12} = \dfrac{64\cdot\frac{129}{128}}{\frac32} = \dfrac{64.5}{1.5} = 43$.`] },
    ],
  },
  {
    id: 'sequences-09', topic, lesson: 'sequences/02-finite-sum', unit: 'sequences/02-finite-sum/03-partial-sum', level: 2, title: 'סכום של קטע',
    parts: [{
      prompt: r`בסדרה $a_n = 3\cdot2^{n-1}$ חשבו את $a_6+a_7+\cdots+a_{11}$.`, answer: num(6048),
      hints: [r`כמה איברים יש מ־$a_6$ עד $a_{11}$? לא חמישה.`, r`האיבר הראשון בקטע הוא $a_6 = 96$.`],
      solution: [r`יש $11-6+1 = 6$ איברים, הראשון $a_6 = 3\cdot32 = 96$, והמנה $2$.`, r`הסכום הוא $\dfrac{96(2^6-1)}{2-1} = 96\cdot63 = 6048$.`, r`בדיקה בדרך אחרת: $S_{11}-S_5 = 3(2^{11}-1)-3(2^5-1) = 6141-93 = 6048$.`],
    }],
  },
  {
    id: 'sequences-10', topic, lesson: 'sequences/02-finite-sum', unit: 'sequences/02-finite-sum/02-number-of-terms', level: 2, title: 'כמה איברים?',
    parts: [
      { prompt: r`בסדרה הנדסית $a_1 = 4$, $q=3$ ו־$S_n = 4372$. מצאו את $n$.`, answer: num(7), hints: [r`בודדו את $3^n$.`], solution: [r`$S_n = \dfrac{4(3^n-1)}{3-1} = 4372 \Rightarrow 3^n-1 = 2186$.`, r`$3^n = 2187 = 3^7$, ולכן $n=7$.`] },
      { prompt: r`כמה איברים לפחות צריך לחבר כדי שהסכום יהיה גדול מ־$100{,}000$?`, answer: num(10), hints: [r`$2(3^n-1) > 100{,}000$.`, r`$3^9 = 19683$ ו־$3^{10} = 59049$.`], solution: [r`$2(3^n-1)>100000 \Rightarrow 3^n > 50001$.`, r`$3^9 = 19683$ קטן מדי, $3^{10} = 59049$ מספיק. לכן $n=10$.`] },
    ],
  },
  {
    id: 'sequences-11', topic, lesson: 'sequences/02-finite-sum', unit: 'sequences/02-finite-sum/04-ratio-from-sums', level: 3, title: 'יחס בין סכומים',
    stem: r`בסדרה הנדסית שכל איבריה חיוביים $S_4 = 45$ ו־$S_8 = 765$.`,
    parts: [
      { prompt: r`מצאו את $q$.`, answer: num(2), hints: [r`חשבו את $\dfrac{S_8}{S_4}$ ופרקו הפרש ריבועים.`, r`$q^8-1 = (q^4-1)(q^4+1)$.`], solution: [r`אם $q=1$ אז $S_8 = 2S_4 = 90$, וזה לא מתאים. לכן מותר להשתמש בנוסחה.`, r`$\dfrac{S_8}{S_4} = \dfrac{q^8-1}{q^4-1} = q^4+1 = 17$.`, r`$q^4=16$. כל האיברים חיוביים, ולכן $q>0$ ו־$q=2$.`] },
      { prompt: r`מצאו את $a_1$.`, answer: num(3), hints: [r`הציבו ב־$S_4$.`], solution: [r`$a_1\cdot\dfrac{2^4-1}{2-1} = 45 \Rightarrow 15a_1 = 45 \Rightarrow a_1 = 3$.`] },
      { prompt: r`חשבו את $a_9+a_{10}+a_{11}+a_{12}$.`, answer: num(11520), hints: [r`כל אחד מהאיברים האלה הוא איבר מארבעת הראשונים, שזז $8$ מקומות.`], solution: [r`הקטע הוא ארבעת האיברים הראשונים כפול $q^8$.`, r`$45\cdot2^8 = 45\cdot256 = 11520$.`] },
    ],
  },
  {
    id: 'sequences-12', topic, lesson: 'sequences/02-finite-sum', unit: 'sequences/02-finite-sum/05-term-from-sum', level: 3, title: 'מהסכום לאיבר',
    stem: r`סכום $n$ האיברים הראשונים של סדרה הוא $S_n = 5^{n+1}+k$, כאשר $k$ קבוע.`,
    parts: [
      { prompt: r`מצאו את $a_n$ עבור $n\ge2$, וחשבו את $a_2$.`, answer: num(100), hints: [r`$a_n = S_n-S_{n-1}$. הקבוע $k$ מצטמצם.`], solution: [r`$a_n = 5^{n+1}-5^{n} = 5^n(5-1) = 4\cdot5^n$ לכל $n\ge2$.`, r`$a_2 = 4\cdot25 = 100$.`] },
      { prompt: r`עבור איזה ערך של $k$ הסדרה כולה הנדסית?`, answer: num(-5), hints: [r`חשבו את $a_1 = S_1$ בנפרד.`, r`דרשו ש־$a_1$ יתאים לנוסחה $4\cdot5^n$ עם $n=1$.`], solution: [r`$a_1 = S_1 = 25+k$.`, r`מ־$n=2$ המנה היא $5$. כדי שגם $\dfrac{a_2}{a_1}=5$ צריך $a_1 = 20$.`, r`$25+k = 20 \Rightarrow k=-5$.`] },
    ],
  },
  // ---------- 03-infinite-sum ----------
  {
    id: 'sequences-13', topic, lesson: 'sequences/03-infinite-sum', unit: 'sequences/03-infinite-sum/02-formula', level: 1, title: 'סכום אינסופי',
    parts: [
      { prompt: r`חשבו: $27+9+3+1+\cdots$`, answer: num(40.5, r`\frac{81}{2}`), hints: [r`$q = \frac13$.`], solution: [r`$|q| = \frac13<1$, ולכן $S = \dfrac{27}{1-\frac13} = \dfrac{27}{\frac23} = 40.5$.`] },
      { prompt: r`חשבו: $10-4+1.6-\cdots$`, answer: num(50 / 7, r`\frac{50}{7}`), hints: [r`$q=-0.4$. מה הסימן במכנה?`], solution: [r`$q = \dfrac{-4}{10} = -0.4$, ולכן $S = \dfrac{10}{1+0.4} = \dfrac{10}{1.4} = \dfrac{50}{7}$.`] },
    ],
  },
  {
    id: 'sequences-14', topic, lesson: 'sequences/03-infinite-sum', unit: 'sequences/03-infinite-sum/02-formula', level: 1, title: 'שבר מחזורי',
    parts: [{
      prompt: r`כתבו את המספר $0.454545\ldots$ כשבר מצומצם.`, answer: num(5 / 11, r`\frac{5}{11}`),
      hints: [r`$0.45+0.0045+0.000045+\cdots$`, r`המנה היא $\frac1{100}$.`],
      solution: [r`זו סדרה הנדסית אינסופית עם $a_1 = 0.45$ ו־$q=0.01$.`, r`$S = \dfrac{0.45}{0.99} = \dfrac{45}{99} = \dfrac{5}{11}$.`],
    }],
  },
  {
    id: 'sequences-15', topic, lesson: 'sequences/03-infinite-sum', unit: 'sequences/03-infinite-sum/05-parameter', level: 2, title: 'תחום התכנסות',
    stem: r`נתונה סדרה הנדסית שבה $a_1 = 3$ והמנה היא $q = \dfrac{2x+1}{5}$.`,
    parts: [
      { prompt: r`עבור אילו ערכי $x$ הסדרה מתכנסת?`, answer: { kind: 'choice', options: [r`$-3<x<2$, $x\ne-\frac12$`, r`$x<2$`, r`$-2<x<3$, $x\ne-\frac12$`, r`$-3\le x\le2$`], correct: 0 }, hints: [r`$-1<\dfrac{2x+1}{5}<1$.`, r`בסדרה הנדסית גם $q\ne0$.`], solution: [r`$-5<2x+1<5 \Rightarrow -6<2x<4 \Rightarrow -3<x<2$.`, r`בנוסף $q\neq0$, כלומר $x\neq-\frac12$. בקצוות $|q|=1$ ואין התכנסות.`] },
      { prompt: r`מצאו את $x$ אם סכום הסדרה הוא $\dfrac{15}{2}$.`, answer: num(1), hints: [r`מצאו קודם את $q$ מתוך $\dfrac{3}{1-q} = \dfrac{15}{2}$.`], solution: [r`$\dfrac{3}{1-q} = 7.5 \Rightarrow 1-q = 0.4 \Rightarrow q=0.6$.`, r`$\dfrac{2x+1}{5} = 0.6 \Rightarrow 2x+1 = 3 \Rightarrow x=1$. הערך בתחום ההתכנסות.`] },
    ],
  },
  {
    id: 'sequences-16', topic, lesson: 'sequences/03-infinite-sum', unit: 'sequences/03-infinite-sum/03-find-ratio', level: 3, title: 'סכום וסכום ריבועים',
    stem: r`בסדרה הנדסית אינסופית מתכנסת סכום האיברים הוא $6$, וסכום ריבועי האיברים הוא $\dfrac{36}{5}$.`,
    parts: [
      { prompt: r`מצאו את $q$.`, answer: num(2 / 3, r`\frac{2}{3}`), hints: [r`הריבועים הם סדרה הנדסית עם איבר ראשון $a_1^2$ ומנה $q^2$.`, r`הציבו $a_1 = 6(1-q)$ ופרקו $1-q^2$.`], solution: [r`$\dfrac{a_1}{1-q} = 6$, $\dfrac{a_1^2}{1-q^2} = \dfrac{36}5$.`, r`מציבים $a_1=6(1-q)$: $\dfrac{36(1-q)^2}{(1-q)(1+q)} = \dfrac{36}{5}$.`, r`$\dfrac{1-q}{1+q} = \dfrac15 \Rightarrow 5-5q = 1+q \Rightarrow q=\dfrac23$. מתקיים $|q|<1$.`] },
      { prompt: r`מצאו את $a_1$.`, answer: num(2), hints: [r`$a_1 = 6(1-q)$.`], solution: [r`$a_1 = 6\cdot\dfrac13 = 2$. בדיקה: $\dfrac{4}{1-\frac49} = \dfrac{36}{5}$.`] },
    ],
  },
  {
    id: 'sequences-17', topic, lesson: 'sequences/03-infinite-sum', unit: 'sequences/03-infinite-sum/04-tail', level: 3, title: 'איבר מול הבאים אחריו',
    stem: r`בסדרה הנדסית אינסופית מתכנסת כל איבר גדול פי $3$ מסכום כל האיברים שאחריו.`,
    parts: [
      { prompt: r`מצאו את $q$.`, answer: num(0.25, r`\frac{1}{4}`), hints: [r`סכום האיברים שאחרי $a_n$ הוא $\dfrac{a_nq}{1-q}$.`], solution: [r`האיבר הראשון אחרי $a_n$ הוא $a_nq$, ולכן סכום הזנב הוא $\dfrac{a_nq}{1-q}$.`, r`$a_n = 3\cdot\dfrac{a_nq}{1-q}$. $a_n\ne0$, ולכן $1-q = 3q$.`, r`$q=\dfrac14$, ומתקיים $|q|<1$.`] },
      { prompt: r`נתון גם שסכום כל הסדרה הוא $64$. מהו $a_3$?`, answer: num(3), hints: [r`מצאו קודם את $a_1$.`], solution: [r`$a_1 = 64\cdot\left(1-\frac14\right) = 48$.`, r`$a_3 = 48\cdot\dfrac1{16} = 3$.`] },
    ],
  },
  {
    id: 'sequences-18', topic, lesson: 'sequences/03-infinite-sum', unit: 'sequences/03-infinite-sum/06-combined', level: 3, title: 'משולשים בתוך משולשים',
    stem: r`נתון משולש שווה צלעות שצלעו $12$. מחברים את אמצעי הצלעות ומקבלים משולש שווה צלעות פנימי, וחוזרים על כך בלי סוף.`,
    parts: [
      { prompt: r`מהו סכום ההיקפים של כל המשולשים?`, answer: num(72), hints: [r`קטע אמצעים שווה למחצית הצלע.`], solution: [r`היקף ראשון $36$. כל צלע קטנה פי $2$, ולכן $q=\frac12$.`, r`$S = \dfrac{36}{1-\frac12} = 72$.`] },
      { prompt: r`מהו סכום השטחים של כל המשולשים?`, answer: num(48 * Math.sqrt(3), r`48\sqrt{3}`), hints: [r`שטח משולש שווה צלעות: $\dfrac{a^2\sqrt3}{4}$.`, r`אם האורכים קטנים פי $2$, השטחים קטנים פי $4$.`], solution: [r`שטח המשולש הראשון: $\dfrac{144\sqrt3}{4} = 36\sqrt3$.`, r`מנת השטחים היא $\left(\frac12\right)^2 = \frac14$.`, r`$S = \dfrac{36\sqrt3}{1-\frac14} = 48\sqrt3 \approx 83.14$.`] },
    ],
  },
  // ---------- 04-recursion-and-subsequences ----------
  {
    id: 'sequences-19', topic, lesson: 'sequences/04-recursion-and-subsequences', unit: 'sequences/04-recursion-and-subsequences/02-derived-sequences', level: 1, title: 'המנה של סדרה חדשה',
    stem: r`$a_n$ היא סדרה הנדסית עם $a_1 = 4$ ו־$q=-3$.`,
    parts: [
      { prompt: r`מהי המנה של הסדרה $a_1, a_3, a_5,\ldots$?`, answer: num(9), hints: [r`כל צעד בסדרה החדשה הוא שני צעדים במקורית.`], solution: [r`$\dfrac{a_3}{a_1} = q^2 = (-3)^2 = 9$.`] },
      { prompt: r`מהי המנה של הסדרה $a_1, -a_2, a_3, -a_4,\ldots$?`, answer: num(3), hints: [r`$\dfrac{-a_2}{a_1} = -q$.`], solution: [r`בכל צעד כופלים ב־$q$ וגם הופכים סימן, ולכן המנה היא $-q = 3$. ואכן $4, 12, 36,\ldots$`] },
      { prompt: r`מהי המנה של הסדרה $\dfrac1{a_1}, \dfrac1{a_2}, \dfrac1{a_3},\ldots$?`, answer: num(-1 / 3, r`-\frac{1}{3}`), hints: [r`$\dfrac{1/a_2}{1/a_1} = \dfrac{a_1}{a_2}$.`], solution: [r`$\dfrac{1/a_{n+1}}{1/a_n} = \dfrac{a_n}{a_{n+1}} = \dfrac1q = -\dfrac13$.`] },
    ],
  },
  {
    id: 'sequences-20', topic, lesson: 'sequences/04-recursion-and-subsequences', unit: 'sequences/04-recursion-and-subsequences/01-even-odd', level: 2, title: 'זוגיים מול אי־זוגיים',
    stem: r`בסדרה הנדסית יש $10$ איברים. סכום האיברים במקומות האי־זוגיים הוא $341$, וסכום האיברים במקומות הזוגיים הוא $682$.`,
    parts: [
      { prompt: r`מצאו את $q$.`, answer: num(2), hints: [r`כל איבר במקום זוגי הוא השכן שלפניו כפול $q$.`], solution: [r`$a_2+a_4+\cdots+a_{10} = q(a_1+a_3+\cdots+a_9)$.`, r`$q = \dfrac{682}{341} = 2$.`] },
      { prompt: r`מצאו את $a_1$.`, answer: num(1), hints: [r`במקומות האי־זוגיים יש $5$ איברים עם מנה $q^2=4$.`], solution: [r`$\dfrac{a_1(4^5-1)}{4-1} = 341$.`, r`$\dfrac{1023}{3}a_1 = 341a_1 = 341 \Rightarrow a_1 = 1$.`] },
    ],
  },
  {
    id: 'sequences-21', topic, lesson: 'sequences/04-recursion-and-subsequences', unit: 'sequences/04-recursion-and-subsequences/03-recursion', level: 2, title: 'נסיגה ראשונה',
    stem: r`סדרה מוגדרת על ידי $a_1 = 3$, $a_{n+1} = 4a_n-6$. מגדירים $b_n = a_n-2$.`,
    parts: [
      { prompt: r`הוכיחו ש־$b_n$ היא סדרה הנדסית.`, answer: open(r`b_{n+1} = 4b_n,\ b_1 = 1`), hints: [r`כתבו $b_{n+1} = a_{n+1}-2$ והציבו את כלל הנסיגה.`, r`הוציאו גורם משותף $4$.`], solution: [r`$b_{n+1} = a_{n+1}-2 = 4a_n-6-2 = 4a_n-8 = 4(a_n-2) = 4b_n$.`, r`$b_1 = 3-2 = 1\ne0$, ולכן $\dfrac{b_{n+1}}{b_n}=4$ לכל $n$, והסדרה הנדסית.`] },
      { prompt: r`חשבו את $a_6$.`, answer: num(1026), hints: [r`$b_n = 4^{n-1}$.`], solution: [r`$b_6 = 4^5 = 1024$, ולכן $a_6 = 1024+2 = 1026$.`] },
      { prompt: r`חשבו את $a_1+a_2+\cdots+a_6$.`, answer: num(1377), hints: [r`$a_n = b_n+2$. מה תורם ה־$2$ כשמסכמים $6$ איברים?`], solution: [r`$\sum b_n = \dfrac{4^6-1}{3} = 1365$.`, r`מוסיפים $6\cdot2=12$: הסכום הוא $1377$.`] },
    ],
  },
  {
    id: 'sequences-22', topic, lesson: 'sequences/04-recursion-and-subsequences', unit: 'sequences/04-recursion-and-subsequences/03-recursion', level: 3, title: 'למצוא את הקבוע לבד',
    stem: r`סדרה מוגדרת על ידי $a_1 = 10$, $a_{n+1} = \dfrac{a_n}{2}+3$.`,
    parts: [
      { prompt: r`מצאו את הקבוע $c$ שעבורו $b_n = a_n+c$ היא סדרה הנדסית.`, answer: num(-6), hints: [r`דרשו $b_{n+1} = \frac12b_n$.`, r`$\frac{a_n}{2}+3+c = \frac{a_n}{2}+\frac c2$.`], solution: [r`$b_{n+1} = \dfrac{a_n}{2}+3+c$, ורוצים $\dfrac12(a_n+c)$.`, r`$3+c = \dfrac c2 \Rightarrow c=-6$. ואכן $6$ הוא המספר שהכלל לא משנה: $\frac62+3 = 6$.`] },
      { prompt: r`לאיזה מספר מתקרבים איברי הסדרה כאשר $n$ גדל?`, answer: num(6), hints: [r`מה קורה ל־$b_n$ כאשר $q=\frac12$?`], solution: [r`$b_1 = 4$ ו־$b_n = 4\cdot\left(\frac12\right)^{n-1}\to0$.`, r`$a_n = 6+b_n \to 6$.`] },
      { prompt: r`מהו האיבר הראשון בסדרה שקטן מ־$6.01$? כתבו את מקומו.`, answer: num(10), hints: [r`פתרו $4\cdot\left(\frac12\right)^{n-1}<0.01$.`], solution: [r`$\left(\frac12\right)^{n-1} < \dfrac1{400} \Rightarrow 2^{n-1}>400$.`, r`$2^8=256$, $2^9=512$, ולכן $n-1 = 9$ ו־$n=10$.`] },
    ],
  },
  {
    id: 'sequences-23', topic, lesson: 'sequences/04-recursion-and-subsequences', unit: 'sequences/04-recursion-and-subsequences/04-combined', level: 3, title: 'מכפלת שכנים קבועה מראש',
    stem: r`בסדרה שכל איבריה חיוביים מתקיים $a_1 = 3$ ו־$a_n\cdot a_{n+1} = 6\cdot 4^{n}$ לכל $n$ טבעי.`,
    parts: [
      { prompt: r`הוכיחו שהאיברים במקומות האי־זוגיים הם סדרה הנדסית, וכך גם האיברים במקומות הזוגיים.`, answer: open(r`\frac{a_{n+2}}{a_n} = 4`), hints: [r`כתבו את הנתון גם עבור $n+1$.`, r`חלקו את שתי השוויוניות.`], solution: [r`$a_{n+1}a_{n+2} = 6\cdot4^{n+1}$ ו־$a_na_{n+1} = 6\cdot4^n$.`, r`נחלק: $\dfrac{a_{n+2}}{a_n} = 4$. היחס בין איברים שמרחקם $2$ קבוע, ולכן כל אחת משתי הסדרות הנדסית עם מנה $4$.`] },
      { prompt: r`חשבו את $a_2$.`, answer: num(8), hints: [r`הציבו $n=1$.`], solution: [r`$a_1a_2 = 24 \Rightarrow a_2 = 8$.`] },
      { prompt: r`חשבו את סכום $10$ האיברים הראשונים.`, answer: num(3751), hints: [r`חמישה איברים במקומות אי־זוגיים וחמישה בזוגיים.`], solution: [r`אי־זוגיים: $\dfrac{3(4^5-1)}{3} = 1023$.`, r`זוגיים: $\dfrac{8(4^5-1)}{3} = 8\cdot341 = 2728$.`, r`הסכום: $3751$. הסדרה כולה אינה הנדסית, כי $\frac83\neq\frac{12}{8}$.`] },
    ],
  },
  {
    id: 'sequences-24', topic, lesson: 'sequences/04-recursion-and-subsequences', unit: 'sequences/04-recursion-and-subsequences/04-combined', level: 4, title: 'נסיגה עם שבר',
    stem: r`סדרה מוגדרת על ידי $a_1 = \dfrac12$, $a_{n+1} = \dfrac{a_n}{3-2a_n}$. מגדירים $b_n = \dfrac{1}{a_n}-1$.`,
    parts: [
      { prompt: r`הוכיחו ש־$b_n$ סדרה הנדסית.`, answer: open(r`b_{n+1} = 3b_n,\ b_1 = 1`), hints: [r`הפכו את כלל הנסיגה: מהו $\dfrac{1}{a_{n+1}}$?`, r`$\dfrac{3-2a_n}{a_n} = \dfrac3{a_n}-2$.`], solution: [r`$\dfrac1{a_{n+1}} = \dfrac{3-2a_n}{a_n} = \dfrac{3}{a_n}-2$.`, r`$b_{n+1} = \dfrac3{a_n}-3 = 3\left(\dfrac1{a_n}-1\right) = 3b_n$.`, r`$b_1 = 2-1 = 1\ne0$, ולכן $b_n$ הנדסית עם $q=3$.`] },
      { prompt: r`חשבו את $a_5$.`, answer: num(1 / 82, r`\frac{1}{82}`), hints: [r`$b_5 = 3^4$.`], solution: [r`$b_n = 3^{n-1}$, ולכן $a_n = \dfrac{1}{3^{n-1}+1}$.`, r`$a_5 = \dfrac1{81+1} = \dfrac1{82}$.`] },
      { prompt: r`חשבו את $\dfrac1{a_1}+\dfrac1{a_2}+\cdots+\dfrac1{a_7}$.`, answer: num(1100), hints: [r`$\dfrac{1}{a_n} = b_n+1$.`], solution: [r`$\sum\dfrac1{a_n} = \sum 3^{n-1}+7 = \dfrac{3^7-1}{2}+7$.`, r`$= 1093+7 = 1100$.`] },
    ],
  },
  {
    id: 'sequences-25', topic, lesson: 'sequences/04-recursion-and-subsequences', unit: 'sequences/04-recursion-and-subsequences/04-combined', level: 4, title: 'סדרה אינסופית, זוגיים וסימנים',
    stem: r`בסדרה הנדסית אינסופית מתכנסת, סכום כל האיברים הוא $27$. אם הופכים את הסימן של כל האיברים במקומות הזוגיים, הסכום הוא $13.5$.`,
    parts: [
      { prompt: r`מצאו את $q$.`, answer: num(1 / 3, r`\frac{1}{3}`), hints: [r`הסדרה עם הסימנים ההפוכים היא הנדסית עם מנה $-q$.`, r`חלקו את שני הסכומים זה בזה.`], solution: [r`$\dfrac{a_1}{1-q} = 27$, $\dfrac{a_1}{1+q} = 13.5$. שתיהן מתכנסות, כי $|-q| = |q|<1$.`, r`נחלק: $\dfrac{1+q}{1-q} = 2 \Rightarrow 1+q = 2-2q \Rightarrow q=\dfrac13$.`] },
      { prompt: r`מצאו את $a_1$.`, answer: num(18), hints: [r`הציבו בסכום הראשון.`], solution: [r`$a_1 = 27\cdot\dfrac23 = 18$.`] },
      { prompt: r`חשבו את סכום ריבועי האיברים במקומות הזוגיים.`, answer: num(36.45, r`\frac{729}{20}`), hints: [r`האיבר הראשון הוא $a_2^2$.`, r`מ־$a_2^2$ ל־$a_4^2$ כופלים ב־$q^4$.`], solution: [r`$a_2 = 6$, ולכן האיבר הראשון הוא $36$. המנה היא $q^4 = \dfrac1{81}$.`, r`$S = \dfrac{36}{1-\frac1{81}} = \dfrac{36\cdot81}{80} = \dfrac{729}{20} = 36.45$.`] },
      { prompt: r`מהו המספר הקטן ביותר של איברים ראשונים שסכומם גדול מ־$26.99$?`, answer: num(8), hints: [r`$S-S_n = S\cdot q^n$.`, r`פתרו $27\cdot\left(\frac13\right)^n<0.01$.`], solution: [r`נדרוש שהשארית קטנה מ־$0.01$: $\dfrac{27}{3^n}<0.01 \Rightarrow 3^n>2700$.`, r`$3^7 = 2187$, $3^8 = 6561$, ולכן $n=8$.`] },
    ],
  },
] as Exercise[];
