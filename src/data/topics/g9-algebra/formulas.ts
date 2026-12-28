import type { FormulaGroup } from '../../formulas';

const T = 'g9-algebra' as const;
const R = String.raw;
const L = (s: string) => `g9-algebra/${s}`;

const formulas: FormulaGroup[] = [
  {
    id: 'g9-algebra',
    title: 'כפל מקוצר, משוואות וחזקות',
    topic: T,
    items: [
      {
        title: 'ריבוע של סכום והפרש',
        tex: R`(a\pm b)^2=a^2\pm2ab+b^2`,
        note: 'האיבר האמצעי הוא פעמיים המכפלה של שני האיברים.',
        official: true,
        link: L('01-short-and-equations/01-expand-and-short'),
      },
      {
        title: 'הפרש ריבועים בכפל מקוצר',
        tex: R`(a+b)(a-b)=a^2-b^2`,
        note: 'המכפלות האמצעיות מבטלות זו את זו.',
        official: true,
        link: L('01-short-and-equations/01-expand-and-short'),
      },
      {
        title: 'חוק הפילוג המורחב',
        tex: R`(a+b)(c+d)=ac+ad+bc+bd`,
        note: 'כל איבר בסוגריים הראשונים מוכפל בכל איבר בסוגריים השניים.',
        link: L('01-short-and-equations/01-expand-and-short'),
      },
      {
        title: 'מכפלה שווה לאפס',
        tex: R`A\cdot B=0\iff A=0\ \text{או}\ B=0`,
        note: 'עובד רק כאשר האגף השני שווה לאפס.',
        link: L('01-short-and-equations/03-quadratic-equations'),
      },
      {
        title: 'נוסחת השורשים למשוואה ריבועית',
        tex: R`x_{1,2}=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`,
        note: R`למשוואה $ax^2+bx+c=0$ עם $a\ne0$. הדיסקרימיננטה $\Delta=b^2-4ac$ קובעת את מספר הפתרונות.`,
        official: true,
        link: L('01-short-and-equations/03-quadratic-equations'),
      },
      {
        title: 'חוקי חזקות עם מעריך שלם',
        tex: R`a^m\cdot a^n=a^{m+n},\quad \frac{a^m}{a^n}=a^{m-n},\quad (a^m)^n=a^{mn}`,
        note: R`וכן $a^0=1$ ו־$a^{-n}=\frac{1}{a^n}$ עבור $a\ne0$.`,
        official: true,
        link: L('01-short-and-equations/04-systems-and-powers'),
      },
    ],
  },
  {
    id: 'g9-algebra-factoring',
    title: 'פירוק לגורמים',
    topic: T,
    items: [
      {
        title: 'הוצאת גורם משותף',
        tex: R`ab+ac=a(b+c)`,
        note: 'תמיד הצעד הראשון בכל פירוק. גם סוגריים שלמים יכולים להיות גורם משותף.',
        link: L('02-factoring/01-common-factor'),
      },
      {
        title: 'פירוק הפרש ריבועים',
        tex: R`a^2-b^2=(a-b)(a+b)`,
        note: 'סכום ריבועים $a^2+b^2$ אינו מתפרק מעל הממשיים.',
        official: true,
        link: L('02-factoring/02-short-formulas'),
      },
      {
        title: 'פירוק ריבוע שלם',
        tex: R`a^2\pm2ab+b^2=(a\pm b)^2`,
        note: R`בודקים שהקצוות ריבועים והאיבר האמצעי הוא $\pm2ab$.`,
        official: true,
        link: L('02-factoring/02-short-formulas'),
      },
      {
        title: 'פירוק טרינום לפי סכום ומכפלה',
        tex: R`x^2+(p+q)x+pq=(x+p)(x+q)`,
        note: 'מחפשים שני מספרים שמכפלתם $c$ וסכומם $b$.',
        link: L('02-factoring/03-trinomial'),
      },
    ],
  },
  {
    id: 'g9-algebra-fractions',
    title: 'שברים אלגבריים',
    topic: T,
    items: [
      {
        title: 'צמצום שבר אלגברי',
        tex: R`\frac{A\cdot C}{B\cdot C}=\frac{A}{B}\quad(B\ne0,\ C\ne0)`,
        note: 'קודם רושמים תחום הצבה, מפרקים מונה ומכנה, ורק אז מצמצמים גורמים.',
        link: L('03-fractions/01-domain-and-simplify'),
      },
      {
        title: 'כפל וחילוק שברים אלגבריים',
        tex: R`\frac{A}{B}\cdot\frac{C}{D}=\frac{AC}{BD},\quad \frac{A}{B}:\frac{C}{D}=\frac{A}{B}\cdot\frac{D}{C}`,
        note: R`בחילוק כופלים בהופכי ודורשים גם $C\ne0$.`,
        link: L('03-fractions/02-operations'),
      },
      {
        title: 'חיבור וחיסור שברים אלגבריים',
        tex: R`\frac{A}{M}\pm\frac{B}{M}=\frac{A\pm B}{M}`,
        note: 'מפרקים את המכנים כדי למצוא מכנה משותף קטן ככל האפשר.',
        link: L('03-fractions/02-operations'),
      },
      {
        title: 'קשר דרך מהירות וזמן',
        tex: R`t=\frac{s}{v},\quad v=\frac{s}{t}`,
        note: R`בבעיות הספק: $\text{זמן}=\frac{\text{עבודה}}{\text{הספק}}$.`,
        link: L('03-fractions/04-word-problems'),
      },
    ],
  },
];

export default formulas;
