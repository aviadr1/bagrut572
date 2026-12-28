import type { FormulaGroup } from '../../formulas';

const R = String.raw, L = 'g9-probability/';
const formulas: FormulaGroup[] = [
  {
    id: 'g9-probability',
    title: 'הסתברות בכיתה ט',
    topic: 'g9-probability',
    items: [
      {
        title: 'הסתברות קלאסית',
        tex: R`P(A)=\frac{\text{מספר התוצאות המתאימות}}{\text{מספר כל התוצאות}}`,
        link: `${L}01-basic-and-two-stage/01-basic-and-complement`,
        note: 'תקף כשלכל התוצאות במרחב המדגם יש אותו סיכוי. תמיד $0\le P(A)\le 1$.',
        keys: 'מרחב מדגם קובייה מטבע',
      },
      {
        title: 'הסתברות המאורע המשלים',
        tex: R`P(\overline A)=1-P(A)`,
        link: `${L}01-basic-and-two-stage/01-basic-and-complement`,
        note: 'שימושי במיוחד כשמופיעות המילים ״לא״, ״לפחות אחד״ או ״שונה מ־״.',
        keys: 'משלים לפחות לא',
      },
      {
        title: 'כפל לאורך מסלול בעץ',
        tex: R`P(A\text{ ואחר כך }B)=P(A)\cdot P(B\text{ אחרי }A)`,
        link: `${L}01-basic-and-two-stage/02-table-and-tree`,
        note: 'כופלים את ההסתברויות על הענפים לאורך אותו מסלול.',
        keys: 'דיאגרמת עץ מסלול וגם',
      },
      {
        title: 'חיבור מסלולים שונים',
        tex: R`P(\text{מסלול }1\text{ או מסלול }2)=P_1+P_2`,
        link: `${L}01-basic-and-two-stage/02-table-and-tree`,
        note: 'כשמאורע מתקבל ביותר ממסלול אחד בעץ, מחברים את ההסתברויות של כל המסלולים המתאימים.',
        keys: 'סכום מסלולים או',
      },
      {
        title: 'הוצאה ללא החזרה',
        tex: R`P(\text{שלב שני})=\frac{\text{נותרו מתאימים}}{\text{סה״כ נותרו}=n-1}`,
        link: `${L}01-basic-and-two-stage/03-without-replacement`,
        note: 'בשלב השני המכנה קטן ב־$1$, והמונה קטן ב־$1$ רק אם יצא אותו צבע בשלב הראשון.',
        keys: 'ללא החזרה כדורים שק',
      },
    ],
  },
];
export default formulas;
