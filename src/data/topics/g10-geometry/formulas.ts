import type { FormulaGroup } from '../../formulas';

const R = String.raw, T = 'g10-geometry/';
const formulas: FormulaGroup[] = [
  { id: 'g10-geometry', title: 'גאומטריה: משולשים ומרובעים', topic: 'g10-geometry', items: [
    { title: 'סכום זוויות במשולש', tex: R`\alpha+\beta+\gamma=180^\circ`, link: `${T}01-toolbox/02-sides-and-angles`, note: 'זווית חיצונית שווה לסכום שתי הפנימיות שאינן צמודות לה.', keys: 'זווית חיצונית' },
    { title: 'אי־שוויון המשולש', tex: R`|b-c|\lt a\lt b+c`, link: `${T}01-toolbox/02-sides-and-angles`, note: 'כל צלע קצרה מסכום השתיים האחרות.', keys: 'צלעות' },
    { title: 'משפט פיתגורס', tex: R`a^2+b^2=c^2`, official: true, link: `${T}01-toolbox/04-right-triangle`, note: '$c$ היא היתר. גם להפך: אם השוויון מתקיים, המשולש ישר זווית.', keys: 'ישר זווית ניצב יתר' },
    { title: 'תיכון ליתר', tex: R`CM=\frac{AB}2`, link: `${T}01-toolbox/04-right-triangle`, note: R`כאשר $\sphericalangle C=90^\circ$ ו־$M$ אמצע $AB$.`, keys: 'ישר זווית חצי' },
    { title: 'קטע אמצעים במשולש', tex: R`\begin{gathered}MN\parallel BC\\MN=\frac{BC}2\end{gathered}`, link: `${T}02-midsegment/01-in-triangle`, note: '$M$ ו־$N$ אמצעי $AB$ ו־$AC$.', keys: 'מקביל חצי' },
    { title: 'קטע אמצעים בטרפז', tex: R`MN=\frac{a+b}2`, link: `${T}02-midsegment/03-in-trapezoid`, note: 'מקביל לשני הבסיסים. שטח הטרפז הוא $MN$ כפול הגובה.', keys: 'בסיסים ממוצע' },
    { title: 'שטח מקבילית', tex: R`S=a\cdot h_a`, official: true, link: `${T}01-toolbox/06-quadrilaterals`, note: '$h_a$ הוא הגובה לצלע $a$.', keys: 'שטח גובה' },
    { title: 'שטח טרפז', tex: R`S=\frac{(a+b)\cdot h}2`, official: true, link: `${T}01-toolbox/06-quadrilaterals`, note: '$a$ ו־$b$ הם הבסיסים.', keys: 'שטח בסיסים גובה' },
  ] },
  { id: 'g10-geometry-similar', title: 'גאומטריה: דמיון', topic: 'g10-geometry', items: [
    { title: 'יחס הדמיון', tex: R`\frac{AB}{DE}=\frac{BC}{EF}=\frac{AC}{DF}=k`, link: `${T}03-similarity/01-ratio`, note: R`כאשר $\triangle ABC\sim\triangle DEF$. כותבים לפי סדר האותיות.`, keys: 'משולשים דומים פרופורציה' },
    { title: 'היקפים וקווים מיוחדים בדמיון', tex: R`\frac{P_1}{P_2}=\frac{h_1}{h_2}=k`, link: `${T}03-similarity/04-lines-and-perimeters`, note: 'גם תיכונים וחוצי זוויות מתאימים.', keys: 'גובה תיכון היקף' },
    { title: 'יחס השטחים', tex: R`\frac{S_1}{S_2}=k^2`, link: `${T}03-similarity/05-areas`, note: R`מיחס שטחים ליחס צלעות: $k=\sqrt{\frac{S_1}{S_2}}$.`, keys: 'ריבוע' },
  ] },
  { id: 'g10-geometry-lines', title: 'גאומטריה: קווים מיוחדים במשולש', topic: 'g10-geometry', items: [
    { title: 'תיכון ושטח', tex: R`S_{\triangle ABM}=S_{\triangle ACM}=\tfrac12S_{\triangle ABC}`, link: `${T}04-medians-and-heights/01-equal-areas`, note: 'בסיסים שווים וגובה משותף.', keys: 'חוצה שטח' },
    { title: 'גובה משותף', tex: R`\frac{S_{\triangle ABD}}{S_{\triangle ADC}}=\frac{BD}{DC}`, link: `${T}04-medians-and-heights/01-equal-areas`, note: '$D$ היא נקודה כלשהי על $BC$.', keys: 'יחס שטחים בסיס' },
    { title: 'מפגש התיכונים', tex: R`AG:GM=2:1`, link: `${T}04-medians-and-heights/02-meeting-point`, note: 'החלק הארוך ליד הקודקוד.', keys: 'תיכון שני שלישים' },
    { title: 'אנך אמצעי', tex: R`PA=PB`, link: `${T}05-bisectors/01-perpendicular-bisector`, note: 'מתקיים בדיוק כאשר $P$ על האנך האמצעי של $AB$.', keys: 'מרחק שווה' },
    { title: 'מפגש האנכים האמצעיים', tex: R`OA=OB=OC`, link: `${T}05-bisectors/02-its-meeting-point`, note: 'במשולש ישר זווית $O$ היא אמצע היתר.', keys: 'קודקודים מרחק שווה' },
    { title: 'משפט חוצה הזווית', tex: R`\frac{BD}{DC}=\frac{AB}{AC}`, link: `${T}05-bisectors/04-bisector-theorem`, note: R`$D$ על $BC$ ו־$AD$ חוצה את $\sphericalangle A$. נכון גם להפך.`, keys: 'יחס צלעות' },
    { title: 'שטח לפי ההיקף', tex: R`S=\frac{P\cdot r}2`, link: `${T}05-bisectors/03-angle-bisector`, note: '$P$ היקף המשולש, $r$ המרחק של מפגש חוצי הזוויות מכל צלע.', keys: 'חוצי זוויות מרחק מצלעות' },
  ] },
];
export default formulas;
