import type { FormulaGroup } from '../../formulas';

const T = 'g10-algebra' as const; const R = String.raw; const L = (s: string) => `g10-algebra/${s}`;
const formulas: FormulaGroup[] = [
  { id: 'g10-algebra', title: 'פירוק לגורמים', topic: T, items: [
    { title: 'גורם משותף', tex: R`ab+ac=a(b+c)`, note: 'הבדיקה הראשונה בכל פירוק. אחרי ההוצאה פותחים סוגריים בראש ובודקים.', link: L('01-factoring/01-common-factor') },
    { title: 'ריבוע של סכום ושל הפרש', tex: R`(a\pm b)^2=a^2\pm2ab+b^2`, note: 'האיבר האמצעי הוא שני מלבנים, ולכן כופלים ב־$2$.', official: true, link: L('01-factoring/02-short-formulas') },
    { title: 'הפרש ריבועים', tex: R`a^2-b^2=(a-b)(a+b)`, note: 'סכום של שני ריבועים לא מתפרק.', official: true, link: L('01-factoring/02-short-formulas') },
    { title: 'פירוק לפי סכום ומכפלה', tex: R`x^2+(m+n)x+mn=(x+m)(x+n)`, note: 'מחפשים שני מספרים לפי המכפלה, ואז בודקים את הסכום.', link: L('01-factoring/03-trinomial') },
  ] },
  { id: 'g10-algebra-powers', title: 'חזקות ושורשים', topic: T, items: [
    { title: 'כפל וחילוק של חזקות', tex: R`a^m\cdot a^n=a^{m+n},\quad\frac{a^m}{a^n}=a^{m-n}`, note: 'הבסיס חייב להיות אותו בסיס, ובחילוק $a\\ne0$.', official: true, link: L('02-powers-and-roots/01-power-rules') },
    { title: 'חזקה של חזקה, של מכפלה ושל מנה', tex: R`(a^m)^n=a^{mn},\quad(ab)^n=a^nb^n`, note: 'וגם $\\left(\\frac ab\\right)^n=\\frac{a^n}{b^n}$. בסכום זה לא נכון.', official: true, link: L('02-powers-and-roots/01-power-rules') },
    { title: 'מעריך אפס ומעריך שלילי', tex: R`a^0=1,\quad a^{-n}=\frac1{a^n}`, note: 'עבור $a\\ne0$. מעריך שלילי הופך את השבר, לא את הסימן.', official: true, link: L('02-powers-and-roots/01-power-rules') },
    { title: 'שורש של מכפלה ושל מנה', tex: R`\sqrt{ab}=\sqrt a\sqrt b,\quad\sqrt{\frac ab}=\frac{\sqrt a}{\sqrt b}`, note: 'עבור $a\\ge0$ ו־$b\\ge0$, ובמנה $b\\gt0$. שורש של סכום לא מתפצל.', link: L('02-powers-and-roots/02-product-and-quotient') },
    { title: 'הוצאת גורם מתוך שורש', tex: R`\sqrt{k^2m}=k\sqrt m`, note: 'עבור $k\\ge0$. מחפשים את הריבוע הגדול ביותר שמחלק את המספר.', link: L('02-powers-and-roots/03-in-and-out') },
  ] },
  { id: 'g10-algebra-equations', title: 'משוואה ריבועית', topic: T, items: [
    { title: 'נוסחת השורשים', tex: R`x_{1,2}=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`, note: 'קודם מביאים לצורה $ax^2+bx+c=0$, עם $a\\ne0$.', official: true, link: L('03-equations/03-quadratic-formula') },
    { title: 'מספר הפתרונות', tex: R`\Delta=b^2-4ac`, note: 'חיובי: שני פתרונות. אפס: פתרון אחד. שלילי: אין פתרון.', link: L('03-equations/04-number-of-solutions') },
    { title: 'מכפלה ששווה לאפס', tex: R`A\cdot B=0\iff A=0\ \text{או}\ B=0`, note: 'עובד רק כשבצד השני עומד $0$.', link: L('03-equations/02-zero-product') },
  ] },
  { id: 'g10-algebra-inequalities', title: 'אי־שוויונות', topic: T, items: [
    { title: 'כפל במספר שלילי', tex: R`a\lt b,\ k\lt0\ \Rightarrow\ ka\gt kb`, note: 'גם בחילוק במספר שלילי הסימן מתהפך.', link: L('05-inequalities/01-linear') },
    { title: 'סימן של פרבולה', tex: R`(x-m)(x-n)\lt0\iff m\lt x\lt n`, note: 'עבור $m\\lt n$. מחוץ לתחום הזה המכפלה חיובית.', link: L('05-inequalities/02-quadratic') },
  ] },
  { id: 'g10-algebra-fractions', title: 'שברים אלגבריים', topic: T, items: [
    { title: 'צמצום שבר', tex: R`\frac{ac}{bc}=\frac ab,\quad b,c\ne0`, note: 'מצמצמים רק גורם של כל המונה ושל כל המכנה.', link: L('06-fractions/01-simplify') },
    { title: 'חיבור שברים', tex: R`\frac ab+\frac cd=\frac{ad+bc}{bd}`, note: 'אם למכנים יש גורם משותף, המכנה המשותף קטן יותר מ־$bd$.', link: L('06-fractions/02-common-denominator') },
  ] },
];
export default formulas;
