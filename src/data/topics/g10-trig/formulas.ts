import type { FormulaGroup } from '../../formulas';

const R = String.raw;
const official = true as const;
const formulas: FormulaGroup[] = [
  { id: 'g10-trig', title: 'טריגונומטריה: היחסים', topic: 'g10-trig', items: [
    { title: 'סינוס במשולש ישר זווית', tex: R`\sin\alpha=\frac{\text{ניצב מול}}{\text{יתר}}`, official, link: 'g10-trig/01-ratios/01-why-fixed', note: 'תמיד בין $0$ ל־$1$, כי היתר היא הצלע הארוכה.', keys: 'sin יחס' },
    { title: 'קוסינוס במשולש ישר זווית', tex: R`\cos\alpha=\frac{\text{ניצב ליד}}{\text{יתר}}`, official, link: 'g10-trig/01-ratios/01-why-fixed', note: 'הניצב שליד הזווית הוא זה שנוגע בקודקוד שלה.', keys: 'cos יחס' },
    { title: 'טנגנס במשולש ישר זווית', tex: R`\tan\alpha=\frac{\text{ניצב מול}}{\text{ניצב ליד}}`, official, link: 'g10-trig/01-ratios/01-why-fixed', note: R`שני ניצבים, בלי היתר. גדול מ־$1$ כשהזווית גדולה מ־$45^\circ$.`, keys: 'tan tg יחס' },
    { title: 'מציאת זווית מתוך יחס', tex: R`\sin\alpha=k\ \Rightarrow\ \alpha=\sin^{-1}(k)`, link: 'g10-trig/01-ratios/03-find-an-angle', note: 'כך גם בקוסינוס ובטנגנס. המחשבון צריך להיות במצב מעלות, D או DEG.', keys: 'arcsin shift הפוכה' },
  ] },
  { id: 'g10-trig-values', title: 'טריגונומטריה: ערכים וקשרים', topic: 'g10-trig', items: [
    { title: 'ערכים של 30 מעלות', tex: R`\sin30^\circ=\tfrac12,\ \cos30^\circ=\tfrac{\sqrt3}2,\ \tan30^\circ=\tfrac{\sqrt3}3`, link: 'g10-trig/02-values/02-special-angles', note: 'הניצב מול $30^\\circ$ הוא חצי מהיתר.' },
    { title: 'ערכים של 45 מעלות', tex: R`\sin45^\circ=\cos45^\circ=\tfrac{\sqrt2}2,\ \tan45^\circ=1`, link: 'g10-trig/02-values/02-special-angles', note: R`הניצבים שווים, והיתר גדול מהם פי $\sqrt2$.` },
    { title: 'ערכים של 60 מעלות', tex: R`\sin60^\circ=\tfrac{\sqrt3}2,\ \cos60^\circ=\tfrac12,\ \tan60^\circ=\sqrt3`, link: 'g10-trig/02-values/02-special-angles', note: R`אותו משולש כמו ב־$30^\circ$, מהזווית השנייה.` },
    { title: 'סינוס וקוסינוס של זוויות משלימות', tex: R`\begin{gathered}\sin(90^\circ-\alpha)=\cos\alpha\\\cos(90^\circ-\alpha)=\sin\alpha\end{gathered}`, official, link: 'g10-trig/02-values/03-identities', note: 'הניצב שמול זווית אחת נמצא ליד השנייה.', keys: '90' },
    { title: 'סכום הריבועים', tex: R`\sin^2\alpha+\cos^2\alpha=1`, link: 'g10-trig/02-values/03-identities', note: 'משפט פיתגורס, במשולש שהיתר שלו $1$.', keys: 'זהות פיתגורס' },
    { title: 'טנגנס כמנה', tex: R`\tan\alpha=\frac{\sin\alpha}{\cos\alpha}`, link: 'g10-trig/02-values/03-identities', note: 'היתר מצטמצם במונה ובמכנה.', keys: 'זהות' },
  ] },
  { id: 'g10-trig-shapes', title: 'טריגונומטריה: שטח וזווית קהה', topic: 'g10-trig', items: [
    { title: 'שטח משולש עם סינוס', tex: R`S=\tfrac12ab\sin\gamma`, official, link: 'g10-trig/03-shapes/04-area-with-sine', note: R`$\gamma$ היא הזווית שבה הצלעות $a$ ו־$b$ נפגשות.`, keys: 'שתי צלעות וזווית ביניהן' },
    { title: 'שטח מקבילית עם סינוס', tex: R`S=ab\sin\alpha`, link: 'g10-trig/03-shapes/04-area-with-sine', note: R`שני משולשים חופפים, ולכן בלי החצי. במעוין: $a^2\sin\alpha$.`, keys: 'מעוין' },
    { title: 'סינוס של זווית קהה', tex: R`\sin(180^\circ-\alpha)=\sin\alpha`, official, link: 'g10-trig/03-shapes/05-obtuse-angle', note: R`מסינוס ידוע מתקבלות שתי זוויות. המחשבון מראה רק את החדה.`, keys: '180 קהה' },
  ] },
];
export default formulas;
