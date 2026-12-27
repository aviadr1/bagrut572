import type { FormulaGroup } from '../../formulas';

const R = String.raw, L = 'g10-functions';
const formulas: FormulaGroup[] = [
  { id: 'g10-functions', title: 'פונקציות: ישר, פרבולה וסימטריה', topic: 'g10-functions', items: [
    { title: 'שיפוע של ישר דרך שתי נקודות', tex: R`m=\frac{y_2-y_1}{x_2-x_1}`, official: true, link: `${L}/02-linear-and-quadratic/01-linear`, note: R`בנוסחה $f(x)=mx+b$ המספר $b$ הוא הגובה על ציר $y$.`, keys: 'קו ישר קצב' },
    { title: 'קודקוד של פרבולה', tex: R`x=-\frac{b}{2a}`, link: `${L}/02-linear-and-quadratic/02-vertex`, note: 'את הגובה מוצאים בהצבה. זה גם ציר הסימטריה, באמצע בין שתי נקודות האפס.', keys: 'מינימום מקסימום ציר סימטריה' },
    { title: 'בדיקת פונקציה זוגית', tex: R`f(-x)=f(x)`, link: `${L}/03-powers-and-parity/03-parity`, note: R`לכל $x$ בתחום. הגרף סימטרי ביחס לציר $y$.`, keys: 'סימטריה זוגיות' },
    { title: 'בדיקת פונקציה אי־זוגית', tex: R`f(-x)=-f(x)`, link: `${L}/03-powers-and-parity/03-parity`, note: 'לכל מספר בתחום. הגרף נשאר אותו דבר אחרי חצי סיבוב סביב הראשית.', keys: 'סימטריה זוגיות' },
  ] },
  { id: 'g10-functions-moves', title: 'פונקציות: שינויים בגרף', topic: 'g10-functions', items: [
    { title: 'הזזה למעלה ולמטה', tex: R`f(x)+k:\ (a,b)\to(a,b+k)`, link: `${L}/04-transformations/01-vertical-shift`, note: 'נקודות האפס משתנות. מקום הקיצון נשאר.', keys: 'הזזה אנכית' },
    { title: 'הזזה ימינה ושמאלה', tex: R`f(x-p):\ (a,b)\to(a+p,b)`, link: `${L}/04-transformations/02-horizontal-shift`, note: R`הגרף זז אל ה־$x$ שמאפס את הסוגריים.`, keys: 'הזזה אופקית' },
    { title: 'שיקוף בציר x', tex: R`-f(x):\ (a,b)\to(a,-b)`, link: `${L}/04-transformations/03-reflections`, note: 'מינימום הופך למקסימום.', keys: 'שיקוף איקס' },
    { title: 'שיקוף בציר y', tex: R`f(-x):\ (a,b)\to(-a,b)`, link: `${L}/04-transformations/03-reflections`, note: 'הסוג של כל קיצון נשמר. ימין ושמאל מתחלפים.', keys: 'שיקוף איפסילון' },
    { title: 'מתיחה וכיווץ של הגבהים', tex: R`c\cdot f(x):\ (a,b)\to(a,c\,b)`, link: `${L}/04-transformations/04-stretch`, note: 'נקודות האפס לא זזות. מקדם שלילי הוא גם שיקוף.', keys: 'מתיחה כיווץ כפל' },
    { title: 'ערך מוחלט של פונקציה', tex: R`|f(x)|=\begin{cases}f(x)&f(x)\ge0\\-f(x)&f(x)\lt0\end{cases}`, link: `${L}/05-absolute-value/02-absolute-of-function`, note: R`מה שמתחת לציר $x$ מתקפל למעלה.`, keys: 'קיפול' },
    { title: 'ערך מוחלט כמרחק', tex: R`|x-p|\lt d\iff p-d\lt x\lt p+d`, link: `${L}/05-absolute-value/01-absolute-x`, note: R`$|x-p|$ הוא המרחק של $x$ מ־$p$.`, keys: 'מרחק אי שוויון' },
  ] },
];
export default formulas;
