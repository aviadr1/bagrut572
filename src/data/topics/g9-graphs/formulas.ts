import type { FormulaGroup } from '../../formulas';

const R = String.raw;
const L = 'g9-graphs';

const formulas: FormulaGroup[] = [
  {
    id: 'g9-graphs',
    title: 'תכונות הגרף: חיתוכים, סימן ופתרונות',
    topic: 'g9-graphs',
    items: [
      {
        title: 'נקודות חיתוך של גרף עם הצירים',
        tex: R`\text{ציר }y:\ (0,f(0)),\qquad \text{ציר }x:\ f(x)=0`,
        link: `${L}/01-graph-properties/01-axes-and-extrema`,
        note: R`על ציר $y$ מציבים $x=0$. על ציר $x$ משווים את הפונקציה לאפס.`,
        keys: 'חיתוך ציר איקס ציר וואי נקודת אפס',
      },
      {
        title: 'חיוביות ושליליות של גרף',
        tex: R`f(x)\gt0 \text{ (מעל ציר }x\text{)},\qquad f(x)\lt0 \text{ (מתחת לציר }x\text{)}`,
        link: `${L}/01-graph-properties/02-monotone-and-sign`,
        note: R`הגבולות הם נקודות האפס, והתשובה נכתבת כאי־שוויונות של $x$.`,
        keys: 'חיובית שלילית סימן ציר איקס',
      },
      {
        title: 'מספר פתרונות של משוואה בעזרת קו אופקי',
        tex: R`f(x)=k \iff \text{חיתוך עם הישר } y=k`,
        link: `${L}/01-graph-properties/03-solutions-from-graph`,
        note: R`מספר הפתרונות משתנה בגבהי נקודות הקיצון.`,
        keys: 'קו אופקי מספר פתרונות פרמטר',
      },
    ],
  },
  {
    id: 'g9-graphs-parabola',
    title: 'הפונקציה הריבועית והפרבולה',
    topic: 'g9-graphs',
    items: [
      {
        title: 'הצורה הקודקודית של פרבולה',
        tex: R`y=a(x-p)^2+k,\qquad \text{קודקוד: }(p,k)`,
        link: `${L}/02-parabola/01-shifts`,
        note: R`הסוגריים מתאפסים ב־$x=p$. אם $a\gt0$ הקודקוד הוא מינימום, ואם $a\lt0$ מקסימום.`,
        keys: 'הזזה אופקית אנכית קודקודית פרבולה',
      },
      {
        title: 'קודקוד וציר סימטריה בצורה הסטנדרטית',
        tex: R`x_v=-\frac{b}{2a},\qquad y_v=f(x_v)`,
        official: true,
        link: `${L}/02-parabola/02-vertex-and-axes`,
        note: R`עבור $y=ax^2+bx+c$. ציר הסימטריה הוא גם האמצע בין שתי נקודות באותו גובה.`,
        keys: 'קודקוד ציר סימטריה פרבולה סטנדרטית',
      },
      {
        title: 'אמצע בין שתי נקודות סימטריות בפרבולה',
        tex: R`x_v=\frac{x_1+x_2}{2}`,
        link: `${L}/02-parabola/02-vertex-and-axes`,
        note: R`תקף לכל שתי נקודות על הפרבולה שיש להן אותו גובה $y$, ובפרט לנקודות האפס.`,
        keys: 'סימטריה ממוצע נקודות אפס',
      },
      {
        title: 'אורך קטע אנכי בין שני גרפים',
        tex: R`d(x)=f_{\text{עליון}}(x)-f_{\text{תחתון}}(x)`,
        link: `${L}/02-parabola/04-line-and-parabola`,
        note: R`עוטפים את הפונקציה התחתונה בסוגריים, ומחפשים את קודקוד הפרבולה שמתקבלת.`,
        keys: 'קטע אנכי מרחק מקסימלי ישר ופרבולה קיצון',
      },
    ],
  },
];

export default formulas;
