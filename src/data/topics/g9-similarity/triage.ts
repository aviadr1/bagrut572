import type { TriageItem } from '../../triage';

const R = String.raw, L = 'g9-similarity/', topic = 'g9-similarity' as const;
const triage: TriageItem[] = [
  {
    id: 'g9-similarity-t1',
    topic,
    cue: R`נתון $\triangle ABC\sim\triangle DEF$, $AB=6$, $DE=9$ ו־$BC=8$. איך מוצאים את $EF$?`,
    options: [
      R`כותבים $\frac{AB}{DE}=\frac{BC}{EF}$ ומציבים $\frac{6}{9}=\frac{8}{EF}$`,
      R`כותבים $\frac{AB}{EF}=\frac{BC}{DE}$ ומציבים $\frac{6}{EF}=\frac{8}{9}$`,
      R`מוסיפים ל־$BC$ את ההפרש $9-6=3$`,
      R`מכפילים את $BC$ בריבוע היחס`,
    ],
    correct: 0,
    why: R`סדר האותיות קובע: $AB$ מתאימה ל־$DE$ ו־$BC$ מתאימה ל־$EF$. דמיון שומר על יחס, לא על הפרש, ולכן כותבים פרופורציה בין צלעות מתאימות.`,
    unit: `${L}01-similarity-theorems/01-ratio-and-aa`,
  },
  {
    id: 'g9-similarity-t2',
    topic,
    cue: R`בשני משולשים נתונות כל שלוש הצלעות: $4, 6, 8$ במשולש הראשון ו־$6, 9, 12$ בשני. באיזה משפט דמיון נשתמש?`,
    options: [
      'ז.ז — כי הצלעות גדלות בקפיצות שוות',
      'צ.ז.צ — כי תמיד יש זווית כלואה',
      'צ.צ.צ — בודקים שכל שלושת היחסים בין הצלעות המתאימות שווים',
      'אי אפשר להוכיח דמיון בלי לדעת לפחות זווית אחת',
    ],
    correct: 2,
    why: R`כשנתונות כל שלוש הצלעות, מסדרים מהקצרה לארוכה ובודקים יחסים: $\frac{4}{6}=\frac{6}{9}=\frac{8}{12}=\frac{2}{3}$. שלושת היחסים שווים, ולכן המשולשים דומים לפי צ.צ.צ.`,
    unit: `${L}01-similarity-theorems/02-sas-and-sss`,
  },
  {
    id: 'g9-similarity-t3',
    topic,
    cue: R`במשולש $ABC$ הנקודה $D$ על $AB$ והנקודה $E$ על $AC$, כך ש־$DE\parallel BC$. נתונים $AD=4$, $DB=2$, $BC=9$. מה המכנה של $AD$ כשמחשבים את $DE$?`,
    options: [
      R`$DB=2$, כי משתמשים בחלק התחתון`,
      R`$AB=4+2=6$, כי $DE$ ו־$BC$ הן צלעות של המשולשים הדומים $\triangle ADE$ ו־$\triangle ABC$`,
      R`$BC=9$, כי הם מקבילים`,
      R`$AD=4$, כי היחס הוא $1$`,
    ],
    correct: 1,
    why: R`הבסיסים $DE$ ו־$BC$ שייכים למשולש הקטן $\triangle ADE$ ולמשולש הגדול $\triangle ABC$, ולכן משווים $\frac{DE}{BC}=\frac{AD}{AB}=\frac{4}{6}$, ולא $\frac{AD}{DB}$.`,
    unit: `${L}01-similarity-theorems/03-parallel-similarity`,
  },
  {
    id: 'g9-similarity-t4',
    topic,
    cue: R`יחס הדמיון בין שני משולשים הוא $3:5$. הגובה לצלע במשולש הקטן הוא $6\text{ ס״מ}$. מהו הגובה המתאים במשולש הגדול?`,
    options: [
      R`$6\cdot\left(\frac{5}{3}\right)^2$`,
      R`$6\cdot\frac{5}{3}=10\text{ ס״מ}$`,
      R`$6+(5-3)=8\text{ ס״מ}$`,
      'אי אפשר לדעת בלי אורכי הבסיסים',
    ],
    correct: 1,
    why: R`גובה, תיכון, חוצה זווית והיקף הם כולם אורכים חד־ממדיים, ולכן היחס ביניהם שווה בדיוק ליחס הדמיון $3:5$.`,
    unit: `${L}02-ratios-and-areas/01-perimeters-and-lines`,
  },
  {
    id: 'g9-similarity-t5',
    topic,
    cue: R`שני משולשים דומים ביחס צלעות $2:3$. שטח המשולש הקטן הוא $12\text{ סמ״ר}$. מה הצעד הראשון למציאת שטח המשולש הגדול?`,
    options: [
      R`להכפיל $12$ ב־$\frac{3}{2}$`,
      R`להעלות את יחס הדמיון בריבוע כדי לקבל יחס שטחים $4:9$`,
      R`להוציא שורש מיחס הדמיון`,
      R`להוסיף לשטח את ההפרש $9-4$`,
    ],
    correct: 1,
    why: R`יחס השטחים הוא ריבוע יחס הדמיון: $\left(\frac{2}{3}\right)^2=\frac{4}{9}$. מכאן $\frac{12}{S}=\frac{4}{9}$ ומתקבל $S=27\text{ סמ״ר}$.`,
    unit: `${L}02-ratios-and-areas/02-area-ratio`,
  },
  {
    id: 'g9-similarity-t6',
    topic,
    cue: R`בטרפז $ABCD$ ($AB\parallel CD$) האלכסונים נחתכים בנקודה $O$. אילו שני משולשים דומים אוטומטית ולמה?`,
    options: [
      R`$\triangle AOB\sim\triangle COD$ לפי ז.ז (זוויות מתחלפות וזוויות קודקודיות)`,
      R`$\triangle AOD\sim\triangle BOC$ כי השוקיים מקבילות`,
      R`$\triangle ABC\sim\triangle ABD$ כי יש להם בסיס משותף`,
      R`אין משולשים דומים בטרפז אלא אם הוא שווה שוקיים`,
    ],
    correct: 0,
    why: R`מ־$AB\parallel CD$ נובעות זוויות מתחלפות שוות ($\sphericalangle OAB=\sphericalangle OCD$ ו־$\sphericalangle OBA=\sphericalangle ODC$), וגם זוויות קודקודיות ב־$O$, ולכן $\triangle AOB\sim\triangle COD$ לפי ז.ז.`,
    unit: `${L}02-ratios-and-areas/03-similarity-combined`,
  },
];
export default triage;
