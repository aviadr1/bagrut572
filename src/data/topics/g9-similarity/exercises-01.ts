import type { Exercise, PlotFigure, Pt, Tone } from '../../types';
import { text } from '../g10-algebra/draw.ts';
import { frac, num, open, part, pick, r, unit } from './make.ts';

const geo = (alt: string, x: Pt, y: Pt, body: Omit<PlotFigure, 'kind' | 'alt' | 'x' | 'y' | 'square' | 'axes' | 'numbers'>): PlotFigure => ({
  kind: 'plot', alt, x, y, square: true, axes: false, numbers: false, ...body,
});
const lbl = (at: Pt, s: string, span: number, color: Tone = 5) => text(at, s, span, color);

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
  ], {
    figure: geo('שני משולשים AOB ו־COD הנחתכים בקודקוד O בצורת שעון חול עם AO=6, BO=8, CO=9', [-1, 9.5], [-0.8, 5.2], {
      polygons: [{ of: [[0.5, 4.2], [3.5, 2.2], [0.8, 0.8]], color: 1 }, { of: [[3.5, 2.2], [8.0, 0.4], [8.2, 4.4]], color: 2 }],
      points: [
        { at: [0.5, 4.2], label: 'A', pos: 'nw', color: 1 }, { at: [0.8, 0.8], label: 'B', pos: 'sw', color: 1 },
        { at: [3.5, 2.2], label: 'O', pos: 'ne', color: 5 }, { at: [8.0, 0.4], label: 'C', pos: 'se', color: 2 }, { at: [8.2, 4.4], label: 'D', pos: 'ne', color: 2 },
      ],
      curves: [lbl([2.2, 3.55], '6', 10.5, 1), lbl([2.2, 1.15], '8', 10.5, 1), lbl([5.7, 0.95], '9', 10.5, 2)],
    }),
  }),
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
  ], {
    figure: geo('משולש ABC שבתוכו משולש קטן ADE עם AD=4, AB=12, AE=6, AC=18, BC=21', [-0.8, 9.0], [-1, 5.8], {
      polygons: [{ of: [[0.5, 0.6], [8.0, 0.6], [3.5, 5.1]], color: 1 }],
      segments: [{ from: [2.5, 3.6], to: [5.0, 3.6], color: 2 }],
      points: [
        { at: [3.5, 5.1], label: 'A', pos: 'ne', color: 1 }, { at: [0.5, 0.6], label: 'B', pos: 'sw', color: 1 }, { at: [8.0, 0.6], label: 'C', pos: 'se', color: 1 },
        { at: [2.5, 3.6], label: 'D', pos: 'nw', color: 2 }, { at: [5.0, 3.6], label: 'E', pos: 'ne', color: 2 },
      ],
      curves: [lbl([2.6, 4.45], '4', 9.8, 2), lbl([4.6, 4.45], '6', 9.8, 2), lbl([4.25, -0.15], '21', 9.8, 1)],
    }),
  }),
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
  ], {
    figure: geo('משולש ABC ובתוכו משולש ADE הפוך עם AD=4, AE=6, AB=12, AC=8', [-0.8, 9.0], [-0.8, 5.8], {
      polygons: [{ of: [[0.6, 0.5], [7.8, 0.5], [4.5, 5.1]], color: 1 }],
      segments: [{ from: [3.2, 3.57], to: [6.97, 1.65], color: 2 }],
      points: [
        { at: [4.5, 5.1], label: 'A', pos: 'ne', color: 1 }, { at: [0.6, 0.5], label: 'B', pos: 'sw', color: 1 }, { at: [7.8, 0.5], label: 'C', pos: 'se', color: 1 },
        { at: [3.2, 3.57], label: 'D', pos: 'nw', color: 2 }, { at: [6.97, 1.65], label: 'E', pos: 'ne', color: 2 },
      ],
      curves: [lbl([3.4, 4.45], '4', 9.8, 2), lbl([6.15, 3.6], '6', 9.8, 2), lbl([4.2, -0.1], '14', 9.8, 1)],
    }),
  }),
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
  ], {
    figure: geo('משולש ABC עם קטע DE מקביל לבסיס BC, כאשר AD=6, DB=4, AE=9', [-0.8, 8.8], [-0.8, 5.8], {
      polygons: [{ of: [[0.5, 0.5], [7.8, 0.5], [3.6, 5.1]], color: 1 }],
      segments: [{ from: [1.74, 2.34], to: [6.12, 2.34], color: 2 }],
      points: [
        { at: [3.6, 5.1], label: 'A', pos: 'ne', color: 1 }, { at: [0.5, 0.5], label: 'B', pos: 'sw', color: 1 }, { at: [7.8, 0.5], label: 'C', pos: 'se', color: 1 },
        { at: [1.74, 2.34], label: 'D', pos: 'nw', color: 2 }, { at: [6.12, 2.34], label: 'E', pos: 'ne', color: 2 },
      ],
      curves: [lbl([2.1, 3.85], '6', 9.6, 2), lbl([0.7, 1.5], '4', 9.6, 1), lbl([5.35, 3.85], '9', 9.6, 2)],
    }),
  }),
  u3.q(16, 2, 'חישוב בסיס מקביל במשולש', [
    part(
      r`במשולש $\triangle ABC$ נתון $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$). ידוע ש־$AD = 5$, $DB = 10$ ו־$BC = 18$. חשבו את אורך $DE$.`,
      num(6),
      [r`זכרו לחשב קודם את הצלע המלאה $AB = AD + DB$, ואז להציב $\frac{DE}{BC} = \frac{AD}{AB}$.`],
      [r`$AB = 5 + 10 = 15$. מהדמיון $\triangle ADE \sim \triangle ABC$ נקבל $\frac{DE}{18} = \frac{5}{15} = \frac{1}{3} \implies DE = 6$.`],
    ),
  ], {
    figure: geo('משולש ABC עם קטע DE מקביל לבסיס BC=18, כאשר AD=5 ו־DB=10', [-0.8, 8.8], [-1, 5.8], {
      polygons: [{ of: [[0.5, 0.6], [7.8, 0.6], [3.8, 5.1]], color: 1 }],
      segments: [{ from: [2.7, 3.6], to: [5.13, 3.6], color: 2 }],
      points: [
        { at: [3.8, 5.1], label: 'A', pos: 'ne', color: 1 }, { at: [0.5, 0.6], label: 'B', pos: 'sw', color: 1 }, { at: [7.8, 0.6], label: 'C', pos: 'se', color: 1 },
        { at: [2.7, 3.6], label: 'D', pos: 'nw', color: 2 }, { at: [5.13, 3.6], label: 'E', pos: 'ne', color: 2 },
      ],
      curves: [lbl([2.85, 4.45], '5', 9.6, 2), lbl([1.15, 2.2], '10', 9.6, 1), lbl([4.15, -0.15], '18', 9.6, 1)],
    }),
  }),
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
  ], {
    figure: geo('שני קטעים מקבילים AB ו־CD שביניהם משולשי שעון חול AOB ו־DOC הנחתכים ב־O', [-0.8, 9.2], [-1, 5.4], {
      polygons: [{ of: [[2.8, 4.4], [5.8, 4.4], [4.0, 2.8]], color: 1 }, { of: [[4.0, 2.8], [0.8, 0.5], [8.3, 0.5]], color: 2 }],
      points: [
        { at: [2.8, 4.4], label: 'A', pos: 'nw', color: 1 }, { at: [5.8, 4.4], label: 'B', pos: 'ne', color: 1 },
        { at: [4.0, 2.8], label: 'O', pos: 'ne', color: 5 }, { at: [0.8, 0.5], label: 'C', pos: 'sw', color: 2 }, { at: [8.3, 0.5], label: 'D', pos: 'se', color: 2 },
      ],
      curves: [lbl([4.3, 4.85], '6', 10, 1), lbl([3.0, 3.6], '4', 10, 1), lbl([6.4, 1.85], '10', 10, 2)],
    }),
  }),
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

  // ========== Enriched Track A multi-step (43..44) ==========
  u3.q(43, 4, 'דמיון משולשים במקבילית וחישוב אלכסון ושטח', [
    part(
      r`הוכיחו כי $\triangle AOE \sim \triangle COD$ ומצאו את יחס הדמיון $\frac{AE}{CD}$.`,
      open(r`$\sphericalangle EAO = \sphericalangle DCO$ ו־$\sphericalangle AEO = \sphericalangle CDO$ (מתחלפות בין מקבילים $AB \parallel DC$), לכן $\triangle AOE \sim \triangle COD$ לפי ז.ז, ביחס $\frac{6}{15} = \frac{2}{5}$.`),
      [r`במקבילית $AB \parallel DC$ ו־$DC = AB = AE + EB$. השתמשו בזוויות מתחלפות.`],
      [r`שלב 1 — מציאת $DC$: במקבילית צלעות נגדיות שוות, לכן $DC = AB = 6 + 9 = 15\text{ ס״מ}$.`,
       r`שלב 2 — הוכחת דמיון: מכיוון ש־$AE \parallel DC$, הזוויות $\sphericalangle EAO = \sphericalangle DCO$ (מתחלפות בין מקבילים) ו־$\sphericalangle AOE = \sphericalangle COD$ (קודקודיות). לכן $\triangle AOE \sim \triangle COD$ לפי משפט ז.ז.`,
       r`שלב 3 — יחס הדמיון: $k = \frac{AE}{CD} = \frac{6}{15} = \frac{2}{5}$.`],
    ),
    part(
      r`נתון כי $AO = 4\text{ ס״מ}$. חשבו את אורך האלכסון המלא $AC$ (בס״מ).`,
      num(14),
      [r`מצאו תחילה את $CO$ מתוך $\frac{AO}{CO} = \frac{2}{5}$, ואז חברו $AC = AO + CO$.`],
      [r`מהדמיון $\triangle AOE \sim \triangle COD$ מתקיים $\frac{AO}{CO} = \frac{2}{5}$ (יחס צלעות מתאימות שווה ליחס הדמיון).`,
       r`נציב $AO = 4$: $\frac{4}{CO} = \frac{2}{5} \implies 2\cdot CO = 20 \implies CO = 10\text{ ס״מ}$.`,
       r`לכן אורך האלכסון המלא הוא $AC = AO + CO = 4 + 10 = 14\text{ ס״מ}$.`],
    ),
    part(
      r`אם שטח $\triangle AOE$ הוא $8\text{ סמ״ר}$, חשבו את שטח $\triangle COD$ (בסמ״ר).`,
      num(50),
      [r`יחס השטחים שווה לריבוע יחס הדמיון: $\left(\frac{2}{5}\right)^2 = \frac{4}{25}$.`],
      [r`יחס שטחי משולשים דומים שווה לריבוע יחס הדמיון: $\frac{S_{\triangle AOE}}{S_{\triangle COD}} = \left(\frac{2}{5}\right)^2 = \frac{4}{25}$.`,
       r`נציב $S_{\triangle AOE} = 8$: $\frac{8}{S_{\triangle COD}} = \frac{4}{25} \implies S_{\triangle COD} = 8 \cdot \frac{25}{4} = 50\text{ סמ״ר}$.`],
    ),
  ], {
    stem: r`במקבילית $ABCD$, הנקודה $E$ נמצאת על הצלע $AB$ כך ש־$AE = 6\text{ ס״מ}$ ו־$EB = 9\text{ ס״מ}$. הקטע $DE$ חותך את האלכסון $AC$ בנקודה $O$.`,
    figure: geo('מקבילית ABCD עם נקודה E על AB, אלכסון AC וקטע DE הנחתכים בנקודה O', [-0.8, 9.4], [-1, 4.6], {
      polygons: [{ of: [[0.5, 0.5], [7.0, 0.5], [8.5, 3.6], [2.0, 3.6]], color: 1 }],
      segments: [{ from: [0.5, 0.5], to: [8.5, 3.6], color: 2 }, { from: [2.0, 3.6], to: [3.1, 0.5], color: 3 }],
      points: [
        { at: [0.5, 0.5], label: 'A', pos: 'sw', color: 1 }, { at: [7.0, 0.5], label: 'B', pos: 'se', color: 1 },
        { at: [8.5, 3.6], label: 'C', pos: 'ne', color: 1 }, { at: [2.0, 3.6], label: 'D', pos: 'nw', color: 1 },
        { at: [3.1, 0.5], label: 'E', pos: 'se', color: 3 }, { at: [2.79, 1.39], label: 'O', pos: 'ne', color: 5 },
      ],
      curves: [lbl([1.8, -0.15], '6', 10.2, 3), lbl([5.0, -0.15], '9', 10.2, 1)],
    }),
  }),
  u1.q(44, 4, 'דמיון במשולש ישר זווית עם אנך ליתר', [
    part(
      r`הוכיחו כי $\triangle AED \sim \triangle ABC$.`,
      open(r`$\sphericalangle A$ משותפת לשני המשולשים ו־$\sphericalangle AED = \sphericalangle ABC = 90^\circ$, ולכן $\triangle AED \sim \triangle ABC$ לפי משפט דמיון ז.ז.`),
      [r`חפשו זווית משותפת וזווית ישרה בכל אחד משני המשולשים.`],
      [r`טענה: $\sphericalangle DAE = \sphericalangle CAB$. נימוק: זווית משותפת לשני המשולשים.`,
       r`טענה: $\sphericalangle AED = \sphericalangle ABC = 90^\circ$. נימוק: נתון $DE \perp AC$ ו־$\sphericalangle B = 90^\circ$.`,
       r`מסקנה: $\triangle AED \sim \triangle ABC$ לפי משפט דמיון ז.ז.`],
    ),
    part(
      r`חשבו את אורך האנך $DE$ (בס״מ).`,
      num(8),
      [r`חשבו תחילה את היתר $AC$ במשפט פיתגורס, ואז הציבו $\frac{DE}{BC} = \frac{AD}{AC}$.`],
      [r`שלב 1 — חישוב היתר $AC$: לפי משפט פיתגורס ב־$\triangle ABC$, $AC = \sqrt{12^2 + 16^2} = \sqrt{144 + 256} = 20\text{ ס״מ}$.`,
       r`שלב 2 — פרופורציה מהדמיון $\triangle AED \sim \triangle ABC$: $\frac{DE}{BC} = \frac{AD}{AC}$ (צלעות מתאימות).`,
       r`שלב 3 — הצבה: $\frac{DE}{16} = \frac{10}{20} = \frac{1}{2} \implies DE = 8\text{ ס״מ}$.`],
    ),
    part(
      r`חשבו את אורך הקטע $EC$ (בס״מ).`,
      num(14),
      [r`מצאו את $AE$ מהדמיון (או מפיתגורס ב־$\triangle AED$), וחסרו מ־$AC = 20$.`],
      [r`מהדמיון $\frac{AE}{AB} = \frac{1}{2} \implies AE = \frac{12}{2} = 6\text{ ס״מ}$ (בדיקה: $6^2+8^2=10^2$).`,
       r`לכן $EC = AC - AE = 20 - 6 = 14\text{ ס״מ}$.`],
    ),
  ], {
    stem: r`במשולש ישר זווית $\triangle ABC$ ($\sphericalangle B = 90^\circ$) נתון $AB = 12\text{ ס״מ}$ ו־$BC = 16\text{ ס״מ}$. על הניצב $AB$ בוחרים נקודה $D$ כך ש־$AD = 10\text{ ס״מ}$, ומורידים מ־$D$ אנך $DE$ ליתר $AC$ ($E$ על $AC$).`,
    figure: geo('משולש ישר זווית ABC עם ניצבים 12 ו־16, נקודה D על AB ואנך DE ליתר AC', [-1, 9.2], [-1, 5.6], {
      polygons: [{ of: [[0.5, 0.6], [0.5, 4.8], [8.0, 0.6]], color: 1 }],
      segments: [{ from: [0.5, 1.3], to: [2.3, 3.79], color: 2 }],
      points: [
        { at: [0.5, 4.8], label: 'A', pos: 'nw', color: 1 }, { at: [0.5, 0.6], label: 'B', pos: 'sw', color: 1 },
        { at: [8.0, 0.6], label: 'C', pos: 'se', color: 1 }, { at: [0.5, 1.3], label: 'D', pos: 'nw', color: 2 },
        { at: [2.3, 3.79], label: 'E', pos: 'ne', color: 2 },
      ],
      curves: [lbl([-0.2, 2.7], '12', 10.2, 1), lbl([4.25, -0.15], '16', 10.2, 1)],
    }),
  }),
];

export default exercises;
