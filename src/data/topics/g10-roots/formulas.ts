import type { FormulaGroup } from '../../formulas';

const R = String.raw, L = 'g10-roots/';
const formulas: FormulaGroup[] = [
  { id: 'g10-roots', title: 'פונקציות שורש', topic: 'g10-roots', items: [
    { title: 'תחום של שורש', tex: R`\sqrt{f(x)}\;\Rightarrow\;f(x)\ge0`, link: L + '01-meet-root/02-domain', note: 'אפס מותר. התנאי הוא על כל מה שמתחת לשורש, לא על $x$.', keys: 'תחום הגדרה אי שוויון' },
    { title: 'נקודת ההתחלה של שורש מוזז', tex: R`y=a\sqrt{x-p}+k\;\Rightarrow\;(p,k)`, link: L + '01-meet-root/03-moved-root', note: 'אם $a$ חיובי הגרף עולה מהנקודה, ואם $a$ שלילי הוא יורד ממנה.', keys: 'הזזה קצה' },
    { title: 'העלאה בריבוע של משוואה', tex: R`A=B\;\Rightarrow\;A^2=B^2`, link: L + '02-equations/01-one-root', note: 'הכיוון ההפוך לא נכון: ייתכן $A=-B$. לכן מציבים כל תשובה במשוואה המקורית.', keys: 'משוואה עם שורש פתרון מיותר הצבה' },
    { title: 'ריבוע של סכום עם שורש', tex: R`(\sqrt x+a)^2=x+2a\sqrt x+a^2`, link: L + '02-equations/02-two-roots', note: 'האיבר האמצעי נשאר עם שורש.', keys: 'כפל מקוצר' },
    { title: 'הנגזרת של שורש איקס', tex: R`(\sqrt x)'=\frac1{2\sqrt x}`, link: L + '03-derivative/01-derivative-of-root', official: true, note: R`מוגדרת עבור $x\gt0$ בלבד.`, keys: 'גזירה' },
    { title: 'הנגזרת של שורש של ביטוי', tex: R`\left(\sqrt{f(x)}\right)'=\frac{f'(x)}{2\sqrt{f(x)}}`, link: L + '03-derivative/01-derivative-of-root', official: true, note: 'המכנה חיובי, ולכן הסימן של הנגזרת הוא הסימן של $f\'(x)$.', keys: 'גזירה נגזרת פנימית' },
    { title: 'הנגזרת של מכפלה עם שורש', tex: R`\left(u\sqrt v\right)'=u'\sqrt v+\frac{u\,v'}{2\sqrt v}`, link: L + '03-derivative/02-sum-and-product', note: R`אחרי מכנה משותף המונה הוא $2u'v+uv'$.`, keys: 'כלל המכפלה' },
  ] },
];
export default formulas;
