import type { Exercise } from '../../types';
import { frac, num, open, part, pick, r, unit } from './make.ts';

const u1 = unit('g9-similarity/01-similarity-theorems/01-ratio-and-aa');
const u2 = unit('g9-similarity/01-similarity-theorems/02-sas-and-sss');
const u3 = unit('g9-similarity/01-similarity-theorems/03-parallel-similarity');

const exercises: Exercise[] = [
  // ========== 01-ratio-and-aa (01..07) ==========
  u1.q(1, 1, 'יחס דמיון וצלע חסרה', [
    part(
      r`נתון $\triangle ABC \sim \triangle DEF$, כאשר $AB = 6\text{ ס״מ}$ ו־$DE = 9\text{ ס״מ}$. מהו יחס הדמיון $k = \frac{AB}{DE}$?`,
      frac(2, 3),
      [r`חלקו את $AB$ ב־$DE$ וצמצמו את השבר.`],
      [r`$k = \frac{AB}{DE} = \frac{6}{9} = \frac{2}{3}$.`],
    ),
    part(
      r`אם $BC = 10\text{ ס״מ}$, מהו אורך הצלע $EF$ (בס״מ)?`,
      num(15),
      [r`הציבו בפרופורציה $\frac{BC}{EF} = \frac{2}{3}$.`],
      [r`$\frac{10}{EF} = \frac{2}{3} \implies 2 \cdot EF = 30 \implies EF = 15\text{ ס״מ}$.`],
    ),
  ]),
  u1.q(2, 1, 'זוויות וצלעות במשולשים דומים', [
    part(
      r`נתון $\triangle ABC \sim \triangle PQR$, כאשר $\sphericalangle A = 50^\circ$ ו־$\sphericalangle Q = 65^\circ$. מהו גודל הזווית $\sphericalangle C$ (במעלות)?`,
      num(65, r`65^\circ`, 0.1),
      [r`בדמיון זוויות מתאימות שוות: $\sphericalangle B = \sphericalangle Q = 65^\circ$. השתמשו בסכום הזוויות במשולש.`],
      [r`$\sphericalangle B = \sphericalangle Q = 65^\circ$, ולכן $\sphericalangle C = 180^\circ - 50^\circ - 65^\circ = 65^\circ$.`],
    ),
    part(
      r`אם $AC = 8\text{ ס״מ}$, $PR = 12\text{ ס״מ}$ ו־$PQ = 15\text{ ס״מ}$, מהו אורך $AB$ (בס״מ)?`,
      num(10),
      [r`כתבו $\frac{AB}{PQ} = \frac{AC}{PR}$.`],
      [r`$\frac{AB}{15} = \frac{8}{12} = \frac{2}{3} \implies AB = 10\text{ ס״מ}$.`],
    ),
  ]),
  u1.q(3, 2, 'מדידת גובה תורן בעזרת צל', [
    part(
      r`מקל בגובה $1.6\text{ מ׳}$ ניצב במאונך לקרקע ומטיל צל באורך $2\text{ מ׳}$. באותה שעה תורן דגל סמוך מטיל צל באורך $12.5\text{ מ׳}$. מהו גובה התורן (במטרים)?`,
      num(10),
      [r`המשולשים ישרי הזווית דומים לפי ז.ז (זווית ישרה וזווית קרני השמש). השוו $\frac{h}{1.6} = \frac{12.5}{2}$.`],
      [r`לפי דמיון ז.ז: $\frac{h}{1.6} = \frac{12.5}{2} = 6.25 \implies h = 1.6 \cdot 6.25 = 10\text{ מ׳}$.`],
    ),
  ]),
  u1.q(4, 2, 'הוכחת דמיון וחישוב בעזרת זוויות קודקודיות', [
    part(
      r`הקטעים $AC$ ו־$BD$ נחתכים בנקודה $O$. נתון $\sphericalangle A = \sphericalangle C$. נמקו מדוע $\triangle AOB \sim \triangle COD$.`,
      open(r`$\sphericalangle A = \sphericalangle C$ (נתון) וגם $\sphericalangle AOB = \sphericalangle COD$ (זוויות קודקודיות), ולכן $\triangle AOB \sim \triangle COD$ לפי ז.ז.`),
      [r`חפשו זוג זוויות שוות נוסף ליד נקודת החיתוך $O$.`],
      [r`נתון $\sphericalangle A = \sphericalangle C$, ובנוסף $\sphericalangle AOB = \sphericalangle COD$ כזוויות קודקודיות. לכן $\triangle AOB \sim \triangle COD$ לפי משפט דמיון ז.ז.`],
    ),
    part(
      r`נתון גם $AO = 6$, $CO = 9$ ו־$BO = 8$. חשבו את אורך $DO$.`,
      num(12),
      [r`מהדמיון $\triangle AOB \sim \triangle COD$ נובע $\frac{AO}{CO} = \frac{BO}{DO}$.`],
      [r`$\frac{6}{9} = \frac{8}{DO} \implies 6 \cdot DO = 72 \implies DO = 12$.`],
    ),
  ]),
  u1.quiz(5, 1, 'זיהוי צלע מתאימה לפי שם הדמיון',
    part(
      r`נתון $\triangle KLM \sim \triangle XYZ$. איזו צלע מתאימה לצלע $KM$?`,
      pick(2, '$XY$', '$YZ$', '$XZ$', '$KL$'),
      [r`בדקו אילו אותיות נמצאות במקום הראשון והשלישי בשם המשולש.`],
      [r`$K$ ראשונה ו־$M$ שלישית, ולכן הן מתאימות ל־$X$ ול־$Z$, כלומר הצלע $XZ$.`],
    ),
  ),
  u1.quiz(6, 1, 'תנאי מספיק למשפט זווית זווית',
    part(
      r`במשולש הראשון שתי זוויות הן $42^\circ$ ו־$73^\circ$. במשולש השני שתי זוויות הן $42^\circ$ ו־$65^\circ$. האם המשולשים דומים?`,
      pick(0, 'כן, לפי משפט דמיון ז.ז', 'לא, כי $73^\circ \\neq 65^\circ$', 'אי אפשר לדעת בלי אורכי צלעות', 'כן, רק אם הצלעות שוות'),
      [r`חשבו את הזווית השלישית במשולש הראשון: $180^\circ - 42^\circ - 73^\circ$.`],
      [r`הזווית השלישית במשולש הראשון היא $180^\circ - 42^\circ - 73^\circ = 65^\circ$, ולכן יש שני זוגות זוויות שוות ($42^\circ$ ו־$65^\circ$) והמשולשים דומים לפי ז.ז.`],
    ),
  ),
  u1.quiz(7, 2, 'חישוב צלע ביחס דמיון פשוט',
    part(
      r`נתון $\triangle ABC \sim \triangle DEF$, $AB = 5$, $DE = 15$ ו־$AC = 7$. מהו אורך $DF$?`,
      num(21),
      [r`יחס הדמיון הוא $\frac{15}{5} = 3$.`],
      [r`$\frac{AB}{DE} = \frac{AC}{DF} \implies \frac{5}{15} = \frac{7}{DF} \implies DF = 21$.`],
    ),
  ),

  // ========== 02-sas-and-sss (08..14) ==========
  u2.q(8, 2, 'בדיקת דמיון לפי שלוש צלעות', [
    part(
      r`צלעות משולש $\triangle ABC$ הן $6, 8, 10$, וצלעות משולש $\triangle DEF$ הן $9, 12, 15$. מהו יחס הדמיון מהמשולש הקטן לגדול?`,
      frac(2, 3),
      [r`חלקו קצרה בקצרה, בינונית בבינונית וארוכה בארוכה.`],
      [r`$\frac{6}{9} = \frac{8}{12} = \frac{10}{15} = \frac{2}{3}$, ולכן המשולשים דומים לפי צ.צ.צ ביחס $\frac{2}{3}$.`],
    ),
    part(
      r`אם הזווית שמול הצלע $10$ ב־$\triangle ABC$ היא $90^\circ$, מהי הזווית שמול הצלע $15$ ב־$\triangle DEF$?`,
      num(90, r`90^\circ`, 0.1),
      [r`הצלע $15$ מתאימה לצלע $10$, ולכן הזוויות שמולן שוות.`],
      [r`בדמיון זוויות מתאימות שוות, ולכן הזווית שמול $15$ היא $90^\circ$.`],
    ),
  ]),
  u2.q(9, 2, 'חישוב צלע באמצעות משפט צלע זווית צלע', [
    part(
      r`במשולשים $\triangle ABC$ ו־$\triangle PQR$ נתון $\sphericalangle A = \sphericalangle P = 55^\circ$, $AB = 8$, $AC = 12$, $PQ = 10$, $PR = 15$ ו־$BC = 14$. מצאו את אורך $QR$.`,
      num(17.5, '17.5'),
      [r`בדקו $\frac{AB}{PQ}$ ו־$\frac{AC}{PR}$ כדי להוכיח דמיון לפי צ.ז.צ.`],
      [r`$\frac{AB}{PQ} = \frac{8}{10} = \frac{4}{5}$ וגם $\frac{AC}{PR} = \frac{12}{15} = \frac{4}{5}$, והזווית הכלואה $\sphericalangle A = \sphericalangle P$. לכן $\triangle ABC \sim \triangle PQR$ לפי צ.ז.צ, ומכאן $\frac{14}{QR} = \frac{4}{5} \implies QR = 17.5$.`],
    ),
  ]),
  u2.q(10, 2, 'משולש קטן בתוך משולש גדול לפי צלע זווית צלע', [
    part(
      r`במשולש $\triangle ABC$ הנקודה $D$ נמצאת על $AB$ והנקודה $E$ על $AC$, כך ש־$AD = 4$, $AB = 12$, $AE = 6$, $AC = 18$ ו־$BC = 21$. חשבו את אורך $DE$.`,
      num(7),
      [r`$\sphericalangle A$ משותפת ל־$\triangle ADE$ ו־$\triangle ABC$. בדקו את היחסים $\frac{AD}{AB}$ ו־$\frac{AE}{AC}$.`],
      [r`$\frac{AD}{AB} = \frac{4}{12} = \frac{1}{3}$ ו־$\frac{AE}{AC} = \frac{6}{18} = \frac{1}{3}$, עם זווית כלואה משותפת $\sphericalangle A$. לכן $\triangle ADE \sim \triangle ABC$ לפי צ.ז.צ, ומכאן $DE = \frac{1}{3} \cdot 21 = 7$.`],
    ),
  ]),
  u2.q(11, 3, 'משולש הפוך בתוך משולש לפי צלע זווית צלע', [
    part(
      r`במשולש $\triangle ABC$ הנקודה $D$ על $AB$ והנקודה $E$ על $AC$. נתון $AD = 4$, $AE = 6$, $AB = 12$, $AC = 8$. הוכיחו כי $\triangle ADE \sim \triangle ACB$ (שימו לב לסדר!).`,
      open(r`$\frac{AD}{AC} = \frac{4}{8} = \frac{1}{2}$ ו־$\frac{AE}{AB} = \frac{6}{12} = \frac{1}{2}$, והזווית $\sphericalangle A$ משותפת וכלואה ביניהן, ולכן $\triangle ADE \sim \triangle ACB$ לפי צ.ז.צ.`),
      [r`נסו להתאים את הצלע הקצרה ב־$\triangle ADE$ לצלע הקצרה מבין $AB, AC$ ב־$\triangle ABC$.`],
      [r`$\frac{AD}{AC} = \frac{4}{8} = \frac{1}{2}$ וגם $\frac{AE}{AB} = \frac{6}{12} = \frac{1}{2}$, ובנוסף $\sphericalangle A$ משותפת וכלואה בין הצלעות. לכן $\triangle ADE \sim \triangle ACB$ לפי צ.ז.צ.`],
    ),
    part(
      r`אם $BC = 14\text{ ס״מ}$, מהו אורך $DE$ (בס״מ)?`,
      num(7),
      [r`יחס הדמיון הוא $\frac{1}{2}$, ו־$DE$ מתאימה ל־$CB$.`],
      [r`$\frac{DE}{BC} = \frac{1}{2} \implies DE = \frac{14}{2} = 7\text{ ס״מ}$.`],
    ),
  ]),
  u2.quiz(12, 2, 'בחירת משפט הדמיון המתאים לשלוש צלעות',
    part(
      r`צלעות משולש א הן $5, 7, 9$ וצלעות משולש ב הן $15, 21, 27$. לפי איזה משפט המשולשים דומים?`,
      pick(2, 'ז.ז', 'צ.ז.צ', 'צ.צ.צ', 'המשולשים אינם דומים'),
      [r`בדקו את היחס בין כל זוג צלעות מתאימות.`],
      [r`$\frac{5}{15} = \frac{7}{21} = \frac{9}{27} = \frac{1}{3}$, ולכן המשולשים דומים לפי צ.צ.צ.`],
    ),
  ),
  u2.quiz(13, 2, 'בדיקת דמיון צלע צלע צלע שלילית',
    part(
      r`איזה מהמשולשים הבאים **דומה** למשולש שצלעותיו $3, 4, 6$?`,
      pick(1, '$6, 8, 10$', '$4.5, 6, 9$', '$5, 6, 8$', '$9, 12, 16$'),
      [r`בדקו באיזו אפשרות כל שלוש הצלעות הוכפלו באותו מספר.`],
      [r`כאשר מכפילים $3, 4, 6$ ב־$1.5$ מקבלים $4.5, 6, 9$. בשאר האפשרויות היחס אינו אחיד.`],
    ),
  ),
  u2.quiz(14, 2, 'זיהוי הזווית הכלואה במשפט צלע זווית צלע',
    part(
      r`נתון $\frac{PQ}{XY} = \frac{QR}{YZ}$. איזו זווית שווה נדרשת כדי להוכיח $\triangle PQR \sim \triangle XYZ$ לפי צ.ז.צ?`,
      pick(1, r`$\sphericalangle P = \sphericalangle X$`, r`$\sphericalangle Q = \sphericalangle Y$`, r`$\sphericalangle R = \sphericalangle Z$`, r`$\sphericalangle P = \sphericalangle Z$`),
      [r`איזו אות משותפת לצלעות $PQ$ ו־$QR$?`],
      [r`הזווית הכלואה בין $PQ$ ו־$QR$ היא $\sphericalangle Q$, והזווית הכלואה בין $XY$ ו־$YZ$ היא $\sphericalangle Y$.`],
    ),
  ),

  // ========== 03-parallel-similarity (15..21) ==========
  u3.q(15, 2, 'חישוב קטע על צלע באמצעות ישר מקביל', [
    part(
      r`במשולש $\triangle ABC$ נתון $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$). ידוע ש־$AD = 6$, $DB = 4$ ו־$AE = 9$. מצאו את אורך $EC$.`,
      num(6),
      [r`השתמשו ביחס החלקים $\frac{AD}{DB} = \frac{AE}{EC}$.`],
      [r`$\frac{6}{4} = \frac{9}{EC} \implies 6 \cdot EC = 36 \implies EC = 6$.`],
    ),
  ]),
  u3.q(16, 2, 'חישוב בסיס מקביל במשולש', [
    part(
      r`במשולש $\triangle ABC$ נתון $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$). ידוע ש־$AD = 5$, $DB = 10$ ו־$BC = 18$. חשבו את אורך $DE$.`,
      num(6),
      [r`זכרו לחשב קודם את הצלע המלאה $AB = AD + DB$, ואז להציב $\frac{DE}{BC} = \frac{AD}{AB}$.`],
      [r`$AB = 5 + 10 = 15$. מהדמיון $\triangle ADE \sim \triangle ABC$ נקבל $\frac{DE}{18} = \frac{5}{15} = \frac{1}{3} \implies DE = 6$.`],
    ),
  ]),
  u3.q(17, 3, 'מציאת נעלם עם ישר מקביל לצלע', [
    part(
      r`במשולש $\triangle ABC$ נתון $DE \parallel BC$. ידוע ש־$AD = x$, $DB = 4$, $DE = 6$ ו־$BC = 10$. מצאו את $x$.`,
      num(6),
      [r`כתבו $\frac{AD}{AB} = \frac{DE}{BC}$ כאשר $AB = x + 4$.`],
      [r`$\frac{x}{x + 4} = \frac{6}{10} = \frac{3}{5} \implies 5x = 3x + 12 \implies 2x = 12 \implies x = 6$.`],
    ),
  ]),
  u3.q(18, 3, 'חישוב קטע בצורת שעון חול', [
    part(
      r`הישרים $AB$ ו־$CD$ מקבילים ($AB \parallel CD$), והקטעים $AD$ ו־$BC$ נחתכים בנקודה $O$. נתון $AO = 4$, $OD = 10$ ו־$AB = 6$. חשבו את אורך $CD$.`,
      num(15),
      [r`הוכיחו $\triangle AOB \sim \triangle DOC$ לפי ז.ז (זוויות מתחלפות וקודקודיות), ואז כתבו $\frac{AO}{DO} = \frac{AB}{DC}$.`],
      [r`מ־$AB \parallel CD$ מתקיים $\triangle AOB \sim \triangle DOC$ לפי ז.ז. לכן $\frac{4}{10} = \frac{6}{CD} \implies 4 \cdot CD = 60 \implies CD = 15$.`],
    ),
    part(
      r`אם גם $BC = 21$, מהו אורך הקטע $BO$?`,
      num(6),
      [r`נסמן $BO = x$, אז $CO = 21 - x$, ו־$\frac{BO}{CO} = \frac{4}{10} = \frac{2}{5}$.`],
      [r`$\frac{x}{21 - x} = \frac{2}{5} \implies 5x = 42 - 2x \implies 7x = 42 \implies BO = 6$.`],
    ),
  ]),
  u3.quiz(19, 2, 'זיהוי הפרופורציה הנכונה לבסיס מקביל',
    part(
      r`במשולש $\triangle ABC$ נתון $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$). איזה שוויון **תמיד** נכון?`,
      pick(1, r`$\frac{DE}{BC} = \frac{AD}{DB}$`, r`$\frac{DE}{BC} = \frac{AD}{AB}$`, r`$\frac{DE}{BC} = \frac{DB}{AB}$`, r`$\frac{DE}{BC} = \frac{AE}{EC}$`),
      [r`הבסיס $DE$ הוא צלע של $\triangle ADE$ ו־$BC$ היא צלע של $\triangle ABC$.`],
      [r`מכיוון ש־$\triangle ADE \sim \triangle ABC$, מתקיים $\frac{DE}{BC} = \frac{AD}{AB}$.`],
    ),
  ),
  u3.quiz(20, 2, 'חישוב קטע מהיר בעזרת ישר מקביל',
    part(
      r`במשולש $\triangle ABC$ נתון $DE \parallel BC$, $AD = 3$, $DB = 6$ ו־$AE = 4$. מהו אורך $EC$?`,
      num(8),
      [r`הציבו $\frac{AD}{DB} = \frac{AE}{EC}$.`],
      [r`$\frac{3}{6} = \frac{4}{EC} \implies \frac{1}{2} = \frac{4}{EC} \implies EC = 8$.`],
    ),
  ),
  u3.quiz(21, 3, 'חישוב בסיס גדול מישר מקביל',
    part(
      r`במשולש $\triangle ABC$ נתון $DE \parallel BC$, $AD = 6$, $DB = 3$ ו־$DE = 8$. מהו אורך $BC$?`,
      num(12),
      [r`חשבו $AB = 6 + 3 = 9$, והציבו $\frac{6}{9} = \frac{8}{BC}$.`],
      [r`$AB = 9$, ולכן $\frac{8}{BC} = \frac{6}{9} = \frac{2}{3} \implies BC = 12$.`],
    ),
  ),
];

export default exercises;
