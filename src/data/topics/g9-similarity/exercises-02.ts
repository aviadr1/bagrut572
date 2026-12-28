import type { Exercise } from '../../types';
import { frac, num, open, part, pick, r, unit } from './make.ts';

const u1 = unit('g9-similarity/02-ratios-and-areas/01-perimeters-and-lines');
const u2 = unit('g9-similarity/02-ratios-and-areas/02-area-ratio');
const u3 = unit('g9-similarity/02-ratios-and-areas/03-similarity-combined');

const exercises: Exercise[] = [
  // ========== 01-perimeters-and-lines (22..28) ==========
  u1.q(22, 2, 'חישוב היקף של משולש דומה', [
    part(
      r`נתון $\triangle ABC \sim \triangle DEF$. אורכי הצלעות של $\triangle ABC$ הם $5\text{ ס״מ}$, $7\text{ ס״מ}$ ו־$9\text{ ס״מ}$. הצלע $DE$ המתאימה לצלע $AB = 5\text{ ס״מ}$ היא באורך $15\text{ ס״מ}$. חשבו את ההיקף של $\triangle DEF$ (בס״מ).`,
      num(63),
      [r`חשבו את היקף $\triangle ABC$ והכפילו ביחס הדמיון $\frac{15}{5}$.`],
      [r`$P_{\triangle ABC} = 5 + 7 + 9 = 21\text{ ס״מ}$, ויחס הדמיון הוא $\frac{15}{5} = 3$. לכן $P_{\triangle DEF} = 21 \cdot 3 = 63\text{ ס״מ}$.`],
    ),
  ]),
  u1.q(23, 2, 'יחס גבהים מתאימים במשולשים דומים', [
    part(
      r`נתון $\triangle ABC \sim \triangle PQR$. הגובה לצלע $BC$ הוא $6\text{ ס״מ}$, והגובה המתאים לצלע $QR$ הוא $10\text{ ס״מ}$. מהו יחס הדמיון $\frac{BC}{QR}$?`,
      frac(3, 5),
      [r`יחס הגבהים המתאימים שווה ליחס הדמיון.`],
      [r`$\frac{BC}{QR} = \frac{h_1}{h_2} = \frac{6}{10} = \frac{3}{5}$.`],
    ),
    part(
      r`אם $QR = 25\text{ ס״מ}$, מהו אורך הצלע $BC$ (בס״מ)?`,
      num(15),
      [r`הציבו $\frac{BC}{25} = \frac{3}{5}$.`],
      [r`$BC = 25 \cdot \frac{3}{5} = 15\text{ ס״מ}$.`],
    ),
  ]),
  u1.q(24, 2, 'תיכונים והיקפים במשולשים דומים', [
    part(
      r`היקפי שני משולשים דומים הם $24\text{ ס״מ}$ ו־$36\text{ ס״מ}$. התיכון במשולש הגדול הוא $12\text{ ס״מ}$. מהו אורך התיכון המתאים במשולש הקטן (בס״מ)?`,
      num(8),
      [r`יחס התיכונים שווה ליחס ההיקפים $\frac{24}{36} = \frac{2}{3}$.`],
      [r`$\frac{m}{12} = \frac{24}{36} = \frac{2}{3} \implies m = 8\text{ ס״מ}$.`],
    ),
  ]),
  u1.q(25, 3, 'חוצי זוויות וצלע חסרה בדמיון', [
    part(
      r`במשולשים דומים $\triangle ABC \sim \triangle DEF$, אורך חוצה הזווית $AL$ הוא $9\text{ ס״מ}$, ואורך חוצה הזווית המתאים $DM$ הוא $12\text{ ס״מ}$. אם ההפרש בין היקף $\triangle DEF$ להיקף $\triangle ABC$ הוא $14\text{ ס״מ}$, מצאו את היקף $\triangle ABC$ (בס״מ).`,
      num(42),
      [r`יחס ההיקפים הוא $\frac{9}{12} = \frac{3}{4}$. סמנו את ההיקפים ב־$3x$ ו־$4x$.`],
      [r`יחס הדמיון הוא $\frac{9}{12} = \frac{3}{4}$. נסמן $P_{\triangle ABC} = 3x$ ו־$P_{\triangle DEF} = 4x$. מההפרש $4x - 3x = 14$ נקבל $x = 14$, ולכן $P_{\triangle ABC} = 3 \cdot 14 = 42\text{ ס״מ}$.`],
    ),
  ]),
  u1.quiz(26, 2, 'יחס היקפים לפי יחס דמיון',
    part(
      r`יחס הדמיון בין שני משולשים הוא $3:7$. מהו יחס ההיקפים שלהם?`,
      pick(0, '$3:7$', '$9:49$', '$6:14$', '$3:10$'),
      [r`היקף הוא אורך חד־ממדי, ולכן יחס ההיקפים שווה בדיוק ליחס הדמיון.`],
      [r`יחס ההיקפים של משולשים דומים שווה ליחס הדמיון שלהם, כלומר $3:7$.`],
    ),
  ),
  u1.quiz(27, 2, 'חישוב גובה מתאים במשולש דומה',
    part(
      r`שני משולשים דומים ביחס צלעות $2:5$. הגובה במשולש הקטן הוא $4\text{ ס״מ}$. מהו אורך הגובה המתאים במשולש הגדול (בס״מ)?`,
      num(10),
      [r`הציבו $\frac{4}{h} = \frac{2}{5}$.`],
      [r`$\frac{4}{h} = \frac{2}{5} \implies 2h = 20 \implies h = 10\text{ ס״מ}$.`],
    ),
  ),
  u1.quiz(28, 2, 'יחס קווים מיוחדים במשולשים דומים',
    part(
      r`אם יחס הדמיון בין שני משולשים הוא $k$, איזה מהגדלים הבאים **אינו** נמצא ביחס $k$?`,
      pick(3, 'היקפי המשולשים', 'גבהים מתאימים', 'תיכונים מתאימים', 'שטחי המשולשים'),
      [r`בדקו איזה גודל נמדד בסמ״ר ולא בס״מ.`],
      [r`היקפים, גבהים ותיכונים מתאימים נמצאים ביחס $k$, ואילו השטחים נמצאים ביחס $k^2$.`],
    ),
  ),

  // ========== 02-area-ratio (29..35) ==========
  u2.q(29, 2, 'חישוב שטח מתוך יחס צלעות', [
    part(
      r`נתון $\triangle ABC \sim \triangle DEF$, $AB = 4\text{ ס״מ}$ ו־$DE = 6\text{ ס״מ}$. מהו יחס השטחים $\frac{S_{\triangle ABC}}{S_{\triangle DEF}}$?`,
      frac(4, 9),
      [r`מצאו את יחס הדמיון $k = \frac{4}{6} = \frac{2}{3}$ והעלו בריבוע.`],
      [r`$k = \frac{4}{6} = \frac{2}{3}$, ולכן $\frac{S_{\triangle ABC}}{S_{\triangle DEF}} = \left(\frac{2}{3}\right)^2 = \frac{4}{9}$.`],
    ),
    part(
      r`אם שטח $\triangle ABC$ הוא $16\text{ סמ״ר}$, מהו שטח $\triangle DEF$ (בסמ״ר)?`,
      num(36),
      [r`הציבו $\frac{16}{S_{\triangle DEF}} = \frac{4}{9}$.`],
      [r`$\frac{16}{S_{\triangle DEF}} = \frac{4}{9} \implies 4 \cdot S_{\triangle DEF} = 144 \implies S_{\triangle DEF} = 36\text{ סמ״ר}$.`],
    ),
  ]),
  u2.q(30, 3, 'מציאת צלע מתוך יחס שטחים', [
    part(
      r`שני משולשים דומים שטחיהם $12\text{ סמ״ר}$ ו־$27\text{ סמ״ר}$. אורך צלע במשולש הקטן הוא $8\text{ ס״מ}$. מהו אורך הצלע המתאימה במשולש הגדול (בס״מ)?`,
      num(12),
      [r`צמצמו $\frac{12}{27}$ והוציאו שורש ריבועי כדי למצוא את יחס הדמיון $k$.`],
      [r`$k^2 = \frac{12}{27} = \frac{4}{9} \implies k = \frac{2}{3}$. מכאן $\frac{8}{x} = \frac{2}{3} \implies x = 12\text{ ס״מ}$.`],
    ),
  ]),
  u2.q(31, 3, 'יחס שטחים עם ישר מקביל ושטח טרפז', [
    part(
      r`במשולש $\triangle ABC$ נתון $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$), כך ש־$AD = 2\text{ ס״מ}$ ו־$DB = 4\text{ ס״מ}$. אם שטח $\triangle ABC$ הוא $45\text{ סמ״ר}$, חשבו את שטח $\triangle ADE$ (בסמ״ר).`,
      num(5),
      [r`$AB = 2 + 4 = 6$, ולכן יחס הדמיון הוא $\frac{2}{6} = \frac{1}{3}$. העלו בריבוע ליחס השטחים.`],
      [r`$k = \frac{AD}{AB} = \frac{2}{6} = \frac{1}{3}$, ולכן $\frac{S_{\triangle ADE}}{S_{\triangle ABC}} = \frac{1}{9}$. מכאן $S_{\triangle ADE} = \frac{45}{9} = 5\text{ סמ״ר}$.`],
    ),
    part(
      r`מהו שטח הטרפז $DBCE$ (בסמ״ר)?`,
      num(40),
      [r`שטח הטרפז הוא ההפרש בין שטח המשולש הגדול לשטח המשולש הקטן.`],
      [r`$S_{DBCE} = S_{\triangle ABC} - S_{\triangle ADE} = 45 - 5 = 40\text{ סמ״ר}$.`],
    ),
  ]),
  u2.q(32, 3, 'מציאת היקף משולש דומה מתוך שטחים', [
    part(
      r`שני משולשים דומים שטחיהם $25\text{ סמ״ר}$ ו־$49\text{ סמ״ר}$. ההיקף של המשולש הגדול הוא $42\text{ ס״מ}$. מהו ההיקף של המשולש הקטן (בס״מ)?`,
      num(30),
      [r`הוציאו שורש מיחס השטחים לקבלת יחס ההיקפים $k$.`],
      [r`$k = \sqrt{\frac{25}{49}} = \frac{5}{7}$. לכן $\frac{P}{42} = \frac{5}{7} \implies P = 30\text{ ס״מ}$.`],
    ),
  ]),
  u2.quiz(33, 2, 'יחס שטחים לפי יחס דמיון',
    part(
      r`יחס הדמיון בין שני משולשים הוא $3:4$. מהו יחס השטחים שלהם?`,
      pick(1, '$3:4$', '$9:16$', '$6:8$', '$16:9$'),
      [r`העלו את שני איברי היחס בריבוע.`],
      [r`יחס השטחים הוא $3^2 : 4^2 = 9:16$.`],
    ),
  ),
  u2.quiz(34, 3, 'יחס דמיון מתוך יחס שטחים',
    part(
      r`שטח משולש אחד גדול פי $16$ משטח משולש דומה לו. פי כמה ארוכה כל צלע במשולש הגדול מהצלע המתאימה בקטן?`,
      num(4),
      [r`הוציאו שורש ריבועי מ־$16$.`],
      [r`$k^2 = 16 \implies k = \sqrt{16} = 4$.`],
    ),
  ),
  u2.quiz(35, 3, 'שטח משולש גדול מנתוני יחס דמיון',
    part(
      r`שני משולשים דומים ביחס צלעות $1:3$. שטח המשולש הקטן הוא $7\text{ סמ״ר}$. מהו שטח המשולש הגדול (בסמ״ר)?`,
      num(63),
      [r`יחס השטחים הוא $1^2 : 3^2 = 1:9$.`],
      [r`$S = 7 \cdot 3^2 = 7 \cdot 9 = 63\text{ סמ״ר}$.`],
    ),
  ),

  // ========== 03-similarity-combined (36..42) ==========
  u3.q(36, 3, 'אלכסוני טרפז וחישוב אורכים ושטחים', [
    part(
      r`בטרפז $ABCD$ ($AB \parallel CD$) האלכסונים $AC$ ו־$BD$ נחתכים בנקודה $O$. נתון $AB = 6$, $CD = 15$ ו־$AO = 4$. חשבו את אורך הקטע $CO$.`,
      num(10),
      [r`$\triangle AOB \sim \triangle COD$ לפי ז.ז. הציבו $\frac{AO}{CO} = \frac{AB}{CD}$.`],
      [r`מ־$AB \parallel CD$ מתקיים $\triangle AOB \sim \triangle COD$ לפי ז.ז, ויחס הדמיון הוא $\frac{6}{15} = \frac{2}{5}$. לכן $\frac{4}{CO} = \frac{2}{5} \implies CO = 10$.`],
    ),
    part(
      r`אם שטח $\triangle AOB$ הוא $12\text{ סמ״ר}$, חשבו את שטח $\triangle COD$ (בסמ״ר).`,
      num(75),
      [r`יחס השטחים הוא $\left(\frac{2}{5}\right)^2 = \frac{4}{25}$.`],
      [r`$\frac{12}{S_{\triangle COD}} = \frac{4}{25} \implies S_{\triangle COD} = 75\text{ סמ״ר}$.`],
    ),
  ]),
  u3.q(37, 3, 'גובה ליתר במשולש ישר זווית', [
    part(
      r`במשולש ישר זווית $\triangle ABC$ ($\sphericalangle C = 90^\circ$) הורידו גובה $CD$ ליתר $AB$. נתון $AD = 3\text{ ס״מ}$ ו־$DB = 12\text{ ס״מ}$. חשבו את אורך הגובה $CD$ (בס״מ).`,
      num(6),
      [r`מהדמיון $\triangle ACD \sim \triangle CBD$ מתקיים $CD^2 = AD \cdot DB$.`],
      [r`$\triangle ACD \sim \triangle CBD$ לפי ז.ז, ולכן $\frac{AD}{CD} = \frac{CD}{DB} \implies CD^2 = 3 \cdot 12 = 36 \implies CD = 6\text{ ס״מ}$.`],
    ),
    part(
      r`חשבו את שטח המשולש $\triangle ABC$ (בסמ״ר).`,
      num(45),
      [r`אורך היתר הוא $AB = AD + DB = 15\text{ ס״מ}$, והגובה אליו הוא $CD = 6\text{ ס״מ}$.`],
      [r`$AB = 3 + 12 = 15\text{ ס״מ}$, ולכן $S_{\triangle ABC} = \frac{15 \cdot 6}{2} = 45\text{ סמ״ר}$.`],
    ),
  ]),
  u3.q(38, 4, 'דמיון משולשים ושילוב משפט פיתגורס', [
    part(
      r`במשולש ישר זווית $\triangle ABC$ ($\sphericalangle B = 90^\circ$) נתון $AB = 6\text{ ס״מ}$ ו־$BC = 8\text{ ס״מ}$. על היתר $AC$ בוחרים נקודה $D$ כך ש־$AD = 5\text{ ס״מ}$, ומורידים מ־$D$ אנך $DE$ לצלע $AB$ ($E$ על $AB$). חשבו את אורך היתר $AC$ (בס״מ).`,
      num(10),
      [r`השתמשו במשפט פיתגורס ב־$\triangle ABC$.`],
      [r`$AC = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = 10\text{ ס״מ}$.`],
    ),
    part(
      r`חשבו את אורך האנך $DE$ (בס״מ).`,
      num(4),
      [r`$\triangle ADE \sim \triangle ACB$ לפי ז.ז ($\sphericalangle A$ משותפת וזווית ישרה). הציבו $\frac{DE}{BC} = \frac{AD}{AC}$.`],
      [r`ב־$\triangle ADE$ ו־$\triangle ACB$ יש זווית משותפת $\sphericalangle A$ וזווית $90^\circ$, ולכן $\triangle ADE \sim \triangle ACB$. מכאן $\frac{DE}{8} = \frac{5}{10} = \frac{1}{2} \implies DE = 4\text{ ס״מ}$.`],
    ),
  ]),
  u3.q(39, 4, 'דמיון משולש הפוך וחישוב שטח', [
    part(
      r`במשולש $\triangle ABC$ הנקודה $D$ על $AB$ והנקודה $E$ על $AC$, כך ש־$\sphericalangle ADE = \sphericalangle C$. הוכיחו כי $\triangle ADE \sim \triangle ACB$.`,
      open(r`$\sphericalangle A$ משותפת לשני המשולשים ונתון $\sphericalangle ADE = \sphericalangle C$, ולכן $\triangle ADE \sim \triangle ACB$ לפי ז.ז.`),
      [r`חפשו את הזווית המשותפת בנוסף לזווית השווה הנתונה.`],
      [r`במשולשים $\triangle ADE$ ו־$\triangle ACB$: הזווית $\sphericalangle A$ משותפת, ונתון $\sphericalangle ADE = \sphericalangle ACB$. לכן $\triangle ADE \sim \triangle ACB$ לפי ז.ז.`],
    ),
    part(
      r`נתון גם $AD = 6$, $AE = 4$ ו־$AC = 12$. חשבו את אורך הצלע $AB$.`,
      num(8),
      [r`מהדמיון $\triangle ADE \sim \triangle ACB$ מתקיים $\frac{AD}{AC} = \frac{AE}{AB}$.`],
      [r`$\frac{6}{12} = \frac{4}{AB} \implies \frac{1}{2} = \frac{4}{AB} \implies AB = 8$.`],
    ),
    part(
      r`אם שטח $\triangle ADE$ הוא $10\text{ סמ״ר}$, מהו שטח $\triangle ABC$ (בסמ״ר)?`,
      num(40),
      [r`יחס הדמיון הוא $\frac{6}{12} = \frac{1}{2}$, ולכן יחס השטחים הוא $\frac{1}{4}$.`],
      [r`יחס הדמיון הוא $\frac{1}{2}$, לכן יחס השטחים הוא $\frac{1}{4}$, ו־$S_{\triangle ABC} = 4 \cdot 10 = 40\text{ סמ״ר}$.`],
    ),
  ]),
  u3.quiz(40, 3, 'יחס שטחים באלכסוני טרפז',
    part(
      r`בטרפז $ABCD$ ($AB \parallel CD$) האלכסונים נחתכים ב־$O$. נתון $AB = 5$ ו־$CD = 10$. מהו היחס $\frac{S_{\triangle AOB}}{S_{\triangle COD}}$?`,
      frac(1, 4),
      [r`$\triangle AOB \sim \triangle COD$ ביחס $\frac{5}{10} = \frac{1}{2}$. העלו בריבוע.`],
      [r`$k = \frac{AB}{CD} = \frac{5}{10} = \frac{1}{2}$, ולכן $\frac{S_{\triangle AOB}}{S_{\triangle COD}} = \left(\frac{1}{2}\right)^2 = \frac{1}{4}$.`],
    ),
  ),
  u3.quiz(41, 3, 'גובה ליתר במשולש ישר זווית מהיר',
    part(
      r`במשולש ישר זווית $\triangle ABC$ ($\sphericalangle C = 90^\circ$) הגובה $CD$ מחלק את היתר לחלקים $AD = 4$ ו־$DB = 16$. מהו אורך הגובה $CD$?`,
      num(8),
      [r`השתמשו בנוסחה $CD^2 = AD \cdot DB$.`],
      [r`$CD^2 = 4 \cdot 16 = 64 \implies CD = 8$.`],
    ),
  ),
  u3.quiz(42, 4, 'שטח טרפז מתוך משולש חתוך במקביל',
    part(
      r`במשולש $\triangle ABC$ מעבירים $DE \parallel BC$ כך ש־$\frac{AD}{AB} = \frac{2}{3}$. אם שטח $\triangle ABC$ הוא $27\text{ סמ״ר}$, מהו שטח הטרפז $DBCE$ (בסמ״ר)?`,
      num(15),
      [r`חשבו קודם את שטח $\triangle ADE$ לפי יחס שטחים $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$, ואז החסירו מ־$27$.`],
      [r`$S_{\triangle ADE} = \frac{4}{9} \cdot 27 = 12\text{ סמ״ר}$, ולכן $S_{DBCE} = 27 - 12 = 15\text{ סמ״ר}$.`],
    ),
  ),
];

export default exercises;
