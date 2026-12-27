import type { FormulaGroup } from '../../formulas';

const R = String.raw, L = 'g10-probability/';
/** `official`: seen on sheet G, the formula sheet of the 4-unit course (see docs/grade10-plan.md). */
const formulas: FormulaGroup[] = [
  { id: 'g10-probability', title: 'הסתברות', topic: 'g10-probability', items: [
    { title: 'הסתברות של מאורע', tex: R`P(A)=\frac{\text{מספר התוצאות המתאימות}}{\text{מספר כל התוצאות}}`, link: `${L}01-events/01-sample-space`, note: 'רק כשכל התוצאות שוות סיכוי. התשובה תמיד בין $0$ ל־$1$.', keys: 'מרחב מדגם קובייה' },
    { title: 'מאורע משלים', tex: R`P(\overline A)=1-P(A)`, link: `${L}01-events/02-complement`, note: 'המילה ״לפחות״ היא רמז לבדוק את המשלים.', keys: 'לא לפחות' },
    { title: 'איחוד של שני מאורעות', tex: R`P(A\cup B)=P(A)+P(B)-P(A\cap B)`, link: `${L}01-events/03-union-and-intersection`, note: R`במאורעות זרים $P(A\cap B)=0$, ואז רק מחברים.`, keys: 'או איחוד חיתוך זרים' },
    { title: 'הסתברות מותנית', tex: R`P(A/B)=\frac{P(A\cap B)}{P(B)}`, link: `${L}03-conditional/01-definition`, official: true, note: 'מה שאחרי הקו הוא הקבוצה שמתוכה סופרים, והוא במכנה.', keys: 'ידוע ש מבין מתוך' },
    { title: 'חיתוך לאורך מסלול', tex: R`P(A\cap B)=P(A)\cdot P(B/A)`, link: `${L}04-tree/01-build-a-tree`, note: 'זו נוסחת ההסתברות המותנית אחרי כפל במכנה. כך כופלים בעץ.', keys: 'עץ וגם כפל' },
    { title: 'מאורעות בלתי תלויים', tex: R`P(A\cap B)=P(A)\cdot P(B)`, link: `${L}03-conditional/03-independence`, official: true, note: R`נכון רק כשהמאורעות בלתי תלויים. בדיקה שקולה: $P(A/B)=P(A)$.`, keys: 'אי תלות תלויים' },
    { title: 'הסתברות שלמה', tex: R`\begin{aligned}P(B)&=P(A)\cdot P(B/A)\\&\quad+P(\overline A)\cdot P(B/\overline A)\end{aligned}`, link: `${L}04-tree/03-total`, note: 'מחברים את כל המסלולים שמסתיימים באותה תוצאה.', keys: 'עץ מסלולים סכום' },
  ] },
];
export default formulas;
