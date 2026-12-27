import type { FormulaGroup } from '../../formulas';

const r = String.raw;
const official = true as const;
/** All of these are in the Ministry's formula sheet of grade 10, 4 units. */
const formulas: FormulaGroup[] = [
  { id: 'g10-lines', title: 'ישרים ונקודות', topic: 'g10-lines', items: [
    { title: 'מרחק בין שתי נקודות', tex: r`d=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}`, official, link: 'g10-lines/01-points/02-distance', note: 'משפט פיתגורס על ההפרשים. הסדר של הנקודות לא משנה.', keys: 'אורך קטע פיתגורס' },
    { title: 'אמצע קטע', tex: r`x_M=\frac{x_1+x_2}2,\quad y_M=\frac{y_1+y_2}2`, official, link: 'g10-lines/01-points/03-midpoint', note: 'ממוצע של כל שיעור בנפרד. מחברים, לא מחסרים.', keys: 'תיכון אלכסונים' },
    { title: 'שיפוע לפי שתי נקודות', tex: r`m=\frac{y_2-y_1}{x_2-x_1}`, official, link: 'g10-lines/02-line-equation/01-slope', note: r`רק כאשר $x_1\ne x_2$. לישר אנכי אין שיפוע.`, keys: 'תלילות עלייה' },
    { title: 'ישר לפי נקודה ושיפוע', tex: r`y-y_1=m(x-x_1)`, official, link: 'g10-lines/02-line-equation/02-point-and-slope', note: r`אחרי פתיחת סוגריים מגיעים ל־$y=mx+b$.`, keys: 'משוואת ישר' },
    { title: 'תנאי למאונכות', tex: r`m_1\cdot m_2=-1`, official, link: 'g10-lines/03-two-lines/02-perpendicular', note: r`הופכים את השבר ומחליפים סימן. ישר אופקי וישר אנכי בודקים בלי הנוסחה.`, keys: 'ניצבים זווית ישרה גובה' },
    { title: 'שיפוע וזווית עם ציר x', tex: r`\tan\alpha=|m|`, official, link: 'g10-lines/05-slope-and-angle/01-tangent', note: r`$\alpha$ היא הזווית החדה. בישר עולה $m=\tan\alpha$, ובישר יורד $m=-\tan\alpha$. לתשובה מוסיפים מילה: עולה או יורד.`, keys: 'טנגנס' },
  ] },
];
export default formulas;
