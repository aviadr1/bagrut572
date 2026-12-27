import type { FormulaGroup } from '../../formulas';
const r = String.raw;
const L = 'g10-statistics/';

const formulas: FormulaGroup[] = [
  { id: 'g10-statistics', title: 'סטטיסטיקה', topic: 'g10-statistics', items: [
    { title: 'שכיחות יחסית', tex: r`\frac{f_i}{N}\cdot100\%`, link: L + '01-data/03-relative-and-cumulative', note: r`$f_i$ היא השכיחות, $N$ מספר כל הנתונים. סכום השכיחויות היחסיות הוא $100\%$.`, keys: 'אחוז תדירות' },
    { title: 'אמצע קבוצה', tex: r`\frac{a+b}{2}`, link: L + '01-data/04-groups', note: r`לקבוצה $a\le x\lt b$. משמש לאומדן של ממוצע וסטיית תקן.`, keys: 'מחלקה קטע' },
    { title: 'זווית בדיאגרמת עיגול', tex: r`\frac{f_i}{N}\cdot360^\circ`, link: L + '02-graphs/02-pie', note: r`אחוז אחד הוא $3.6^\circ$.`, keys: 'עוגה גזרה' },
    { title: 'ממוצע', tex: r`\bar x=\frac{x_1+x_2+\dots+x_N}{N}`, link: L + '03-center/01-mean', note: r`מכאן הסכום: $N\cdot\bar x$.`, keys: 'מדד מרכז' },
    { title: 'ממוצע מטבלת שכיחויות', tex: r`\bar x=\frac{x_1f_1+x_2f_2+\dots+x_nf_n}{N}`, link: L + '03-center/01-mean', note: r`$N=f_1+\dots+f_n$, מספר הנתונים ולא מספר השורות.`, official: true },
    { title: 'ממוצע של שתי קבוצות יחד', tex: r`\bar x=\frac{N_1\bar x_1+N_2\bar x_2}{N_1+N_2}`, link: L + '03-center/02-weighted-and-grouped', note: 'ממוצע משוקלל: גודל הקבוצה הוא המשקל.', keys: 'משוקלל איחוד' },
    { title: 'מקום החציון', tex: r`\frac{N+1}{2}\qquad\text{או}\qquad\frac N2,\ \frac N2+1`, link: L + '03-center/03-mode-and-median', note: r`הראשון כש־$N$ אי זוגי. כש־$N$ זוגי לוקחים את ממוצע הערכים בשני המקומות. קודם מסדרים.`, keys: 'אמצע' },
    { title: 'מקום של רבעון ועשירון', tex: r`\tfrac14N,\quad\tfrac34N,\quad0.1N,\quad0.9N`, link: L + '04-spread/01-quartiles-and-deciles', note: 'שלם: ממוצע הערכים במקום הזה ובבא אחריו. לא שלם: עולים למקום הבא. יש גם מוסכמות אחרות.', keys: 'רבעון תחתון עליון' },
    { title: 'טווח', tex: r`x_{\max}-x_{\min}`, link: L + '04-spread/02-range', note: 'הנתון הגדול פחות הקטן. תלוי רק בשני הקצוות.', keys: 'פיזור' },
    { title: 'סטיית תקן', tex: r`S=\sqrt{\frac{(x_1-\bar x)^2+\dots+(x_N-\bar x)^2}{N}}`, link: L + '04-spread/03-standard-deviation', note: r`$S^2$ היא השונות.`, keys: 'פיזור שונות' },
    { title: 'סטיית תקן מטבלת שכיחויות', tex: r`S=\sqrt{\frac{(x_1-\bar x)^2f_1+\dots+(x_n-\bar x)^2f_n}{N}}`, link: L + '04-spread/04-from-a-table', note: r`$N=f_1+\dots+f_n$. בקבוצות מציבים את אמצעי הקבוצות, ומקבלים אומדן.`, keys: 'פיזור', official: true },
    { title: 'הוספה וכפל של כל הנתונים', tex: r`x\to cx+a:\qquad\bar x\to c\bar x+a,\quad S\to cS`, link: L + '04-spread/05-effect-of-change', note: r`$c\gt0$. גם הטווח נכפל ב־$c$. הוספה לא משנה פיזור.`, keys: 'פקטור שינוי נתונים' },
  ] },
];
export default formulas;
