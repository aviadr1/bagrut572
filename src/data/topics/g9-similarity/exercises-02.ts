import type { Exercise, PlotFigure, Pt, Tone } from '../../types';
import { text } from '../g10-algebra/draw.ts';
import { frac, num, open, part, pick, r, unit } from './make.ts';

const geo = (alt: string, x: Pt, y: Pt, body: Omit<PlotFigure, 'kind' | 'alt' | 'x' | 'y' | 'square' | 'axes' | 'numbers'>): PlotFigure => ({
  kind: 'plot', alt, x, y, square: true, axes: false, numbers: false, ...body,
});
const lbl = (at: Pt, s: string, span: number, color: Tone = 5) => text(at, s, span, color);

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
  ], {
    figure: geo('שני משולשים דומים ABC ו־DEF עם צלעות מתאימות 4 ו־6', [-0.6, 10.6], [-0.8, 5.2], {
      polygons: [{ of: [[0.4, 0.5], [3.6, 0.5], [1.8, 3.1]], color: 1 }, { of: [[4.8, 0.5], [9.6, 0.5], [6.9, 4.4]], color: 2 }],
      points: [
        { at: [1.8, 3.1], label: 'A', pos: 'ne', color: 1 }, { at: [0.4, 0.5], label: 'B', pos: 'sw', color: 1 }, { at: [3.6, 0.5], label: 'C', pos: 'se', color: 1 },
        { at: [6.9, 4.4], label: 'D', pos: 'ne', color: 2 }, { at: [4.8, 0.5], label: 'E', pos: 'sw', color: 2 }, { at: [9.6, 0.5], label: 'F', pos: 'se', color: 2 },
      ],
      curves: [lbl([0.7, 2.0], '4', 11.2, 1), lbl([5.4, 2.6], '6', 11.2, 2)],
    }),
  }),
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
  ], {
    figure: geo('משולש ABC עם קטע DE מקביל ל־BC המחלק אותו למשולש ADE ולטרפז DBCE', [-0.8, 8.8], [-0.8, 5.8], {
      polygons: [{ of: [[0.6, 0.5], [7.8, 0.5], [3.6, 5.0]], color: 1 }, { of: [[2.6, 3.5], [5.0, 3.5], [3.6, 5.0]], color: 2 }],
      points: [
        { at: [3.6, 5.0], label: 'A', pos: 'ne', color: 1 }, { at: [0.6, 0.5], label: 'B', pos: 'sw', color: 1 }, { at: [7.8, 0.5], label: 'C', pos: 'se', color: 1 },
        { at: [2.6, 3.5], label: 'D', pos: 'nw', color: 2 }, { at: [5.0, 3.5], label: 'E', pos: 'ne', color: 2 },
      ],
      curves: [lbl([2.65, 4.35], '2', 9.6, 2), lbl([1.15, 2.1], '4', 9.6, 1)],
    }),
  }),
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
  ], {
    figure: geo('טרפז ABCD עם בסיסים AB=6 ו־CD=15 ואלכסונים הנחתכים ב־O', [-0.8, 9.4], [-1, 5.0], {
      polygons: [{ of: [[0.5, 0.6], [8.5, 0.6], [6.0, 4.1], [2.8, 4.1]], color: 1 }],
      segments: [{ from: [2.8, 4.1], to: [8.5, 0.6], color: 2 }, { from: [6.0, 4.1], to: [0.5, 0.6], color: 3 }],
      points: [
        { at: [2.8, 4.1], label: 'A', pos: 'nw', color: 1 }, { at: [6.0, 4.1], label: 'B', pos: 'ne', color: 1 },
        { at: [8.5, 0.6], label: 'C', pos: 'se', color: 1 }, { at: [0.5, 0.6], label: 'D', pos: 'sw', color: 1 },
        { at: [4.43, 3.1], label: 'O', pos: 'ne', color: 5 },
      ],
      curves: [lbl([4.4, 4.55], '6', 10.2, 1), lbl([4.5, -0.15], '15', 10.2, 1)],
    }),
  }),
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
  ], {
    figure: geo('משולש ישר זווית ABC עם גובה CD ליתר AB המחלק אותו ל־3 ו־12', [-0.8, 9.2], [-1, 4.6], {
      polygons: [{ of: [[0.5, 0.6], [8.5, 0.6], [2.1, 3.8]], color: 1 }],
      segments: [{ from: [2.1, 3.8], to: [2.1, 0.6], color: 2, dash: true }],
      points: [
        { at: [0.5, 0.6], label: 'A', pos: 'sw', color: 1 }, { at: [8.5, 0.6], label: 'B', pos: 'se', color: 1 },
        { at: [2.1, 3.8], label: 'C', pos: 'ne', color: 1 }, { at: [2.1, 0.6], label: 'D', pos: 'se', color: 2 },
      ],
      curves: [lbl([1.3, -0.15], '3', 10, 1), lbl([5.3, -0.15], '12', 10, 1)],
    }),
  }),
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

  // ========== Enriched Track A multi-step (45..46) ==========
  u2.q(45, 4, 'מציאת יחס דמיון וצלעות משטחי משולש וטרפז', [
    part(
      r`מהו יחס הדמיון $\frac{AD}{AB}$?`,
      frac(3, 5),
      [r`חשבו תחילה את השטח הכולל $S_{\triangle ABC} = S_{\triangle ADE} + S_{DBCE}$, ואז הוציאו שורש מיחס השטחים.`],
      [r`שלב 1 — שטח המשולש הגדול: $S_{\triangle ABC} = 18 + 32 = 50\text{ סמ״ר}$ (חיבור שטחים זרים).`,
       r`שלב 2 — דמיון המשולשים: מ־$DE \parallel BC$ מתקיים $\triangle ADE \sim \triangle ABC$ (זוויות מתאימות שוות, ז.ז).`,
       r`שלב 3 — מיחס שטחים ליחס דמיון: $k^2 = \frac{S_{\triangle ADE}}{S_{\triangle ABC}} = \frac{18}{50} = \frac{9}{25} \implies k = \sqrt{\frac{9}{25}} = \frac{3}{5}$.`],
    ),
    part(
      r`אם $DE = 12\text{ ס״מ}$, חשבו את אורך הבסיס $BC$ (בס״מ).`,
      num(20),
      [r`הציבו בפרופורציה $\frac{DE}{BC} = \frac{3}{5}$.`],
      [r`מהדמיון $\triangle ADE \sim \triangle ABC$ מתקיים $\frac{DE}{BC} = k = \frac{3}{5}$.`,
       r`נציב $DE = 12$: $\frac{12}{BC} = \frac{3}{5} \implies 3 \cdot BC = 60 \implies BC = 20\text{ ס״מ}$.`],
    ),
    part(
      r`אם $AD = 9\text{ ס״מ}$, חשבו את אורך הקטע $DB$ (בס״מ).`,
      num(6),
      [r`מצאו את הצלע המלאה $AB$ מתוך $\frac{AD}{AB} = \frac{3}{5}$, ואז חסרו $DB = AB - AD$.`],
      [r`מהיחס $\frac{AD}{AB} = \frac{3}{5}$ נקבל $\frac{9}{AB} = \frac{3}{5} \implies AB = 15\text{ ס״מ}$.`,
       r`לכן $DB = AB - AD = 15 - 9 = 6\text{ ס״מ}$.`],
    ),
  ], {
    stem: r`במשולש $\triangle ABC$ מעבירים ישר $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$). נתון כי שטח $\triangle ADE$ הוא $18\text{ סמ״ר}$ ושטח הטרפז $DBCE$ הוא $32\text{ סמ״ר}$.`,
    figure: geo('משולש ABC עם קטע DE מקביל ל־BC, שטח המשולש העליון 18 ושטח הטרפז 32', [-0.8, 8.8], [-0.8, 5.8], {
      polygons: [{ of: [[0.5, 0.5], [7.9, 0.5], [3.7, 5.1]], color: 1 }, { of: [[1.78, 2.34], [6.22, 2.34], [3.7, 5.1]], color: 2 }],
      points: [
        { at: [3.7, 5.1], label: 'A', pos: 'ne', color: 1 }, { at: [0.5, 0.5], label: 'B', pos: 'sw', color: 1 }, { at: [7.9, 0.5], label: 'C', pos: 'se', color: 1 },
        { at: [1.78, 2.34], label: 'D', pos: 'nw', color: 2 }, { at: [6.22, 2.34], label: 'E', pos: 'ne', color: 2 },
      ],
      curves: [lbl([3.85, 3.3], '18', 9.6, 2), lbl([4.1, 1.3], '32', 9.6, 1)],
    }),
  }),
  u3.q(46, 4, 'דמיון תת משולשים ויחס שטחים בגובה ליתר', [
    part(
      r`חשבו את אורך הגובה $CD$ (בס״מ).`,
      num(6),
      [r`מהדמיון $\triangle ACD \sim \triangle CBD$ מתקיים $CD^2 = AD \cdot DB$.`],
      [r`שלב 1 — הוכחת דמיון: ב־$\triangle ACD$ ו־$\triangle CBD$ יש זווית ישרה ($\sphericalangle ADC = \sphericalangle BDC = 90^\circ$) ו־$\sphericalangle ACD = 90^\circ - \sphericalangle A = \sphericalangle B$, לכן $\triangle ACD \sim \triangle CBD$ לפי ז.ז.`,
       r`שלב 2 — חישוב הגובה: $\frac{AD}{CD} = \frac{CD}{DB} \implies CD^2 = AD \cdot DB = 4 \cdot 9 = 36 \implies CD = 6\text{ ס״מ}$.`],
    ),
    part(
      r`מהו יחס השטחים $\dfrac{S_{\triangle ACD}}{S_{\triangle CBD}}$?`,
      frac(4, 9),
      [r`יחס הדמיון בין $\triangle ACD$ ל־$\triangle CBD$ הוא $\frac{AD}{CD} = \frac{4}{6} = \frac{2}{3}$; העלו בריבוע (או חלקו את שני השטחים ישירות).`],
      [r`דרך א׳ (דמיון): יחס הדמיון הוא $k = \frac{AD}{CD} = \frac{4}{6} = \frac{2}{3}$, ולכן יחס השטחים הוא $k^2 = \left(\frac{2}{3}\right)^2 = \frac{4}{9}$.`,
       r`דרך ב׳ (בדיקה ישירה): $S_{\triangle ACD} = \frac{4\cdot 6}{2} = 12$ ו־$S_{\triangle CBD} = \frac{9\cdot 6}{2} = 27$, ויחסם $\frac{12}{27} = \frac{4}{9}$.`],
    ),
    part(
      r`חשבו את שטח המשולש הגדול $\triangle ABC$ (בסמ״ר).`,
      num(39),
      [r`אורך היתר הוא $AB = AD + DB = 13\text{ ס״מ}$, והגובה אליו הוא $CD = 6\text{ ס״מ}$.`],
      [r`$AB = 4 + 9 = 13\text{ ס״מ}$, ולכן $S_{\triangle ABC} = \frac{13 \cdot 6}{2} = 39\text{ סמ״ר}$ (ובדיקה: $12 + 27 = 39$).`],
    ),
  ], {
    stem: r`במשולש ישר זווית $\triangle ABC$ ($\sphericalangle C = 90^\circ$) הורידו גובה $CD$ ליתר $AB$. נתון כי $AD = 4\text{ ס״מ}$ ו־$DB = 9\text{ ס״מ}$.`,
    figure: geo('משולש ישר זווית ABC עם גובה CD ליתר AB, כאשר AD=4 ו־DB=9', [-0.8, 9.2], [-1, 4.8], {
      polygons: [{ of: [[0.5, 0.6], [8.3, 0.6], [2.9, 4.2]], color: 1 }],
      segments: [{ from: [2.9, 4.2], to: [2.9, 0.6], color: 2, dash: true }],
      points: [
        { at: [0.5, 0.6], label: 'A', pos: 'sw', color: 1 }, { at: [8.3, 0.6], label: 'B', pos: 'se', color: 1 },
        { at: [2.9, 4.2], label: 'C', pos: 'ne', color: 1 }, { at: [2.9, 0.6], label: 'D', pos: 'se', color: 2 },
      ],
      curves: [lbl([1.7, -0.15], '4', 10, 1), lbl([5.6, -0.15], '9', 10, 1)],
    }),
  }),
];

export default exercises;
