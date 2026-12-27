import { fig, foot } from '../topics/g10-geometry/geo.ts';
import type { ExamPart } from '../mock-exams.ts';
import type { Figure } from '../types.ts';
import { about, angle, atan, n, open, p, pick, plot, R, rad, test } from './make.ts';

const H1 = 6 * Math.tan(rad(55)), CX = 14 - 9 / Math.tan(rad(48));
const small = (alt: string, f: string): Figure => plot(alt, [-1.5, 5.5], [-5, 5], { numbers: false, curves: [{ f, color: 2 }] });
const withFigure = (x: ExamPart, solutionFigure: Figure): ExamPart => ({ ...x, solutionFigure });

export default [
  test('g10-test-3a', 'גרסה א', 'טרפז שווה שוקיים, משולש לפי שיפועים, חקירה של פולינום ממעלה שלישית, תכונות של פונקציה מתוך גרף הנגזרת.', { minutes: 90 }, [
    {
      title: 'טרפז שווה שוקיים',
      stem: R`בטרפז שווה שוקיים $ABCD$ ($AB\parallel DC$) נתון $AB=20$ ס״מ, $DC=8$ ס״מ ו־$\sphericalangle DAB=55^\circ$. עגלו כל תשובה לשתי ספרות אחרי הנקודה.`,
      figure: fig('טרפז שווה שוקיים ABCD. AB=20, DC=8, הזווית ב־A היא 55 מעלות, והאלכסון AC מצויר', { A: [0, 0], B: [20, 0], C: [14, H1], D: [6, H1] }, { poly: ['ABCD'], seg: ['AC2-'], ang: ['BAD=55°'], len: ['AB=20', 'DC=8'], tick: ['AD BC'] }),
      parts: [
        p(6, 'trig/03-shapes/03-trapezoid', R`חשבו את אורך השוק $AD$.`, about(6 / Math.cos(rad(55))),
          R`מורידים גובה $DE$ אל $AB$. הטרפז שווה שוקיים, ולכן $AE=\dfrac{20-8}2=6$ ס״מ.`, R`במשולש $AED$: $\cos55^\circ=\dfrac6{AD}$, ולכן $AD=\dfrac6{\cos55^\circ}\approx10.46$ ס״מ.`),
        p(6, 'trig/03-shapes/03-trapezoid', R`חשבו את שטח הטרפז.`, about(14 * H1, 0.3),
          R`$DE=6\tan55^\circ\approx8.569$ ס״מ.`, R`$\begin{aligned}S&=\dfrac{(20+8)\cdot DE}2\\&=14\cdot6\tan55^\circ\\&\approx119.96\end{aligned}$ סמ״ר.`),
        p(7, 'trig/01-ratios/03-find-an-angle', R`חשבו את הזווית שבין האלכסון $AC$ לבסיס $AB$.`, angle(atan(H1 / 14)),
          R`מורידים גובה $CF$ אל $AB$. $FB=6$, ולכן $AF=20-6=14$ ס״מ, ו־$CF=DE\approx8.569$ ס״מ.`, R`$\tan\sphericalangle CAB=\dfrac{8.569}{14}\approx0.612$, ולכן $\sphericalangle CAB\approx31.47^\circ$.`),
        p(6, 'trig/03-shapes/01-isosceles', R`האלכסונים נפגשים בנקודה $O$. חשבו את הזווית **החדה** שביניהם.`, angle(2 * atan(H1 / 14)),
          R`הטרפז סימטרי, ולכן גם $\sphericalangle DBA\approx31.47^\circ$, והמשולש $AOB$ שווה שוקיים.`, R`$\begin{aligned}\sphericalangle AOB&=180^\circ-2\cdot31.47^\circ\\&=117.06^\circ\end{aligned}$. זו זווית קהה.`, R`הזווית החדה היא הזווית הצמודה לה: $180^\circ-117.06^\circ=62.94^\circ$.`),
      ],
    },
    {
      title: 'זוויות מתוך שיפועים',
      stem: R`נתונות הנקודות $A(-1,2)$, $B(7,6)$ ו־$C(2,11)$.`,
      figure: fig('המשולש ABC במערכת צירים, עם הקודקודים A(-1,2), B(7,6), C(2,11)', { A: [-1, 2], B: [7, 6], C: [2, 11] }, { poly: ['ABC'] }, { x: [-3.5, 9.5], y: [-1.2, 12.4] }),
      parts: [
        p(6, 'lines/05-slope-and-angle/01-tangent', R`חשבו את הזווית שהישר $AB$ יוצר עם הכיוון החיובי של ציר $x$.`, angle(atan(0.5)),
          R`$m_{AB}=\dfrac{6-2}{7-(-1)}=\dfrac12$.`, R`השיפוע הוא הטנגנס של הזווית: $\tan\alpha=\dfrac12$, ולכן $\alpha\approx26.57^\circ$.`),
        p(7, 'lines/05-slope-and-angle/02-between-lines', R`חשבו את $\sphericalangle BAC$. עגלו למעלה שלמה.`, { kind: 'number', value: 45, display: R`45^\circ`, tol: 0.1 },
          R`$m_{AC}=\dfrac{11-2}{2-(-1)}=3$, ולכן הזווית של $AC$ עם הציר היא בערך $71.57^\circ$.`, R`שני הישרים עולים מ־$A$, ולכן מחסרים: $71.57^\circ-26.57^\circ=45^\circ$.`),
        p(6, 'trig/03-shapes/04-area-with-sine', R`חשבו את שטח המשולש $ABC$.`, { kind: 'number', value: 30, display: '30', tol: 0.06 },
          R`$AB=\sqrt{8^2+4^2}=\sqrt{80}$ ו־$AC=\sqrt{3^2+9^2}=\sqrt{90}$.`, R`$\begin{aligned}S&=\dfrac12\cdot\sqrt{80}\cdot\sqrt{90}\cdot\sin45^\circ\\&=\dfrac12\cdot\sqrt{7200}\cdot\dfrac{\sqrt2}2\\&=30\end{aligned}$.`),
        p(6, 'trig/02-values/02-special-angles', R`$BH$ הוא הגובה לצלע $AC$. חשבו את אורכו, ותנו ערך מדויק.`, n(Math.sqrt(40), R`2\sqrt{10}`),
          R`המשולש $ABH$ ישר זווית ב־$H$, והזווית ב־$A$ היא $45^\circ$: $BH=AB\cdot\sin45^\circ$.`, R`$\begin{aligned}BH&=\sqrt{80}\cdot\dfrac{\sqrt2}2\\&=\sqrt{40}\\&=2\sqrt{10}\end{aligned}$.`, R`בדיקה: $\dfrac{AC\cdot BH}2=\dfrac{\sqrt{90}\cdot\sqrt{40}}2=30$, כמו השטח בסעיף ג.`),
      ],
    },
    {
      title: 'חקירה של פולינום ממעלה שלישית',
      stem: R`נתונה הפונקציה $f(x)=6x^2-x^3$.`,
      parts: [
        p(4, 'functions/01-read-a-graph/02-zeros-and-sign', R`מצאו את נקודות החיתוך של הגרף עם הצירים.`, open(R`$(0,0)$ ו־$(6,0)$`),
          R`$6x^2-x^3=x^2(6-x)=0$, ולכן $x=0$ או $x=6$.`, R`$f(0)=0$, ולכן החיתוך עם ציר $y$ הוא גם $(0,0)$.`),
        p(8, 'derivative/04-investigation/02-extrema', R`מצאו את נקודות הקיצון של $f$ ואת סוגן, וכתבו את תחומי העלייה והירידה.`, open(R`מינימום $(0,0)$, מקסימום $(4,32)$. עולה כאשר $0\lt x\lt4$, יורדת כאשר $x\lt0$ או $x\gt4$`),
          R`$\begin{aligned}f'(x)&=12x-3x^2\\&=3x(4-x)\end{aligned}$. הנגזרת מתאפסת ב־$x=0$ וב־$x=4$.`, R`סימן הנגזרת: $f'(-1)=-15$, $f'(1)=9$, $f'(5)=-15$. כלומר $f$ יורדת, עולה ושוב יורדת.`, R`לכן ב־$x=0$ יש מינימום, $f(0)=0$, וב־$x=4$ יש מקסימום, $f(4)=96-64=32$.`),
        withFigure(p(4, 'derivative/04-investigation/03-sketch', R`שרטטו סקיצה של הגרף.`, open('יורדת עד הראשית, עולה עד $(4,32)$, ויורדת דרך $(6,0)$'),
          R`משמאל הגרף יורד עד הראשית ונוגע שם בציר $x$.`, R`משם הוא עולה עד $(4,32)$, יורד, חותך את הציר ב־$(6,0)$ וממשיך לרדת.`),
          plot('הגרף יורד עד הראשית, עולה עד (4,32) ויורד דרך (6,0)', [-3, 7.5], [-24, 42], { curves: [{ f: '6x^2-x^3', label: 'f', labelAt: [5.5, 20] }], points: [{ at: [0, 0] }, { at: [4, 32] }, { at: [6, 0] }] })),
        p(5, 'derivative/04-investigation/05-number-of-solutions', R`לאילו ערכים של $k$ יש למשוואה $f(x)=k$ שלושה פתרונות שונים?`, open(R`0\lt k\lt32`),
          R`מעבירים ישר אופקי בגובה $k$. הוא חותך את הגרף שלוש פעמים רק כשהוא בין גובה המינימום לגובה המקסימום.`, R`לכן $0\lt k\lt32$. ב־$k=0$ וב־$k=32$ יש רק שני פתרונות.`),
        p(4, 'derivative/04-investigation/04-closed-interval', R`בתחום $-2\le x\le3$, מהו הערך הגדול ביותר של $f$ ומהו הקטן ביותר? באילו נקודות הם מתקבלים?`, open(R`הגדול $32$ ב־$x=-2$, הקטן $0$ ב־$x=0$`),
          R`בודקים את הקצוות ואת הקיצון שבתוך התחום: $f(-2)=24+8=32$, $f(0)=0$, $f(3)=54-27=27$.`, R`הערך הגדול ביותר הוא $32$, והוא מתקבל בקצה $x=-2$. הנקודה $x=4$ מחוץ לתחום.`, R`הערך הקטן ביותר הוא $0$, ב־$x=0$.`),
      ],
    },
    {
      title: 'הפונקציה מתוך גרף הנגזרת',
      stem: R`$f$ היא פולינום ממעלה שלישית. בציור הגרף של **הנגזרת** $f'$. היא חותכת את ציר $x$ ב־$-2$ וב־$0$, והקודקוד שלה הוא $(-1,-3)$.`,
      figure: plot('הגרף של הנגזרת: פרבולה פתוחה כלפי מעלה, שחותכת את ציר x במינוס 2 ובראשית, והקודקוד שלה (-1,-3)', [-4, 2], [-5, 7], { numbers: false, yName: "f'(x)", curves: [{ f: '3x^2+6x', color: 2, label: "f'", labelAt: [0.95, 4.6] }], points: [{ at: [-2, 0], label: '(-2,0)', pos: 'sw' }, { at: [0, 0], label: '(0,0)', pos: 'se' }, { at: [-1, -3], label: '(-1,-3)', pos: 'se' }] }),
      parts: [
        p(7, 'derivative/05-derivative-graph/02-from-derivative', R`כתבו את תחומי העלייה והירידה של $f$, ואת שיעורי ה־$x$ של נקודות הקיצון שלה עם הסוג של כל אחת. נמקו לפי הציור.`, open(R`עולה כאשר $x\lt-2$ או $x\gt0$, יורדת כאשר $-2\lt x\lt0$. מקסימום ב־$x=-2$, מינימום ב־$x=0$`),
          R`$f$ עולה היכן ש־$f'$ מעל ציר $x$: $x\lt-2$ או $x\gt0$. היא יורדת היכן ש־$f'$ מתחת לציר: $-2\lt x\lt0$.`, R`ב־$x=-2$ הנגזרת עוברת מחיובית לשלילית, ולכן יש שם מקסימום.`, R`ב־$x=0$ היא עוברת משלילית לחיובית, ולכן יש שם מינימום.`),
        p(6, 'derivative/05-derivative-graph/03-combined', R`נתון $f(-1)=0$. מצאו את משוואת המשיק לגרף של $f$ בנקודה שבה $x=-1$.`, open(R`y=-3x-3`),
          R`שיפוע המשיק הוא הגובה של $f'$ ב־$x=-1$, כלומר $-3$.`, R`המשיק עובר בנקודה $(-1,0)$ שעל הגרף של $f$: $y=-3(x+1)=-3x-3$.`, R`הנקודה $(-1,-3)$ שייכת לגרף של $f'$, ולא לגרף של $f$.`),
        p(5, 'derivative/03-tangent/02-given-slope', R`כמה משיקים לגרף של $f$ מקבילים לישר $y=5x$? וכמה מקבילים לישר $y=-5x$? הסבירו לפי הציור.`, open('שניים, ואף אחד'),
          R`מחפשים כמה פעמים הגובה של $f'$ הוא $5$. הישר $y=5$ חותך את הפרבולה פעמיים, ולכן יש שני משיקים.`, R`הגובה הנמוך ביותר של $f'$ הוא $-3$, ולכן השיפוע $-5$ לא מתקבל. אין משיק כזה.`),
        withFigure(p(7, 'derivative/05-derivative-graph/03-combined', R`נתון גם $f(-2)=2$ ו־$f(0)=-2$. שרטטו סקיצה של $f$, וקבעו כמה נקודות חיתוך יש לה עם ציר $x$.`, open(R`מקסימום $(-2,2)$, מינימום $(0,-2)$, שלוש נקודות חיתוך`),
          R`הגרף עולה עד המקסימום $(-2,2)$, יורד דרך $(-1,0)$ עד המינימום $(0,-2)$ ואז עולה.`, R`המקסימום מעל ציר $x$ והמינימום מתחתיו, ולכן הגרף חוצה את הציר פעם אחת בכל קטע: לפני $-2$, בין $-2$ ל־$0$, ואחרי $0$. יחד שלוש פעמים.`),
          plot('הגרף של f: מקסימום (-2,2), מינימום (0,-2), ושלוש נקודות חיתוך עם ציר x', [-4, 2], [-5, 5], { curves: [{ f: 'x^3+3x^2-2', label: 'f', labelAt: [1.2, 2.6] }], points: [{ at: [-2, 2] }, { at: [-1, 0] }, { at: [0, -2] }] })),
      ],
    },
  ]),
  test('g10-test-3b', 'גרסה ב', 'טרפז ישר זווית, משולש לפי זוויות עם הציר, חקירה של פולינום זוגי, בחירת גרף הנגזרת ומשיק.', { minutes: 90 }, [
    {
      title: 'טרפז ישר זווית',
      stem: R`בטרפז $ABCD$ ($AB\parallel DC$) נתון $\sphericalangle A=\sphericalangle D=90^\circ$, $AB=14$ ס״מ, $AD=9$ ס״מ ו־$\sphericalangle ABC=48^\circ$. עגלו כל תשובה לשתי ספרות אחרי הנקודה.`,
      figure: fig('טרפז ישר זווית ABCD. AB=14, AD=9, הזוויות ב־A וב־D ישרות, והזווית ב־B היא 48 מעלות. האלכסון BD מצויר', { A: [0, 0], B: [14, 0], C: [CX, 9], D: [0, 9] }, { poly: ['ABCD'], seg: ['BD2-'], right: ['BAD', 'ADC'], ang: ['ABC=48°'], len: ['AB=14', 'AD=9'] }),
      parts: [
        p(5, 'trig/03-shapes/03-trapezoid', R`חשבו את אורך השוק $BC$.`, about(9 / Math.sin(rad(48))),
          R`מורידים גובה $CE$ אל $AB$. $CE=AD=9$ ס״מ.`, R`במשולש $CEB$: $\sin48^\circ=\dfrac9{BC}$, ולכן $BC=\dfrac9{\sin48^\circ}\approx12.11$ ס״מ.`),
        p(6, 'trig/03-shapes/03-trapezoid', R`חשבו את אורך הבסיס $DC$.`, about(CX),
          R`$\tan48^\circ=\dfrac9{EB}$, ולכן $EB=\dfrac9{\tan48^\circ}\approx8.10$ ס״מ.`, R`$DC=AE=14-8.10\approx5.90$ ס״מ.`),
        p(7, 'trig/01-ratios/03-find-an-angle', R`חשבו את $\sphericalangle DBC$.`, angle(48 - atan(9 / 14)),
          R`במשולש $ABD$ הזווית ב־$A$ ישרה: $\tan\sphericalangle ABD=\dfrac9{14}$, ולכן $\sphericalangle ABD\approx32.74^\circ$.`, R`$\begin{aligned}\sphericalangle DBC&=48^\circ-32.74^\circ\\&=15.26^\circ\end{aligned}$.`),
        p(7, 'trig/03-shapes/05-obtuse-angle', R`חשבו את המרחק מ־$D$ אל הישר $BC$, כלומר את אורך האנך מ־$D$ אל הישר.`, about(CX * Math.sin(rad(48))),
          R`נסמן ב־$H$ את רגל האנך. $\sphericalangle DCB=180^\circ-48^\circ=132^\circ$ קהה, ולכן $H$ על ההמשך של $BC$ מעבר ל־$C$.`, R`במשולש $DHC$, הישר זווית ב־$H$: $\sphericalangle DCH=180^\circ-132^\circ=48^\circ$, ו־$DC\approx5.896$ ס״מ.`, R`$DH=DC\cdot\sin48^\circ\approx4.38$ ס״מ.`, R`דרך אחרת: במשולש $DHB$ מתקיים $DH=BD\cdot\sin15.26^\circ$, עם $BD=\sqrt{14^2+9^2}\approx16.64$.`),
      ].map((x, i) => (i === 3 ? withFigure(x, fig('הטרפז, והאנך DH מ־D אל ההמשך של BC מעבר ל־C', { A: [0, 0], B: [14, 0], C: [CX, 9], D: [0, 9], H: foot([0, 9], [14, 0], [CX, 9]) }, { poly: ['ABCD'], seg: ['CH5-', 'DH2'], right: ['DHC'], ang: ['ABC=48°'] })) : x)),
    },
    {
      title: 'ישרים לפי הזווית עם הציר',
      stem: R`הישר $\ell$ עובר בנקודה $A(-2,0)$ ויוצר זווית של $30^\circ$ עם הכיוון החיובי של ציר $x$. הנקודה $C$ נמצאת על $\ell$, ושיעור ה־$x$ שלה הוא $4$. הישר $k$ עובר ב־$C$ ויוצר זווית של $120^\circ$ עם הכיוון החיובי של ציר $x$. הוא חותך את ציר $x$ בנקודה $B$. תנו ערכים מדויקים, אלא אם נאמר אחרת.`,
      figure: fig('משולש ABC. A ו־B על ציר x, C מעל הציר, הזווית ב־A היא 30 מעלות', { A: [-2, 0], B: [6, 0], C: [4, 2 * Math.sqrt(3)] }, { poly: ['ABC'], ang: ['BAC=30°'], name: { A: 250, B: 290, C: 80 } }, { x: [-4, 8], y: [-1.6, 5.4] }),
      parts: [
        p(6, 'lines/05-slope-and-angle/01-tangent', R`מצאו את משוואת הישר $\ell$ ואת שיעור ה־$y$ של $C$.`, open(R`$y=\dfrac{\sqrt3}3(x+2)$, $y_C=2\sqrt3$`),
          R`השיפוע הוא $\tan30^\circ=\dfrac{\sqrt3}3$. הישר עובר ב־$(-2,0)$: $y=\dfrac{\sqrt3}3(x+2)$.`, R`$y_C=\dfrac{\sqrt3}3\cdot6=2\sqrt3$.`),
        p(6, 'lines/05-slope-and-angle/01-tangent', R`מצאו את שיעור ה־$x$ של $B$.`, n(6),
          R`הזווית $120^\circ$ קהה, ולכן הישר יורד. השיפוע שלו הוא $-\tan60^\circ=-\sqrt3$.`, R`$k$: $y-2\sqrt3=-\sqrt3(x-4)$.`, R`$y=0$: $-2\sqrt3=-\sqrt3(x-4)$, ולכן $x-4=2$ ו־$x=6$.`),
        p(6, 'lines/03-two-lines/02-perpendicular', R`הוכיחו ש־$\sphericalangle ACB=90^\circ$, וחשבו את שטח המשולש $ABC$.`, open(R`$\dfrac{\sqrt3}3\cdot(-\sqrt3)=-1$, והשטח $8\sqrt3$`),
          R`מכפלת השיפועים: $\dfrac{\sqrt3}3\cdot(-\sqrt3)=-1$, ולכן $\ell\perp k$ ו־$\sphericalangle ACB=90^\circ$.`, R`$AB=8$ על ציר $x$, והגובה מ־$C$ הוא $2\sqrt3$. $S=\dfrac{8\cdot2\sqrt3}2=8\sqrt3$.`),
        p(7, 'lines/05-slope-and-angle/02-between-lines', R`$M$ היא אמצע $CB$. חשבו את $\sphericalangle CAM$. עגלו לשתי ספרות אחרי הנקודה.`, angle(30 - atan(Math.sqrt(3) / 7)),
          R`$\begin{aligned}&M\left(\dfrac{4+6}2,\dfrac{2\sqrt3+0}2\right)\\&=(5,\sqrt3)\end{aligned}$.`, R`$\begin{aligned}m_{AM}&=\dfrac{\sqrt3}{5-(-2)}\\&=\dfrac{\sqrt3}7\\&\approx0.2474\end{aligned}$, ולכן $AM$ יוצר עם הציר זווית של $13.90^\circ$.`, R`$\begin{aligned}\sphericalangle CAM&=30^\circ-13.90^\circ\\&=16.10^\circ\end{aligned}$.`),
      ],
    },
    {
      title: 'חקירה של פולינום זוגי',
      stem: R`נתונה הפונקציה $f(x)=-x^4+8x^2+9$.`,
      parts: [
        p(6, 'algebra/03-equations/05-substitution', R`הראו ש־$f$ זוגית, ומצאו את נקודות החיתוך של הגרף עם הצירים.`, open(R`$(-3,0)$, $(3,0)$, $(0,9)$`),
          R`$\begin{aligned}f(-x)&=-(-x)^4+8(-x)^2\\&\quad+9=f(x)\end{aligned}$, ולכן $f$ זוגית.`, R`עם ציר $y$: $f(0)=9$.`, R`עם ציר $x$: מציבים $t=x^2$ ומקבלים $-t^2+8t+9=0$, כלומר $t^2-8t-9=0$ ו־$(t-9)(t+1)=0$.`, R`$x^2=9$ נותן $x=\pm3$. $x^2=-1$ בלתי אפשרי.`),
        p(8, 'derivative/04-investigation/02-extrema', R`מצאו את נקודות הקיצון של $f$ ואת סוגן, וכתבו את תחומי העלייה והירידה.`, open(R`מקסימום $(-2,25)$ ו־$(2,25)$, מינימום $(0,9)$. עולה כאשר $x\lt-2$ או $0\lt x\lt2$, יורדת כאשר $-2\lt x\lt0$ או $x\gt2$`),
          R`$\begin{aligned}f'(x)&=-4x^3+16x\\&=-4x(x^2-4)\end{aligned}$. הנגזרת מתאפסת ב־$x=0$ וב־$x=\pm2$.`, R`סימן הנגזרת: $f'(-3)=60$, $f'(-1)=-12$, $f'(1)=12$, $f'(3)=-60$.`, R`לכן יש מקסימום ב־$x=\pm2$, $f(\pm2)=-16+32+9=25$, ומינימום ב־$x=0$, $f(0)=9$.`),
        withFigure(p(4, 'derivative/04-investigation/03-sketch', R`שרטטו סקיצה של הגרף.`, open('שתי גבעות סימטריות סביב ציר $y$'),
          R`הגרף סימטרי סביב ציר $y$: שתי גבעות בגובה $25$, ביניהן מינימום בגובה $9$, וחיתוך עם ציר $x$ ב־$\pm3$.`),
          plot('שתי גבעות בגובה 25, מינימום (0,9) וחיתוך עם ציר x במינוס 3 וב־3', [-4, 4], [-14, 33], { curves: [{ f: '-x^4+8x^2+9', label: 'f', labelAt: [2.9, 14] }], points: [{ at: [-2, 25] }, { at: [2, 25] }, { at: [0, 9] }, { at: [-3, 0] }, { at: [3, 0] }] })),
        p(3, 'derivative/04-investigation/05-number-of-solutions', R`לאיזה ערך של $k$ יש למשוואה $f(x)=k$ בדיוק שלושה פתרונות?`, n(9),
          R`ישר אופקי פוגש את הגרף בשלוש נקודות רק כשהוא עובר במינימום $(0,9)$ וחותך פעם אחת כל צד חיצוני. לכן $k=9$.`),
        p(4, 'derivative/04-investigation/04-closed-interval', R`בתחום $-1\le x\le3$, מהו הערך הגדול ביותר של $f$ ומהו הקטן ביותר? באילו נקודות הם מתקבלים?`, open(R`הגדול $25$ ב־$x=2$, הקטן $0$ ב־$x=3$`),
          R`בודקים קצוות ונקודות קיצון שבתוך התחום: $f(-1)=16$, $f(0)=9$, $f(2)=25$, $f(3)=0$.`, R`הגדול ביותר הוא $25$. הקטן ביותר הוא $0$, והוא מתקבל בקצה ולא במינימום המקומי.`),
      ],
    },
    {
      title: 'איזה גרף הוא הנגזרת',
      stem: R`בציור הגרף של $f$, פולינום ממעלה שלישית. נקודות הקיצון שלו הן $(1,0)$ ו־$(3,4)$.`,
      figure: plot('גרף שיורד עד (1,0), עולה עד (3,4) ויורד אחר כך', [-1, 5], [-3, 7], { numbers: false, curves: [{ f: '-x^3+6x^2-9x+4', label: 'f', labelAt: [4.05, 2.4] }], points: [{ at: [1, 0], label: '(1,0)', pos: 'se' }, { at: [3, 4], label: '(3,4)' }] }),
      parts: [
        { ...p(5, 'derivative/05-derivative-graph/01-from-f', R`איזה מהגרפים הוא הגרף של $f'$?`, pick(2, 'I', 'II', 'III', 'IV'),
          R`$f$ יורדת לפני $1$, עולה בין $1$ ל־$3$ ויורדת אחרי $3$.`, R`לכן $f'$ שלילית, אחר כך חיובית בין $1$ ל־$3$, ושוב שלילית. זו פרבולה הפוכה שחותכת את ציר $x$ ב־$1$ וב־$3$: גרף III.`),
        optionFigures: [small('גרף I: פרבולה פתוחה כלפי מעלה, חותכת את ציר x בשתי נקודות', '1.5(x-1)(x-3)'), small('גרף II: ישר עולה', 'x-2'), small('גרף III: פרבולה הפוכה, חותכת את ציר x בשתי נקודות', '-1.5(x-1)(x-3)'), small('גרף IV: פרבולה הפוכה, נוגעת בציר x בנקודה אחת', '-0.6(x-3)^2')] },
        p(6, 'derivative/05-derivative-graph/01-from-f', R`סדרו מהקטן לגדול את $f'(0)$, $f'(2)$ ו־$f'(3)$. נמקו לפי הציור של $f$.`, open(R`f'(0)\lt f'(3)\lt f'(2)`),
          R`ב־$x=0$ הגרף יורד, ולכן $f'(0)\lt0$.`, R`ב־$x=3$ יש קיצון, ולכן $f'(3)=0$.`, R`ב־$x=2$ הגרף עולה, ולכן $f'(2)\gt0$.`),
        p(7, 'derivative/03-tangent/03-find-a-letter', R`נתון $f(x)=-x^3+ax^2-9x+4$. היעזרו בנקודת הקיצון $(1,0)$ ומצאו את $a$.`, n(6),
          R`$f'(x)=-3x^2+2ax-9$.`, R`ב־$x=1$ יש קיצון, ולכן $f'(1)=0$: $-3+2a-9=0$, ומכאן $a=6$.`, R`בדיקה: $f(1)=-1+6-9+4=0$, כמו בציור.`),
        p(7, 'derivative/03-tangent/01-at-a-point', R`מצאו את משוואת המשיק לגרף של $f$ ב־$x=2$, ואת שטח המשולש שהוא יוצר עם הצירים.`, open(R`$y=3x-4$, והשטח $\dfrac83$`),
          R`$f(2)=-8+24-18+4=2$ ו־$f'(2)=-12+24-9=3$.`, R`$y-2=3(x-2)$, ולכן $y=3x-4$.`, R`חיתוך עם הצירים: $(0,-4)$ ו־$\left(\dfrac43,0\right)$. השטח: $\dfrac12\cdot4\cdot\dfrac43=\dfrac83$.`),
      ],
    },
  ]),
];
