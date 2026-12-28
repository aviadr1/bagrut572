import type { Exercise, Part, PlotFigure, Pt, Tone } from '../../types';
import { text } from '../g10-algebra/draw.ts';

const r = String.raw;
const L = 'g9-geometry/02-isosceles';
const geo = (alt: string, x: Pt, y: Pt, body: Omit<PlotFigure, 'kind' | 'alt' | 'x' | 'y' | 'square' | 'axes' | 'numbers'>): PlotFigure => ({
  kind: 'plot', alt, x, y, square: true, axes: false, numbers: false, ...body,
});
const lbl = (at: Pt, s: string, span: number, color: Tone = 5) => text(at, s, span, color);

const num = (prompt: string, value: number, hints: string[], solution: string[], display = String(value)): Part => ({
  prompt, answer: { kind: 'number', value, tol: 0.01, display }, hints, solution,
});
const deg = (prompt: string, value: number, hints: string[], solution: string[]): Part => ({
  prompt, answer: { kind: 'number', value, tol: 0.01, display: `${value}^\\circ` }, hints, solution,
});
const pick = (prompt: string, options: string[], correct: number, hints: string[], solution: string[]): Part => ({
  prompt, answer: { kind: 'choice', options, correct }, hints, solution,
});
const prove = (prompt: string, display: string, hints: string[], solution: string[]): Part => ({
  prompt, answer: { kind: 'open', display }, hints, solution,
});

