import type { FormulaGroup } from '../../formulas';

const R = String.raw, T = 'g9-geometry/';
const formulas: FormulaGroup[] = [
  { id: 'g9-geometry', title: 'ישרים מקבילים וזוויות', topic: 'g9-geometry', items: [
    { title: 'זוויות בין ישרים מקבילים', tex: R`\alpha=\beta,\quad \gamma+\delta=180^\circ`, link: `${T}01-parallel-lines/01-angles-on-parallels`, note: 'מתאימות ומתחלפות שוות; סכום חד־צדדיות הוא $180^\\circ$.', keys: 'מתאימות מתחלפות חד צדדיות מקבילים' },
    { title: 'זווית חיצונית למשולש', tex: R`\delta=\alpha+\beta`, link: `${T}01-parallel-lines/03-parallel-combined`, note: 'זווית חיצונית שווה לסכום שתי הפנימיות שאינן צמודות לה.', keys: 'חיצונית סכום זוויות משולש' },
  ] },
  { id: 'g9-geometry-isosceles', title: 'משולש שווה שוקיים ושווה צלעות', topic: 'g9-geometry', items: [
    { title: 'זוויות בסיס בשווה שוקיים', tex: R`AB=AC \iff \sphericalangle B=\sphericalangle C`, link: `${T}02-isosceles/01-properties`, note: 'במשולש שווה שוקיים התיכון, הגובה וחוצה זווית הראש מתלכדים.', keys: 'שווה שוקיים זוויות בסיס תיכון גובה' },
    { title: 'זוויות משולש שווה צלעות', tex: R`\sphericalangle A=\sphericalangle B=\sphericalangle C=60^\circ`, link: `${T}02-isosceles/02-prove-isosceles`, note: 'משולש שווה שוקיים עם זווית אחת של $60^\\circ$ הוא שווה צלעות.', keys: 'שווה צלעות שישים מעלות' },
  ] },
  { id: 'g9-geometry-quads', title: 'מרובעים מיוחדים', topic: 'g9-geometry', items: [
    { title: 'שטח דלתון ומעוין', tex: R`S=\frac{d_1\cdot d_2}{2}`, link: `${T}03-quadrilaterals/01-kite-and-parallelogram`, note: 'מחצית מכפלת האלכסונים המאונכים.', keys: 'דלתון מעוין אלכסונים שטח' },
    { title: 'שטח מקבילית ומלבן', tex: R`S=a\cdot h_a`, link: `${T}03-quadrilaterals/01-kite-and-parallelogram`, note: 'במקבילית סכום שתי זוויות סמוכות הוא $180^\\circ$ והאלכסונים חוצים זה את זה.', keys: 'מקבילית מלבן גובה שטח' },
    { title: 'שטח טרפז וזוויות שוק', tex: R`S=\frac{(a+b)\cdot h}{2}`, link: `${T}03-quadrilaterals/03-trapezoid`, note: 'סכום הזוויות שליד אותה שוק הוא $180^\\circ$. בשווה שוקיים זוויות הבסיס והאלכסונים שווים.', keys: 'טרפז בסיסים גובה שטח' },
  ] },
  { id: 'g9-geometry-mid-right', title: 'קטע אמצעים ומשולש ישר זווית', topic: 'g9-geometry', items: [
    { title: 'קטע אמצעים במשולש: אורך ומקבילות', tex: R`MN\parallel BC,\quad MN=\frac{BC}{2}`, link: `${T}03-quadrilaterals/04-midsegment-and-right`, note: 'מחבר אמצעי שתי צלעות; ההפוך: מאמצע צלע במקביל לשנייה חוצה את השלישית.', keys: 'קטע אמצעים משולש מקביל חצי' },
    { title: 'קטע אמצעים בטרפז: אורך ומקבילות', tex: R`MN=\frac{a+b}{2}`, link: `${T}03-quadrilaterals/04-midsegment-and-right`, note: 'מקביל לשני הבסיסים ושווה לממוצע אורכיהם.', keys: 'קטע אמצעים טרפז בסיסים' },
    { title: 'פיתגורס ותיכון ליתר', tex: R`a^2+b^2=c^2,\quad m_c=\frac{c}{2}`, official: true, link: `${T}03-quadrilaterals/04-midsegment-and-right`, note: 'במשולש ישר זווית התיכון ליתר שווה לחצי היתר, והניצב מול $30^\\circ$ שווה לחצי היתר.', keys: 'פיתגורס תיכון ליתר ישר זווית שלושים' },
  ] },
];
export default formulas;
