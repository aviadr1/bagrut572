import type { FormulaGroup } from '../../formulas';

const R = String.raw; const L = 'g10-extremum';
const formulas: FormulaGroup[] = [
  { id: 'g10-extremum', title: 'בעיות קיצון', topic: 'g10-extremum', items: [
    { title: 'פונקציה מתוך סיפור', tex: R`\begin{gathered}x+y=k\;\Rightarrow\;y=k-x\\ P(x)=x(k-x)\end{gathered}`, link: `${L}/01-method/01-two-numbers`, note: 'הקשר הנתון מחליף את האות השנייה. גוזרים רק אחרי שנשארה אות אחת.', keys: 'אילוץ משתנה מטרה מכפלה סכום' },
    { title: 'הערך הגדול ביותר בתחום', tex: R`S'(x_0)=0,\quad S'\gt0\to S'\lt0`, link: `${L}/01-method/02-range-and-proof`, note: 'הנגזרת חיובית לפני הנקודה ושלילית אחריה. אם הקצוות שייכים לתחום, משווים גם אליהם.', keys: 'מקסימום מינימום קצה הוכחה נימוק' },
    { title: 'הכנסה ורווח', tex: R`\begin{gathered}\text{הכנסה}=\text{מחיר}\cdot\text{כמות}\\ \text{רווח}=\text{הכנסה}-\text{עלות}\end{gathered}`, link: `${L}/01-method/03-economics`, note: 'כשהמחיר משתנה גם הכמות משתנה. כותבים את שניהם בעזרת מספר הצעדים.', keys: 'כלכלה מחיר מכירה' },
    { title: 'מלבן עם גדר', tex: R`\begin{gathered}2x+y=L\\ S(x)=x(L-2x)\end{gathered}`, link: `${L}/02-geometry/01-rectangle`, note: 'כך ליד קיר, כשהגדר עוברת בשלוש צלעות. בלי קיר הקשר הוא $2x+2y=L$.', keys: 'היקף שטח קיר חצר' },
    { title: 'מלבן בתוך משולש', tex: R`\frac{x}{a}=\frac{h-y}{h}`, link: `${L}/02-geometry/03-by-similarity`, note: 'המשולש שמעל המלבן דומה למשולש כולו. $a$ הוא הבסיס, $h$ הגובה, $x$ רוחב המלבן ו־$y$ גובהו.', keys: 'דמיון חסום' },
    { title: 'אורך של קטע אנכי בין גרפים', tex: R`d(t)=f(t)-g(t)`, link: `${L}/03-on-graphs/01-vertical-segment`, note: R`$f$ הוא הגרף העליון. במקום של הקטע הארוך ביותר $f'(t)=g'(t)$.`, keys: 'הפרש פונקציות עליון תחתון' },
    { title: 'מלבן סימטרי מתחת לגרף', tex: R`S(t)=2t\cdot f(t)`, link: `${L}/03-on-graphs/02-rectangle-under-graph`, note: R`כשהגרף סימטרי לציר $y$, והפינה הימנית היא $P(t,f(t))$ עם $t\gt0$.`, keys: 'פרבולה חסום' },
    { title: 'ריבוע המרחק מנקודה לגרף', tex: R`g(t)=(t-a)^2+(f(t)-b)^2`, link: `${L}/04-with-roots/02-distance`, note: R`$A(a,b)$ קבועה. המרחק אינו שלילי, ולכן הוא וריבועו קטנים ביותר באותו $t$. בסוף מוציאים שורש.`, keys: 'קרובה ביותר מרחק מינימלי' },
  ] },
];
export default formulas;