const exercises: Exercise[] = [
  /* ===== Unit 4: 01-properties (22..28) ===== */
  {
    id: 'g9-geometry-22', topic: 'g9-geometry', lesson: L, unit: `${L}/01-properties`,
    title: 'זוויות בסיס במשולש שווה שוקיים', level: 1,
    figure: geo('משולש שווה שוקיים ABC שבו AB שווה AC וזווית הראש A היא 48 מעלות', [-1, 7], [-0.8, 5.8], {
      polygons: [{ of: [[0.5, 0.5], [5.5, 0.5], [3, 5.0]], color: 1 }],
      points: [{ at: [3, 5.0], label: 'A', pos: 'ne', color: 1 }, { at: [0.5, 0.5], label: 'B', pos: 'sw', color: 1 }, { at: [5.5, 0.5], label: 'C', pos: 'se', color: 1 }],
      curves: [lbl([3, 3.9], '48°', 8, 2)],
    }),
    parts: [
      deg(r`במשולש שווה שוקיים $\triangle ABC$ ($AB = AC$) זווית הראש היא $\sphericalangle A = 48^\circ$. חשבו את זווית הבסיס $\sphericalangle B$.`, 66,
        [r`שתי זוויות הבסיס שוות, וסכום שלוש הזוויות $180^\circ$.`],
        [r`$\sphericalangle B = \sphericalangle C = \frac{180^\circ - 48^\circ}{2} = \frac{132^\circ}{2} = 66^\circ$.`]),
      deg(r`מהי הזווית החיצונית למשולש ליד קודקוד $C$?`, 114,
        [r`צמודה ל־$\sphericalangle C$ (או סכום $\sphericalangle A + \sphericalangle B$).`],
        [r`$180^\circ - 66^\circ = 114^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-23', topic: 'g9-geometry', lesson: L, unit: `${L}/01-properties`,
    title: 'התלכדות חוצה זווית תיכון וגובה', level: 2,
    figure: geo('משולש שווה שוקיים ABC עם חוצה זווית הראש AD אל הבסיס BC שאורכו 18', [-1, 8], [-1, 5.6], {
      polygons: [{ of: [[0.5, 0.6], [6.5, 0.6], [3.5, 4.8]], color: 1 }],
      segments: [{ from: [3.5, 4.8], to: [3.5, 0.6], color: 2, dash: true }],
      points: [{ at: [3.5, 4.8], label: 'A', pos: 'ne', color: 1 }, { at: [0.5, 0.6], label: 'B', pos: 'sw', color: 1 }, { at: [6.5, 0.6], label: 'C', pos: 'se', color: 1 }, { at: [3.5, 0.6], label: 'D', pos: 'se', color: 2 }],
      curves: [lbl([2.85, 3.55], '27°', 9, 2), lbl([3.5, -0.1], 'BC=18', 9, 5)],
    }),
    parts: [
      num(r`במשולש שווה שוקיים $\triangle ABC$ ($AB = AC$), הקטע $AD$ הוא חוצה זווית הראש $\sphericalangle A$ ($D$ על $BC$). נתון $BC = 18$ ס״מ ו־$\sphericalangle BAD = 27^\circ$. מצאו את אורך $BD$.`, 9,
        ['חוצה זווית הראש מתלכד עם התיכון לבסיס.'],
        [r`$AD$ הוא גם תיכון לבסיס $BC$, ולכן $BD = \frac{18}{2} = 9$ ס״מ.`]),
      deg(r`חשבו את $\sphericalangle B$.`, 63,
        [r`$AD$ הוא גם גובה לבסיס, ולכן $\sphericalangle ADB = 90^\circ$.`],
        [r`במשולש ישר הזווית $\triangle ABD$: $\sphericalangle B = 180^\circ - 90^\circ - 27^\circ = 63^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-24', topic: 'g9-geometry', lesson: L, unit: `${L}/01-properties`,
    title: 'יחס בין זווית הראש לזווית הבסיס', level: 2,
    parts: [
      deg(r`במשולש שווה שוקיים זווית הראש גדולה פי $3$ מזווית הבסיס. חשבו את גודל זווית הבסיס.`, 36,
        [r`סמנו זווית בסיס ב־$x$; אז זווית הראש היא $3x$.`],
        [r`$x + x + 3x = 180 \Rightarrow 5x = 180 \Rightarrow x = 36^\circ$.`]),
      deg(r`מה גודל זווית הראש?`, 108,
        [r`כפלו את זווית הבסיס ב־$3$.`],
        [r`$3 \cdot 36^\circ = 108^\circ$. בדיקה: $108 + 36 + 36 = 180^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-25', topic: 'g9-geometry', lesson: L, unit: `${L}/01-properties`,
    title: 'גובה לבסיס ומשפט פיתגורס בשווה שוקיים', level: 3,
    figure: geo('משולש שווה שוקיים ABC עם שוקיים באורך 13, בסיס 10 וגובה AD', [-1, 8], [-1, 6.2], {
      polygons: [{ of: [[1, 0.6], [6, 0.6], [3.5, 5.4]], color: 1 }],
      segments: [{ from: [3.5, 5.4], to: [3.5, 0.6], color: 2, dash: true }],
      points: [{ at: [3.5, 5.4], label: 'A', pos: 'ne', color: 1 }, { at: [1, 0.6], label: 'B', pos: 'sw', color: 1 }, { at: [6, 0.6], label: 'C', pos: 'se', color: 1 }, { at: [3.5, 0.6], label: 'D', pos: 'se', color: 2 }],
      curves: [lbl([1.65, 3.2], '13', 9, 1), lbl([5.35, 3.2], '13', 9, 1), lbl([3.5, -0.1], '10', 9, 5)],
    }),
    parts: [
      num(r`במשולש שווה שוקיים $\triangle ABC$ ($AB = AC = 13$ ס״מ) אורך הבסיס $BC = 10$ ס״מ. מורידים גובה $AD$ לבסיס $BC$. חשבו את אורך הגובה $AD$.`, 12,
        [r`$AD$ הוא גם תיכון לבסיס, ולכן $BD = 5$ ס״מ. הפעילו פיתגורס ב־$\triangle ABD$.`],
        [r`$BD = \frac{10}{2} = 5$ ס״מ.`, r`$AD = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12$ ס״מ.`]),
      num(r`חשבו את שטח המשולש $\triangle ABC$.`, 60,
        [r`שטח משולש הוא $\frac{\text{בסיס} \cdot \text{גובה}}{2}$.`],
        [r`$S = \frac{10 \cdot 12}{2} = 60$ סמ״ר.`]),
    ],
  },
  {
    id: 'g9-geometry-26', topic: 'g9-geometry', lesson: L, unit: `${L}/01-properties`, use: 'quiz',
    title: 'זווית הראש מזווית הבסיס', level: 1,
    parts: [
      deg(r`במשולש שווה שוקיים זווית הבסיס היא $72^\circ$. מה גודל זווית הראש?`, 36,
        [r`שתי זוויות הבסיס שוות ל־$72^\circ$.`],
        [r`$180^\circ - 72^\circ - 72^\circ = 36^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-27', topic: 'g9-geometry', lesson: L, unit: `${L}/01-properties`, use: 'quiz',
    title: 'התלכדות קווים לבסיס בלבד', level: 1,
    parts: [
      pick(r`במשולש שווה שוקיים $\triangle ABC$ ($AB = AC$), איזה קו מתלכד עם הגובה ועם חוצה הזווית?`,
        ['התיכון לבסיס $BC$', 'התיכון לשוק $AB$', 'התיכון לשוק $AC$', 'כל שלושת התיכונים'], 0,
        ['הסימטריה של הקיפול עוברת מקודקוד הראש אל הבסיס.'],
        ['במשולש שווה שוקיים (שאינו שווה צלעות), רק התיכון לבסיס מתלכד עם הגובה לבסיס וחוצה זווית הראש.']),
    ],
  },
  {
    id: 'g9-geometry-28', topic: 'g9-geometry', lesson: L, unit: `${L}/01-properties`, use: 'quiz',
    title: 'האם זווית בסיס יכולה להיות קהה', level: 1,
    parts: [
      pick('האם זווית בסיס במשולש שווה שוקיים יכולה להיות $95^\circ$?',
        ['כן, אם זווית הראש קטנה מאוד', 'לא, כי סכום שתי זוויות הבסיס יעבור $180^\circ$', 'כן, אם הבסיס ארוך מהשוקיים'], 1,
        [r`חשבו $95^\circ + 95^\circ$.`],
        [r`$95^\circ + 95^\circ = 190^\circ \gt 180^\circ$, בלתי אפשרי. זווית בסיס בשווה שוקיים תמיד חדה.`]),
    ],
  },

  /* ===== Unit 5: 02-prove-isosceles (29..35) ===== */
  {
    id: 'g9-geometry-29', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-isosceles`,
    title: 'הוכחת שווה שוקיים לפי זווית חיצונית', level: 2,
    parts: [
      prove(r`במשולש $\triangle ABC$ נתון $\sphericalangle A = 44^\circ$, והזווית החיצונית ליד קודקוד $C$ היא $112^\circ$. הוכיחו כי $\triangle ABC$ שווה שוקיים וציינו אילו צלעות שוות.`,
        r`\sphericalangle B = \sphericalangle C = 68^\circ \Rightarrow AB = AC`,
        [r`חשבו את $\sphericalangle ACB$ הצמודה ל־$112^\circ$, ואז את $\sphericalangle B$.`],
        [r`טענה: $\sphericalangle ACB = 180^\circ - 112^\circ = 68^\circ$. נימוק: זוויות צמודות.`,
         r`טענה: $\sphericalangle B = 180^\circ - 44^\circ - 68^\circ = 68^\circ$. נימוק: סכום זוויות במשולש.`,
         r`טענה: $AB = AC$, ולכן $\triangle ABC$ שווה שוקיים. נימוק: מול זוויות שוות במשולש מונחות צלעות שוות.`]),
    ],
  },
  {
    id: 'g9-geometry-30', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-isosceles`,
    title: 'הוכחת משולש שווה צלעות והיקפו', level: 2,
    parts: [
      prove(r`במשולש $\triangle ABC$, הנקודה $D$ היא אמצע $BC$ ומתקיים $AD \perp BC$. נתון גם $\sphericalangle B = 60^\circ$. הוכיחו כי $\triangle ABC$ הוא משולש שווה צלעות.`,
        r`AB = AC = BC \text{ (כל הזוויות } 60^\circ\text{)}`,
        ['הראו קודם שהמשולש שווה שוקיים לפי התלכדות גובה ותיכון, ואז חשבו את הזוויות.'],
        [r`טענה: $AD$ הוא תיכון וגם גובה ל־$BC$, ולכן $AB = AC$. נימוק: התלכדות גובה ותיכון מוכיחה שווה שוקיים.`,
         r`טענה: $\sphericalangle C = \sphericalangle B = 60^\circ$, ומסכום זוויות $\sphericalangle A = 60^\circ$.`,
         r`טענה: $\triangle ABC$ שווה צלעות. נימוק: משולש שכל זוויותיו $60^\circ$ הוא שווה צלעות.`]),
      num(r`אם נתון גם ש־$BD = 4.5$ ס״מ, מהו היקף המשולש $\triangle ABC$?`, 27,
        [r`מצאו את $BC = 2 \cdot BD$, ובשווה צלעות כל שלוש הצלעות שוות.`],
        [r`$BC = 2 \cdot 4.5 = 9$ ס״מ, ולכן ההיקף הוא $3 \cdot 9 = 27$ ס״מ.`]),
    ],
  },
  {
    id: 'g9-geometry-31', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-isosceles`,
    title: 'מציאת אורכי צלעות דרך שוויון זוויות', level: 2,
    parts: [
      num(r`במשולש $\triangle ABC$ נתון $\sphericalangle A = 50^\circ$ ו־$\sphericalangle B = 80^\circ$. עוד נתון $AB = 3x - 4$ ו־$BC = x + 10$. מצאו את $x$.`, 7,
        [r`חשבו את $\sphericalangle C$ ובדקו אילו שתי צלעות שוות מול הזוויות השוות.`],
        [r`$\sphericalangle C = 180^\circ - 50^\circ - 80^\circ = 50^\circ = \sphericalangle A$.`,
         r`מול $\sphericalangle A$ נמצאת $BC$, ומול $\sphericalangle C$ נמצאת $AB$, ולכן $AB = BC$.`,
         r`$3x - 4 = x + 10 \Rightarrow 2x = 14 \Rightarrow x = 7$.`]),
      num(r`מהו אורך הצלע $AB$?`, 17,
        [r`הציבו $x = 7$ בביטוי $3x - 4$.`],
        [r`$AB = 3 \cdot 7 - 4 = 17$. בדיקה: $BC = 7 + 10 = 17$.`]),
    ],
  },
  {
    id: 'g9-geometry-32', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-isosceles`,
    title: 'שני משולשים שווי שוקיים צמודים', level: 3,
    figure: geo('משולש ABC ונקודה D על BC כך ש־AB שווה AD שווה DC, וזווית C היא 34 מעלות', [-0.8, 9.2], [-0.8, 4.8], {
      polygons: [{ of: [[0.5, 0.5], [8.2, 0.5], [2.2, 4.0]], color: 1 }],
      segments: [{ from: [2.2, 4.0], to: [3.9, 0.5], color: 2 }],
      points: [{ at: [2.2, 4.0], label: 'A', pos: 'nw', color: 1 }, { at: [0.5, 0.5], label: 'B', pos: 'sw', color: 1 }, { at: [8.2, 0.5], label: 'C', pos: 'se', color: 1 }, { at: [3.9, 0.5], label: 'D', pos: 'se', color: 2 }],
      curves: [lbl([6.8, 1.05], '34°', 10, 2)],
    }),
    parts: [
      deg(r`במשולש $\triangle ABC$, הנקודה $D$ על הצלע $BC$ כך ש־$AB = AD = DC$. נתון $\sphericalangle C = 34^\circ$. חשבו את $\sphericalangle BAC$.`, 78,
        [r`התחילו מ־$\triangle ADC$ השווה שוקיים, עברו לזווית החיצונית $\sphericalangle ADB$, ואז ל־$\triangle ABD$.`],
        [r`ב־$\triangle ADC$ ($AD = DC$): $\sphericalangle DAC = \sphericalangle C = 34^\circ$.`,
         r`$\sphericalangle ADB = 34^\circ + 34^\circ = 68^\circ$ (זווית חיצונית ל־$\triangle ADC$).`,
         r`ב־$\triangle ABD$ ($AB = AD$): $\sphericalangle B = \sphericalangle ADB = 68^\circ$, ולכן $\sphericalangle BAD = 180^\circ - 68^\circ - 68^\circ = 44^\circ$.`,
         r`לכן $\sphericalangle BAC = 44^\circ + 34^\circ = 78^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-33', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-isosceles`, use: 'quiz',
    title: 'זיהוי הצלעות השוות לפי זוויות', level: 1,
    parts: [
      pick(r`במשולש $\triangle KLM$ מתקיים $\sphericalangle K = \sphericalangle M = 58^\circ$. אילו שתי צלעות שוות?`,
        [r`$KL = KM$`, r`$LM = KL$`, r`$KM = LM$`, 'אי אפשר לדעת'], 1,
        [r`מול $K$ נמצאת $LM$ ומול $M$ נמצאת $KL$.`],
        [r`מול זוויות שוות מונחות צלעות שוות: $LM = KL$.`]),
    ],
  },
  {
    id: 'g9-geometry-34', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-isosceles`, use: 'quiz',
    title: 'תנאי למשולש שווה צלעות', level: 1,
    parts: [
      pick('איזה מהמשולשים הבאים הוא **בהכרח** שווה צלעות?',
        [r`משולש שווה שוקיים עם זווית אחת של $60^\circ$`, r`משולש שווה שוקיים עם זווית אחת של $90^\circ$`, r`משולש שבו שתי זוויות הן $50^\circ$ ו־$65^\circ$`], 0,
        ['בדקו מה יוצאות שתי הזוויות האחרות כשיש זווית של $60^\\circ$ במשולש שווה שוקיים.'],
        [r`בין אם $60^\circ$ היא זווית הראש ובין אם היא זווית הבסיס, שתי הזוויות האחרות יוצאות גם הן $60^\circ$, ולכן המשולש שווה צלעות.`]),
    ],
  },
  {
    id: 'g9-geometry-35', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-isosceles`, use: 'quiz',
    title: 'התלכדות שמובילה לשווה שוקיים', level: 2,
    parts: [
      pick(r`במשולש $\triangle ABC$, הקטע $AD$ הוא גם גובה ל־$BC$ וגם חוצה את $\sphericalangle A$. מה מותר להסיק מיד?`,
        [r`$AB = AC$`, r`$AB = BC$`, r`$\sphericalangle A = 90^\circ$`, r`$\triangle ABC$ שווה צלעות`], 0,
        ['התלכדות של שניים מבין תיכון, גובה וחוצה זווית מאותו קודקוד מוכיחה שווה שוקיים.'],
        [r`הקודקוד הוא $A$, ולכן השוקיים השוות הן $AB = AC$.`]),
    ],
  },

  /* ===== Unit 6: 03-isosceles-combined (36..42) ===== */
  {
    id: 'g9-geometry-36', topic: 'g9-geometry', lesson: L, unit: `${L}/03-isosceles-combined`,
    title: 'חוצה זווית ומקביל שיוצרים שווה שוקיים', level: 3,
    figure: geo('משולש ABC עם חוצה זווית BD וקטע DE מקביל ל־BC', [-0.8, 8.8], [-0.8, 5.6], {
      polygons: [{ of: [[0.5, 0.5], [7.8, 0.5], [3.2, 4.8]], color: 1 }],
      segments: [{ from: [0.5, 0.5], to: [5.5, 2.65], color: 3 }, { from: [1.85, 2.65], to: [5.5, 2.65], color: 2 }],
      points: [{ at: [3.2, 4.8], label: 'A', pos: 'ne', color: 1 }, { at: [0.5, 0.5], label: 'B', pos: 'sw', color: 1 }, { at: [7.8, 0.5], label: 'C', pos: 'se', color: 1 }, { at: [5.5, 2.65], label: 'D', pos: 'ne', color: 2 }, { at: [1.85, 2.65], label: 'E', pos: 'nw', color: 2 }],
    }),
    parts: [
      prove(r`ב־$\triangle ABC$, הקטע $BD$ חוצה את $\sphericalangle B$ ($D$ על $AC$). דרך $D$ מעבירים $DE \parallel BC$ ($E$ על $AB$). הוכיחו כי $EB = ED$.`,
        r`\sphericalangle EBD = \sphericalangle DBC = \sphericalangle EDB \Rightarrow EB = ED`,
        [r`הראו ש־$\sphericalangle EBD = \sphericalangle EDB$ בעזרת חוצה זווית ומקבילים.`],
        [r`טענה: $\sphericalangle EBD = \sphericalangle DBC$. נימוק: נתון ש־$BD$ חוצה זווית.`,
         r`טענה: $\sphericalangle EDB = \sphericalangle DBC$. נימוק: זוויות מתחלפות בין מקבילים ($DE \parallel BC$).`,
         r`טענה: $\sphericalangle EBD = \sphericalangle EDB$. נימוק: כלל המעבר.`,
         r`טענה: $EB = ED$. נימוק: מול זוויות שוות ב־$\triangle EBD$ מונחות צלעות שוות.`]),
      num(r`נתון גם $AB = 14$ ס״מ ו־$AE = 6$ ס״מ. חשבו את אורך $ED$.`, 8,
        [r`חשבו את $EB = AB - AE$, והשתמשו ב־$ED = EB$.`],
        [r`$EB = 14 - 6 = 8$ ס״מ, ולכן $ED = EB = 8$ ס״מ.`]),
    ],
  },
  {
    id: 'g9-geometry-37', topic: 'g9-geometry', lesson: L, unit: `${L}/03-isosceles-combined`,
    title: 'היקף משולש משני חוצי זוויות ומקביל', level: 4,
    parts: [
      num(r`ב־$\triangle ABC$, חוצי הזוויות $\sphericalangle B$ ו־$\sphericalangle C$ נפגשים בנקודה $I$. דרך $I$ מעבירים ישר מקביל ל־$BC$ החותך את $AB$ ב־$E$ ואת $AC$ ב־$F$. נתון $AB = 12$ ס״מ ו־$AC = 15$ ס״מ. חשבו את היקף $\triangle AEF$.`, 27,
        [r`הוכיחו כי $EI = EB$ ו־$FI = FC$, והחליפו את $EF = EI + IF$ בסכום $EB + FC$.`],
        [r`לפי תבנית חוצה זווית + מקביל: $EI = EB$ ו־$FI = FC$.`,
         r`היקף $\triangle AEF$ הוא $AE + EI + IF + AF = (AE + EB) + (AF + FC) = AB + AC = 12 + 15 = 27$ ס״מ.`]),
    ],
  },
  {
    id: 'g9-geometry-38', topic: 'g9-geometry', lesson: L, unit: `${L}/03-isosceles-combined`,
    title: 'חוצה זווית חיצונית לראש מקביל לבסיס', level: 4,
    parts: [
      prove(r`במשולש שווה שוקיים $\triangle ABC$ ($AB = AC$) ממשיכים את $BA$ מעבר ל־$A$ לנקודה $E$. הקרן $AD$ חוצה את הזווית החיצונית $\sphericalangle CAE$. הוכיחו כי $AD \parallel BC$.`,
        r`\sphericalangle CAD = \sphericalangle C \Rightarrow AD \parallel BC`,
        [r`סמנו $\sphericalangle B = \sphericalangle C = \alpha$, מצאו את $\sphericalangle CAE$ ואת מחציתה.`],
        [r`טענה: $\sphericalangle B = \sphericalangle C = \alpha$. נימוק: זוויות בסיס במשולש שווה שוקיים.`,
         r`טענה: $\sphericalangle CAE = 2\alpha$. נימוק: זווית חיצונית למשולש שווה לסכום שתי הפנימיות שאינן צמודות לה.`,
         r`טענה: $\sphericalangle CAD = \alpha = \sphericalangle C$. נימוק: $AD$ חוצה את $\sphericalangle CAE$.`,
         r`טענה: $AD \parallel BC$. נימוק: זוויות מתחלפות שוות, ולכן הישרים מקבילים.`]),
    ],
  },
  {
    id: 'g9-geometry-39', topic: 'g9-geometry', lesson: L, unit: `${L}/03-isosceles-combined`,
    title: 'מקביל לבסיס בתוך משולש שווה שוקיים', level: 3,
    parts: [
      num(r`במשולש שווה שוקיים $\triangle ABC$ ($AB = AC = 16$ ס״מ) מעבירים $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$). נתון $AD = 7$ ס״מ. חשבו את אורך $EC$.`, 9,
        [r`הראו ש־$\triangle ADE$ גם הוא שווה שוקיים ($AD = AE$), ואז חסרו מ־$AC$.`],
        [r`$\sphericalangle ADE = \sphericalangle B = \sphericalangle C = \sphericalangle AED$ (מתאימות בין מקבילים וזוויות בסיס שוות).`,
         r`לכן $AE = AD = 7$ ס״מ, ומכאן $EC = AC - AE = 16 - 7 = 9$ ס״מ.`]),
    ],
  },
  {
    id: 'g9-geometry-40', topic: 'g9-geometry', lesson: L, unit: `${L}/03-isosceles-combined`, use: 'quiz',
    title: 'מסקנה מחוצה זווית וישר מקביל', level: 2,
    parts: [
      pick(r`ב־$\triangle ABC$, $BD$ חוצה את $\sphericalangle B$ ו־$DE \parallel BC$ ($E$ על $AB$). איזה שוויון מתקיים בהכרח?`,
        [r`$EB = ED$`, r`$AE = EB$`, r`$ED = BC$`, r`$AD = DC$`], 0,
        ['חפשו את הזוויות המתחלפות ב־$\\triangle EBD$.'],
        [r`$\sphericalangle EBD = \sphericalangle DBC = \sphericalangle EDB$, ולכן $EB = ED$.`]),
    ],
  },
  {
    id: 'g9-geometry-41', topic: 'g9-geometry', lesson: L, unit: `${L}/03-isosceles-combined`, use: 'quiz',
    title: 'חישוב צלע בתבנית מקביל וחוצה זווית', level: 2,
    parts: [
      num(r`ב־$\triangle ABC$, $BD$ חוצה את $\sphericalangle B$ ו־$DE \parallel BC$ ($E$ על $AB$). אם $AB = 11$ ס״מ ו־$AE = 4$ ס״מ, מהו אורך $ED$?`, 7,
        [r`$ED = EB = AB - AE$.`],
        [r`$EB = 11 - 4 = 7$ ס״מ, ומתבנית שווה השוקיים $ED = EB = 7$ ס״מ.`]),
    ],
  },
  {
    id: 'g9-geometry-42', topic: 'g9-geometry', lesson: L, unit: `${L}/03-isosceles-combined`, use: 'quiz',
    title: 'זווית בסיס במשולש פנימי עם מקביל', level: 2,
    parts: [
      deg(r`במשולש שווה שוקיים $\triangle ABC$ ($AB = AC$) זווית הראש $\sphericalangle A = 50^\circ$. מעבירים $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$). מה גודלה של $\sphericalangle AED$?`, 65,
        [r`$\sphericalangle AED = \sphericalangle C$ (מתאימות).`],
        [r`$\sphericalangle C = \frac{180^\circ - 50^\circ}{2} = 65^\circ$, ולכן $\sphericalangle AED = 65^\circ$.`]),
    ],
  },
  /* ===== Enriched Track A multi-step (73..74) ===== */
  {
    id: 'g9-geometry-73', topic: 'g9-geometry', lesson: L, unit: `${L}/03-isosceles-combined`,
    title: 'משולש שווה שוקיים פנימי על ידי חפיפה', level: 4,
    stem: r`במשולש שווה שוקיים $\triangle ABC$ ($AB = AC$), הנקודות $D$ ו־$E$ נמצאות על הבסיס $BC$ (בסדר $B, D, E, C$) כך ש־$BD = CE$.`,
    figure: geo('משולש שווה שוקיים ABC עם נקודות D ו־E על הבסיס BC כך ש־BD שווה CE', [-0.8, 9.2], [-0.8, 4.6], {
      polygons: [{ of: [[0.5, 0.5], [8.5, 0.5], [4.5, 3.9]], color: 1 }],
      segments: [{ from: [4.5, 3.9], to: [2.6, 0.5], color: 2 }, { from: [4.5, 3.9], to: [6.4, 0.5], color: 2 }],
      points: [
        { at: [4.5, 3.9], label: 'A', pos: 'ne', color: 1 }, { at: [0.5, 0.5], label: 'B', pos: 'sw', color: 1 },
        { at: [8.5, 0.5], label: 'C', pos: 'se', color: 1 }, { at: [2.6, 0.5], label: 'D', pos: 'se', color: 2 }, { at: [6.4, 0.5], label: 'E', pos: 'sw', color: 2 },
      ],
    }),
    parts: [
      prove(r`הוכיחו כי המשולש $\triangle ADE$ הוא משולש שווה שוקיים ($AD = AE$).`,
        r`\triangle ABD \cong \triangle ACE \text{ (צ.ז.צ)} \Rightarrow AD = AE`,
        [r`הוכיחו חפיפה בין $\triangle ABD$ ל־$\triangle ACE$ לפי משפט צ.ז.צ.`],
        [r`טענה: $AB = AC$. נימוק: נתון כי $\triangle ABC$ שווה שוקיים.`,
         r`טענה: $\sphericalangle B = \sphericalangle C$. נימוק: זוויות בסיס במשולש שווה שוקיים שוות.`,
         r`טענה: $BD = CE$. נימוק: נתון.`,
         r`טענה: $\triangle ABD \cong \triangle ACE$ (צ.ז.צ), ולכן $AD = AE$. נימוק: צלעות מתאימות במשולשים חופפים שוות, ולכן $\triangle ADE$ שווה שוקיים.`]),
      deg(r`נתון גם כי $\sphericalangle BAC = 100^\circ$ ו־$\sphericalangle BAD = 25^\circ$. חשבו את $\sphericalangle ADE$.`, 65,
        [r`חשבו תחילה את זווית הבסיס $\sphericalangle B$, ואז השתמשו בכך ש־$\sphericalangle ADE$ חיצונית ל־$\triangle ABD$.`],
        [r`טענה: $\sphericalangle B = \frac{180^\circ - 100^\circ}{2} = 40^\circ$. נימוק: סכום זוויות במשולש וזוויות בסיס שוות.`,
         r`טענה: $\sphericalangle ADE = \sphericalangle B + \sphericalangle BAD = 40^\circ + 25^\circ = 65^\circ$. נימוק: זווית חיצונית למשולש שווה לסכום שתי הפנימיות שאינן צמודות לה.`]),
      deg(r`חשבו את גודלה של $\sphericalangle DAE$.`, 50,
        [r`ב־$\triangle ADE$ השווה שוקיים שתי זוויות הבסיס שוות ל־$65^\circ$.`],
        [r`טענה: $\sphericalangle AED = \sphericalangle ADE = 65^\circ$. נימוק: זוויות בסיס במשולש שווה שוקיים $\triangle ADE$.`,
         r`טענה: $\sphericalangle DAE = 180^\circ - 65^\circ - 65^\circ = 50^\circ$. נימוק: סכום זוויות במשולש.`]),
    ],
  },
  {
    id: 'g9-geometry-74', topic: 'g9-geometry', lesson: L, unit: `${L}/03-isosceles-combined`,
    title: 'היקף גובה ושטח במשולש שווה שוקיים', level: 4,
    stem: r`במשולש שווה שוקיים $\triangle ABC$ ($AB = AC$) הורידו גובה $AD$ לבסיס $BC$. נתון כי היקף $\triangle ABC$ הוא $64$ ס״מ ואורך הבסיס $BC = 24$ ס״מ.`,
    figure: geo('משולש שווה שוקיים ABC עם בסיס 24 וגובה AD לבסיס', [-1, 8.6], [-1, 5.8], {
      polygons: [{ of: [[0.8, 0.6], [6.8, 0.6], [3.8, 4.8]], color: 1 }],
      segments: [{ from: [3.8, 4.8], to: [3.8, 0.6], color: 2, dash: true }],
      points: [{ at: [3.8, 4.8], label: 'A', pos: 'ne', color: 1 }, { at: [0.8, 0.6], label: 'B', pos: 'sw', color: 1 }, { at: [6.8, 0.6], label: 'C', pos: 'se', color: 1 }, { at: [3.8, 0.6], label: 'D', pos: 'se', color: 2 }],
      curves: [lbl([3.8, -0.15], 'BC=24', 9.6, 5)],
    }),
    parts: [
      prove(r`נמקו מדוע $AB = 20$ ס״מ ומדוע $BD = 12$ ס״מ.`,
        r`AB = \frac{64-24}{2} = 20,\quad BD = \frac{24}{2} = 12`,
        [r`השתמשו בהיקף המשולש ובהתלכדות הגובה לבסיס עם התיכון לבסיס.`],
        [r`טענה: $AB + AC = 64 - 24 = 40$ ס״מ, ומכיוון ש־$AB = AC$ מתקיים $AB = 20$ ס״מ. נימוק: היקף משולש ונתון $AB = AC$.`,
         r`טענה: $BD = \frac{BC}{2} = \frac{24}{2} = 12$ ס״מ. נימוק: במשולש שווה שוקיים הגובה לבסיס מתלכד עם התיכון לבסיס.`]),
      num(r`חשבו את אורך הגובה $AD$ (בס״מ).`, 16,
        [r`הפעילו משפט פיתגורס במשולש ישר הזווית $\triangle ABD$.`],
        [r`טענה: $\sphericalangle ADB = 90^\circ$. נימוק: $AD$ גובה ל־$BC$.`,
         r`לפי משפט פיתגורס ב־$\triangle ABD$: $AD^2 + 12^2 = 20^2 \Rightarrow AD^2 = 400 - 144 = 256 \Rightarrow AD = 16$ ס״מ.`]),
      num(r`חשבו את שטח המשולש $\triangle ABC$ (בסמ״ר).`, 192,
        [r`הציבו בנוסחת שטח משולש $S = \frac{BC \cdot AD}{2}$.`],
        [r`$S_{\triangle ABC} = \frac{BC \cdot AD}{2} = \frac{24 \cdot 16}{2} = 192$ סמ״ר.`]),
    ],
  },
];

export default exercises;
