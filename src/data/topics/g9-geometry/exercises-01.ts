import type { Exercise, Part, PlotFigure, Pt, Tone } from '../../types';
import { text } from '../g10-algebra/draw.ts';

const r = String.raw;
const L = 'g9-geometry/01-parallel-lines';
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
  /* ===== Unit 1: 01-angles-on-parallels (01..07) ===== */
  {
    id: 'g9-geometry-01', topic: 'g9-geometry', lesson: L, unit: `${L}/01-angles-on-parallels`,
    title: 'זוויות מתאימות וצמודות בין מקבילים', level: 1,
    figure: geo('ישרים מקבילים AB ו־CD עם חותך EF הנחתך ב־P וב־Q, והזווית EPB היא 64 מעלות', [-1, 9], [-1.2, 5.2], {
      segments: [{ from: [0, 3.2], to: [8, 3.2], color: 1 }, { from: [0, 0.8], to: [8, 0.8], color: 1 }, { from: [2.2, -0.5], to: [5.4, 4.6], color: 5 }],
      points: [{ at: [4.52, 3.2], label: 'P', pos: 'nw', color: 1 }, { at: [3.02, 0.8], label: 'Q', pos: 'se', color: 1 }],
      curves: [lbl([0.3, 3.6], 'A', 10, 1), lbl([7.6, 3.6], 'B', 10, 1), lbl([0.3, 1.2], 'C', 10, 1), lbl([7.6, 1.2], 'D', 10, 1), lbl([5.6, 4.5], 'E', 10, 5), lbl([2.0, -0.6], 'F', 10, 5), lbl([5.45, 3.7], '64°', 10, 2)],
    }),
    parts: [
      deg(r`נתון $AB \parallel CD$. הישר $EF$ חותך את $AB$ ב־$P$ ואת $CD$ ב־$Q$ ($E$ מעל $AB$, $A$ ו־$C$ משמאל). נתון $\sphericalangle EPB = 64^\circ$. חשבו את $\sphericalangle PQD$.`, 64,
        [r`בדקו את מיקום $\sphericalangle EPB$ ו־$\sphericalangle PQD$ יחסית למקבילים ולחותך.`],
        [r`שתי הזוויות נמצאות מעל הישר המקביל ומימין לחותך — אלו זוויות מתאימות בין מקבילים.`, r`לכן $\sphericalangle PQD = \sphericalangle EPB = 64^\circ$.`]),
      deg(r`חשבו את $\sphericalangle PQC$.`, 116,
        [r`$\sphericalangle PQC$ ו־$\sphericalangle PQD$ נמצאות זו ליד זו על הישר $CD$.`],
        [r`זוויות צמודות על קו ישר מסתכמות ל־$180^\circ$.`, r`$\sphericalangle PQC = 180^\circ - 64^\circ = 116^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-02', topic: 'g9-geometry', lesson: L, unit: `${L}/01-angles-on-parallels`,
    title: 'ביטויים אלגבריים בזוויות חד־צדדיות', level: 2,
    figure: geo('ישרים מקבילים AB ו־CD עם חותך PQ ושתי זוויות חד־צדדיות 3x+15° ו־2x+15°', [-1, 9], [-1, 5], {
      segments: [{ from: [0, 3.4], to: [8, 3.4], color: 1 }, { from: [0, 0.8], to: [8, 0.8], color: 1 }, { from: [2.4, -0.3], to: [4.8, 4.4], color: 5 }],
      points: [{ at: [4.29, 3.4], label: 'P', pos: 'nw', color: 1 }, { at: [2.96, 0.8], label: 'Q', pos: 'sw', color: 1 }],
      curves: [lbl([0.3, 3.8], 'A', 10, 1), lbl([7.6, 3.8], 'B', 10, 1), lbl([0.3, 1.2], 'C', 10, 1), lbl([7.6, 1.2], 'D', 10, 1), lbl([5.4, 2.85], '3x+15°', 10, 2), lbl([4.6, 1.35], '2x+15°', 10, 3)],
    }),
    parts: [
      num(r`נתון $AB \parallel CD$ וחותך $PQ$. שתי זוויות חד־צדדיות בין המקבילים הן $\sphericalangle BPQ = 3x + 15^\circ$ ו־$\sphericalangle PQD = 2x + 15^\circ$. מצאו את $x$.`, 30,
        [r`סכום זוויות חד־צדדיות בין מקבילים הוא $180^\circ$.`],
        [r`$(3x + 15) + (2x + 15) = 180 \Rightarrow 5x + 30 = 180$.`, r`$5x = 150 \Rightarrow x = 30$.`]),
      deg(r`חשבו את גודלה של $\sphericalangle BPQ$.`, 105,
        [r`הציבו $x = 30$ בביטוי $3x + 15$.`],
        [r`$\sphericalangle BPQ = 3 \cdot 30^\circ + 15^\circ = 105^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-03', topic: 'g9-geometry', lesson: L, unit: `${L}/01-angles-on-parallels`,
    title: 'משוואה עם זוויות מתחלפות', level: 2,
    parts: [
      num(r`נתון $AB \parallel CD$ וחותך $PQ$. הזוויות המתחלפות הן $\sphericalangle APQ = 4x - 10^\circ$ ו־$\sphericalangle PQD = 2x + 34^\circ$. מצאו את $x$.`, 22,
        [r`זוויות מתחלפות בין ישרים מקבילים הן שוות.`],
        [r`$4x - 10 = 2x + 34 \Rightarrow 2x = 44 \Rightarrow x = 22$.`]),
      deg(r`חשבו את הזווית $\sphericalangle APQ$.`, 78,
        [r`הציבו $x = 22$ בביטוי $4x - 10$.`],
        [r`$\sphericalangle APQ = 4 \cdot 22^\circ - 10^\circ = 78^\circ$. בדיקה: $2 \cdot 22^\circ + 34^\circ = 78^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-04', topic: 'g9-geometry', lesson: L, unit: `${L}/01-angles-on-parallels`,
    title: 'חוצה זווית בין ישרים מקבילים', level: 3,
    figure: geo('ישרים מקבילים AB ו־CD, חותך PQ וחוצה הזווית PM הפוגש את CD ב־M', [-1, 9], [-0.8, 4.8], {
      segments: [{ from: [0, 3.4], to: [8, 3.4], color: 1 }, { from: [0, 0.8], to: [8, 0.8], color: 1 }, { from: [3.2, 3.4], to: [2.0, 0.8], color: 5 }, { from: [3.2, 3.4], to: [6.0, 0.8], color: 2 }],
      points: [{ at: [3.2, 3.4], label: 'P', pos: 'nw', color: 1 }, { at: [2.0, 0.8], label: 'Q', pos: 'sw', color: 1 }, { at: [6.0, 0.8], label: 'M', pos: 'se', color: 2 }],
      curves: [lbl([0.3, 3.8], 'A', 10, 1), lbl([7.6, 3.8], 'B', 10, 1), lbl([0.3, 1.2], 'C', 10, 1), lbl([7.6, 1.2], 'D', 10, 1), lbl([3.6, 2.55], '112°', 10, 3)],
    }),
    parts: [
      deg(r`נתון $AB \parallel CD$. הישר $PQ$ חותך את $AB$ ב־$P$ ואת $CD$ ב־$Q$, ונתון $\sphericalangle BPQ = 112^\circ$. הקרן $PM$ חוצה את $\sphericalangle BPQ$ וחותכת את $CD$ ב־$M$. חשבו את $\sphericalangle PMQ$.`, 56,
        [r`חשבו קודם את חצי הזווית $\sphericalangle BPM$, ואז חפשו זווית מתחלפת אליה.`],
        [r`$\sphericalangle BPM = \frac{112^\circ}{2} = 56^\circ$ (חוצה זווית).`, r`$\sphericalangle PMQ = \sphericalangle BPM = 56^\circ$ (זוויות מתחלפות בין מקבילים $AB \parallel CD$, חותך $PM$).`]),
    ],
  },
  {
    id: 'g9-geometry-05', topic: 'g9-geometry', lesson: L, unit: `${L}/01-angles-on-parallels`, use: 'quiz',
    title: 'זיהוי זוג זוויות בין מקבילים', level: 1,
    parts: [
      pick(r`ישר חותך שני ישרים מקבילים. שתי זוויות נמצאות בין המקבילים ומאותו צד של החותך. איך הן נקראות?`,
        ['מתאימות', 'מתחלפות', 'חד־צדדיות', 'קודקודיות'], 2,
        ['שתיהן בין המקבילים ובאותו צד של החותך.'],
        [r`זוויות בין המקבילים ומאותו צד של החותך נקראות זוויות חד־צדדיות, וסכומן $180^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-06', topic: 'g9-geometry', lesson: L, unit: `${L}/01-angles-on-parallels`, use: 'quiz',
    title: 'חישוב זווית חד־צדדית', level: 1,
    parts: [
      deg(r`נתון $a \parallel b$. שתי זוויות חד־צדדיות ביניהן הן $\alpha$ ו־$\beta$. אם $\alpha = 123^\circ$, מה גודלה של $\beta$?`, 57,
        [r`סכום חד־צדדיות בין מקבילים הוא $180^\circ$.`],
        [r`$\beta = 180^\circ - 123^\circ = 57^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-07', topic: 'g9-geometry', lesson: L, unit: `${L}/01-angles-on-parallels`, use: 'quiz',
    title: 'זווית מתאימה עם ביטוי', level: 2,
    parts: [
      num(r`שתי זוויות מתאימות בין ישרים מקבילים הן $5x - 14^\circ$ ו־$3x + 18^\circ$. מהו ערכו של $x$?`, 16,
        ['זוויות מתאימות בין מקבילים שוות זו לזו.'],
        [r`$5x - 14 = 3x + 18 \Rightarrow 2x = 32 \Rightarrow x = 16$.`]),
    ],
  },

  /* ===== Unit 2: 02-prove-parallel (08..14) ===== */
  {
    id: 'g9-geometry-08', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-parallel`,
    title: 'הוכחת מקבילות בעזרת זוויות צמודות', level: 2,
    parts: [
      prove(r`הישר $EF$ חותך את $AB$ ב־$P$ ואת $CD$ ב־$Q$ ($E$ מעל $AB$, $A$ ו־$C$ משמאל). נתון $\sphericalangle EPA = 118^\circ$ ו־$\sphericalangle PQD = 62^\circ$. הוכיחו כי $AB \parallel CD$.`,
        r`\sphericalangle EPB = 62^\circ = \sphericalangle PQD \Rightarrow AB \parallel CD`,
        [r`חשבו את $\sphericalangle EPB$ הצמודה ל־$\sphericalangle EPA$.`],
        [r`טענה: $\sphericalangle EPB = 180^\circ - 118^\circ = 62^\circ$. נימוק: זוויות צמודות על $AB$.`,
         r`טענה: $\sphericalangle EPB = \sphericalangle PQD = 62^\circ$. נימוק: מהחישוב ומהנתון.`,
         r`טענה: $AB \parallel CD$. נימוק: זוויות מתאימות שוות, ולכן הישרים מקבילים.`]),
    ],
  },
  {
    id: 'g9-geometry-09', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-parallel`,
    title: 'מציאת נעלם לקבלת מקבילות', level: 2,
    parts: [
      num(r`ישר חותך שני ישרים $a$ ו־$b$. זוג זוויות חד־צדדיות הן $4x + 8^\circ$ ו־$2x + 22^\circ$. עבור איזה ערך של $x$ יתקיים $a \parallel b$?`, 25,
        [r`כדי ש־$a \parallel b$, סכום החד־צדדיות חייב להיות $180^\circ$.`],
        [r`$(4x + 8) + (2x + 22) = 180 \Rightarrow 6x + 30 = 180 \Rightarrow 6x = 150 \Rightarrow x = 25$.`]),
    ],
  },
  {
    id: 'g9-geometry-10', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-parallel`,
    title: 'הוכחת מקבילות של שני חוצי זוויות', level: 3,
    parts: [
      prove(r`נתון $AB \parallel CD$ וחותך $PQ$. $PM$ חוצה את $\sphericalangle BPQ$ ו־$QN$ חוצה את $\sphericalangle PQC$. הוכיחו כי $PM \parallel QN$.`,
        r`\sphericalangle MPQ = \sphericalangle PQN \Rightarrow PM \parallel QN`,
        [r`השתמשו קודם במתחלפות בין $AB \parallel CD$, ואז בחצאים של זוויות שוות.`],
        [r`טענה: $\sphericalangle BPQ = \sphericalangle PQC$. נימוק: זוויות מתחלפות בין מקבילים ($AB \parallel CD$).`,
         r`טענה: $\sphericalangle MPQ = \frac{1}{2}\sphericalangle BPQ = \frac{1}{2}\sphericalangle PQC = \sphericalangle PQN$. נימוק: חצאים של זוויות שוות — שווים.`,
         r`טענה: $PM \parallel QN$. נימוק: זוויות מתחלפות שוות (ביחס לחותך $PQ$), ולכן הישרים מקבילים.`]),
    ],
  },
  {
    id: 'g9-geometry-11', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-parallel`,
    title: 'בדיקת מקבילות במרובע לפי זוויות', level: 2,
    parts: [
      pick(r`במרובע $ABCD$ נתון $\sphericalangle A = 74^\circ$, $\sphericalangle B = 106^\circ$, $\sphericalangle C = 80^\circ$ ו־$\sphericalangle D = 100^\circ$. איזה זוג צלעות מקביל?`,
        [r`$AB \parallel DC$`, r`$AD \parallel BC$`, 'שני הזוגות מקבילים', 'אף זוג אינו מקביל'], 1,
        [r`בדקו איזה זוג זוויות סמוכות מסתכם ל־$180^\circ$.`],
        [r`$\sphericalangle A + \sphericalangle B = 74^\circ + 106^\circ = 180^\circ$ (חד־צדדיות ביחס לחותך $AB$), ולכן $AD \parallel BC$.`,
         r`לעומת זאת $\sphericalangle A + \sphericalangle D = 174^\circ \neq 180^\circ$, ולכן $AB$ ו־$DC$ אינן מקבילות.`]),
    ],
  },
  {
    id: 'g9-geometry-12', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-parallel`, use: 'quiz',
    title: 'תנאי מספיק להוכחת מקבילות', level: 1,
    parts: [
      pick('ישר חותך שני ישרים. איזה מהנתונים הבאים מוכיח שהשניים מקבילים?',
        [r`זוג זוויות קודקודיות שוות`, r`זוג זוויות צמודות שסכומן $180^\circ$`, r`זוג זוויות מתחלפות שוות`, r`סכום ארבע זוויות סביב נקודה אחת הוא $360^\circ$`], 2,
        ['רק נתון שמערב זוויות משני הצמתים יכול להוכיח מקבילות.'],
        ['זוויות מתחלפות שוות הן תנאי מספיק למקבילות לפי המשפט ההפוך.']),
    ],
  },
  {
    id: 'g9-geometry-13', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-parallel`, use: 'quiz',
    title: 'שני ישרים מאונכים לאותו ישר', level: 1,
    parts: [
      pick(r`נתון $a \perp c$ וגם $b \perp c$ (באותו מישור). מה היחס בין $a$ ל־$b$?`,
        [r`$a \perp b$`, r`$a \parallel b$`, r`$a$ ו־$b$ נחתכים ב־$45^\circ$`, 'אין מספיק נתונים'], 1,
        ['בדקו את הזוויות המתאימות (או החד־צדדיות) שיוצרים $a$ ו־$b$ עם $c$.'],
        [r`הזוויות המתאימות שוות ל־$90^\circ$ (וגם סכום החד־צדדיות $90^\circ + 90^\circ = 180^\circ$), ולכן $a \parallel b$.`]),
    ],
  },
  {
    id: 'g9-geometry-14', topic: 'g9-geometry', lesson: L, unit: `${L}/02-prove-parallel`, use: 'quiz',
    title: 'בדיקת מקבילות לפי מתחלפות', level: 2,
    parts: [
      num(r`ישר חותך שני ישרים $a$ ו־$b$. זוג זוויות מתחלפות הן $3x + 7^\circ$ ו־$5x - 21^\circ$. עבור איזה $x$ מתקיים $a \parallel b$?`, 14,
        ['השוו בין שתי הזוויות המתחלפות.'],
        [r`$3x + 7 = 5x - 21 \Rightarrow 2x = 28 \Rightarrow x = 14$.`]),
    ],
  },

  /* ===== Unit 3: 03-parallel-combined (15..21) ===== */
  {
    id: 'g9-geometry-15', topic: 'g9-geometry', lesson: L, unit: `${L}/03-parallel-combined`,
    title: 'חישוב זווית בקו שבור בין מקבילים', level: 2,
    figure: geo('ישרים מקבילים AB ו־CD וקו שבור AEC ביניהם עם זוויות 42° ו־51°', [-1, 9], [-0.8, 4.8], {
      segments: [{ from: [0, 3.6], to: [8, 3.6], color: 1 }, { from: [0, 0.6], to: [8, 0.6], color: 1 }, { from: [1.6, 3.6], to: [5.4, 2.0], color: 2 }, { from: [5.4, 2.0], to: [2.2, 0.6], color: 2 }, { from: [1.2, 2.0], to: [7.2, 2.0], color: 5, dash: true }],
      points: [{ at: [1.6, 3.6], label: 'A', pos: 'nw', color: 1 }, { at: [2.2, 0.6], label: 'C', pos: 'sw', color: 1 }, { at: [5.4, 2.0], label: 'E', pos: 'ne', color: 2 }],
      curves: [lbl([7.5, 4.0], 'B', 10, 1), lbl([7.5, 1.0], 'D', 10, 1), lbl([3.1, 3.2], '42°', 10, 2), lbl([3.7, 1.0], '51°', 10, 3)],
    }),
    parts: [
      deg(r`נתון $AB \parallel CD$. הנקודה $E$ בין המקבילים יוצרת קו שבור $AEC$ כך ש־$\sphericalangle BAE = 42^\circ$ ו־$\sphericalangle DCE = 51^\circ$ (פונות לאותו צד). חשבו את $\sphericalangle AEC$.`, 93,
        [r`העבירו דרך $E$ קו עזר $EF \parallel AB$ (ולכן גם $EF \parallel CD$).`],
        [r`קו העזר $EF$ מפצל את $\sphericalangle AEC$ לשתי זוויות מתחלפות: $\sphericalangle AEF = 42^\circ$ ו־$\sphericalangle CEF = 51^\circ$.`,
         r`לכן $\sphericalangle AEC = 42^\circ + 51^\circ = 93^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-16', topic: 'g9-geometry', lesson: L, unit: `${L}/03-parallel-combined`,
    title: 'משולש עם ישר מקביל לבסיס', level: 2,
    figure: geo('משולש ABC עם ישר DE מקביל לבסיס BC, זווית A היא 54° וזווית AED היא 63°', [-1, 9], [-0.8, 5.8], {
      polygons: [{ of: [[1, 0.5], [7.5, 0.5], [4.2, 5.0]], color: 1 }],
      segments: [{ from: [2.6, 2.75], to: [5.85, 2.75], color: 2 }],
      points: [{ at: [4.2, 5.0], label: 'A', pos: 'ne', color: 1 }, { at: [1, 0.5], label: 'B', pos: 'sw', color: 1 }, { at: [7.5, 0.5], label: 'C', pos: 'se', color: 1 }, { at: [2.6, 2.75], label: 'D', pos: 'nw', color: 2 }, { at: [5.85, 2.75], label: 'E', pos: 'ne', color: 2 }],
      curves: [lbl([4.2, 4.15], '54°', 10, 1), lbl([5.1, 3.15], '63°', 10, 2)],
    }),
    parts: [
      deg(r`ב־$\triangle ABC$ מעבירים $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$). נתון $\sphericalangle A = 54^\circ$ ו־$\sphericalangle AED = 63^\circ$. חשבו את $\sphericalangle B$.`, 63,
        [r`חשבו קודם את $\sphericalangle ADE$ ב־$\triangle ADE$, ואז השתמשו בזוויות מתאימות.`],
        [r`ב־$\triangle ADE$: $\sphericalangle ADE = 180^\circ - 54^\circ - 63^\circ = 63^\circ$.`,
         r`$\sphericalangle B = \sphericalangle ADE = 63^\circ$ (זוויות מתאימות בין מקבילים $DE \parallel BC$).`]),
      deg(r`מהי הזווית החיצונית ל־$\triangle ABC$ ליד קודקוד $C$?`, 117,
        [r`$\sphericalangle C = \sphericalangle AED = 63^\circ$, או השתמשו בסכום $\sphericalangle A + \sphericalangle B$.`],
        [r`הזווית החיצונית ב־$C$ היא $\sphericalangle A + \sphericalangle B = 54^\circ + 63^\circ = 117^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-17', topic: 'g9-geometry', lesson: L, unit: `${L}/03-parallel-combined`,
    title: 'הוכחת חפיפה בעזרת ישרים מקבילים', level: 3,
    parts: [
      prove(r`הקטעים $AC$ ו־$BD$ נחתכים בנקודה $O$. נתון $AB \parallel CD$ ו־$AO = CO$. הוכיחו כי $AB = CD$.`,
        r`\triangle ABO \cong \triangle CDO \text{ (ז.צ.ז)} \Rightarrow AB = CD`,
        [r`מצאו שתי זוויות שוות במשולשים $\triangle ABO$ ו־$\triangle CDO$ בעזרת מקבילים וקודקודיות.`],
        [r`טענה: $\sphericalangle BAO = \sphericalangle DCO$. נימוק: זוויות מתחלפות בין מקבילים ($AB \parallel CD$).`,
         r`טענה: $AO = CO$. נימוק: נתון.`,
         r`טענה: $\sphericalangle AOB = \sphericalangle COD$. נימוק: זוויות קודקודיות שוות.`,
         r`טענה: $\triangle ABO \cong \triangle CDO$ (ז.צ.ז), ולכן $AB = CD$ (צלעות מתאימות במשולשים חופפים).`]),
    ],
  },
  {
    id: 'g9-geometry-18', topic: 'g9-geometry', lesson: L, unit: `${L}/03-parallel-combined`,
    title: 'שילוב ישרים מקבילים וזווית חיצונית', level: 3,
    parts: [
      deg(r`ב־$\triangle ABC$ ממשיכים את $BC$ מעבר ל־$C$ לנקודה $D$, ומעבירים דרך $C$ קרן $CE \parallel AB$ בתוך הזווית החיצונית $\sphericalangle ACD$. נתון $\sphericalangle ACE = 48^\circ$ ו־$\sphericalangle ECD = 65^\circ$. חשבו את $\sphericalangle ACB$.`, 67,
        [r`הזווית החיצונית $\sphericalangle ACD$ היא סכום שני חלקיה, והיא צמודה ל־$\sphericalangle ACB$.`],
        [r`$\sphericalangle ACD = 48^\circ + 65^\circ = 113^\circ$.`,
         r`$\sphericalangle ACB = 180^\circ - 113^\circ = 67^\circ$ (זוויות צמודות).`]),
      deg(r`חשבו את $\sphericalangle A$.`, 48,
        [r`חפשו זווית מתחלפת ל־$\sphericalangle ACE$ בין המקבילים $AB \parallel CE$.`],
        [r`$\sphericalangle A = \sphericalangle ACE = 48^\circ$ (זוויות מתחלפות בין מקבילים $AB \parallel CE$, חותך $AC$).`]),
    ],
  },
  {
    id: 'g9-geometry-19', topic: 'g9-geometry', lesson: L, unit: `${L}/03-parallel-combined`, use: 'quiz',
    title: 'קו שבור מהיר בין מקבילים', level: 2,
    parts: [
      deg(r`נתון $AB \parallel CD$ וקו שבור $AEC$ ביניהם עם $\sphericalangle BAE = 29^\circ$ ו־$\sphericalangle DCE = 46^\circ$ (פונות לאותו צד). מה גודלה של $\sphericalangle AEC$?`, 75,
        ['קו עזר מקביל דרך $E$ מחלק את הזווית לשתי מתחלפות.'],
        [r`$\sphericalangle AEC = 29^\circ + 46^\circ = 75^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-20', topic: 'g9-geometry', lesson: L, unit: `${L}/03-parallel-combined`, use: 'quiz',
    title: 'זווית במשולש עם מקביל לבסיס', level: 2,
    parts: [
      deg(r`ב־$\triangle ABC$ מעבירים $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$). נתון $\sphericalangle B = 58^\circ$ ו־$\sphericalangle C = 71^\circ$. מה גודלה של $\sphericalangle ADE$?`, 58,
        [r`$\sphericalangle ADE$ ו־$\sphericalangle B$ הן זוויות מתאימות.`],
        [r`$\sphericalangle ADE = \sphericalangle B = 58^\circ$ (מתאימות בין מקבילים).`]),
    ],
  },
  {
    id: 'g9-geometry-21', topic: 'g9-geometry', lesson: L, unit: `${L}/03-parallel-combined`, use: 'quiz',
    title: 'חוק המעבר בישרים מקבילים', level: 1,
    parts: [
      pick(r`נתון $a \parallel b$ וגם $b \parallel c$. מה נובע מכך?`,
        [r`$a \perp c$`, r`$a \parallel c$`, r`$a$ ו־$c$ נחתכים`, 'אי אפשר לדעת'], 1,
        ['שני ישרים המקבילים לישר שלישי מקבילים זה לזה.'],
        [r`לפי חוק המעבר במקבילים, $a \parallel c$.`]),
    ],
  },
  /* ===== Enriched Track A multi-step (71..72) ===== */
  {
    id: 'g9-geometry-71', topic: 'g9-geometry', lesson: L, unit: `${L}/03-parallel-combined`,
    title: 'חוצי זוויות חד צדדיות בין מקבילים', level: 4,
    stem: r`נתון $AB \parallel CD$. הישר $EF$ חותך את $AB$ ב־$P$ ואת $CD$ ב־$Q$ ($E$ מעל $AB$, $B$ ו־$D$ מימין). הקרן $PM$ חוצה את $\sphericalangle BPQ$ והקרן $QM$ חוצה את $\sphericalangle PQD$, והן נפגשות בנקודה $M$.`,
    figure: geo('ישרים מקבילים AB ו־CD עם חותך EF ושני חוצי זוויות PM ו־QM הנפגשים בנקודה M', [-1, 9], [-1, 5.2], {
      segments: [
        { from: [0, 3.6], to: [8, 3.6], color: 1 }, { from: [0, 0.6], to: [8, 0.6], color: 1 },
        { from: [1.8, -0.4], to: [4.2, 4.6], color: 5 },
        { from: [3.72, 3.6], to: [5.4, 1.9], color: 2 }, { from: [2.28, 0.6], to: [5.4, 1.9], color: 3 },
      ],
      points: [
        { at: [3.72, 3.6], label: 'P', pos: 'nw', color: 1 }, { at: [2.28, 0.6], label: 'Q', pos: 'sw', color: 1 },
        { at: [5.4, 1.9], label: 'M', pos: 'ne', color: 2 },
      ],
      curves: [lbl([0.3, 4.0], 'A', 10, 1), lbl([7.6, 4.0], 'B', 10, 1), lbl([0.3, 1.0], 'C', 10, 1), lbl([7.6, 1.0], 'D', 10, 1), lbl([4.45, 4.6], 'E', 10, 5), lbl([1.6, -0.5], 'F', 10, 5)],
    }),
    parts: [
      prove(r`הוכיחו כי $\sphericalangle PMQ = 90^\circ$ (כלומר $PM \perp QM$).`,
        r`\sphericalangle MPQ + \sphericalangle MQP = 90^\circ \Rightarrow \sphericalangle PMQ = 90^\circ`,
        [r`התחילו מסכום הזוויות החד־צדדיות $\sphericalangle BPQ + \sphericalangle PQD = 180^\circ$ וחלקו ב־$2$.`],
        [r`טענה: $\sphericalangle BPQ + \sphericalangle PQD = 180^\circ$. נימוק: זוויות חד־צדדיות בין מקבילים ($AB \parallel CD$) מסתכמות ל־$180^\circ$.`,
         r`טענה: $\sphericalangle MPQ = \frac{1}{2}\sphericalangle BPQ$ ו־$\sphericalangle MQP = \frac{1}{2}\sphericalangle PQD$. נימוק: נתון כי $PM$ ו־$QM$ חוצי זוויות.`,
         r`טענה: $\sphericalangle MPQ + \sphericalangle MQP = \frac{1}{2}(\sphericalangle BPQ + \sphericalangle PQD) = \frac{180^\circ}{2} = 90^\circ$. נימוק: חיבור שוויונות והצבה.`,
         r`טענה: $\sphericalangle PMQ = 180^\circ - 90^\circ = 90^\circ$. נימוק: סכום זוויות ב־$\triangle PMQ$ הוא $180^\circ$.`]),
      deg(r`נתון כי $\sphericalangle EPB = 56^\circ$. חשבו את $\sphericalangle MQP$.`, 28,
        [r`מצאו את $\sphericalangle PQD$ כזווית מתאימה ל־$\sphericalangle EPB$, וחלקו ב־$2$.`],
        [r`טענה: $\sphericalangle PQD = \sphericalangle EPB = 56^\circ$. נימוק: זוויות מתאימות בין מקבילים ($AB \parallel CD$).`,
         r`טענה: $\sphericalangle MQP = \frac{56^\circ}{2} = 28^\circ$. נימוק: $QM$ חוצה את $\sphericalangle PQD$.`]),
      deg(r`חשבו את $\sphericalangle MPQ$.`, 62,
        [r`השתמשו ב־$\sphericalangle MPQ + \sphericalangle MQP = 90^\circ$ (או בצמודה ל־$56^\circ$).`],
        [r`טענה: $\sphericalangle MPQ = 90^\circ - 28^\circ = 62^\circ$. נימוק: סכום הזוויות החדות במשולש ישר הזווית $\triangle PMQ$ הוא $90^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-72', topic: 'g9-geometry', lesson: L, unit: `${L}/03-parallel-combined`,
    title: 'קו שבור אלגברי בין ישרים מקבילים', level: 4,
    stem: r`נתון $AB \parallel CD$. הנקודה $E$ נמצאת בין המקבילים ויוצרת קו שבור $AEC$ כך ש־$\sphericalangle BAE = 3x + 10^\circ$, $\sphericalangle DCE = 2x + 20^\circ$ (שתיהן פונות לאותו צד) ו־$\sphericalangle AEC = 105^\circ$.`,
    figure: geo('ישרים מקבילים AB ו־CD עם קו שבור AEC, זוויות 3x+10° ו־2x+20°, וזווית אמצעית 105°', [-1, 9], [-0.8, 4.8], {
      segments: [
        { from: [0, 3.6], to: [8, 3.6], color: 1 }, { from: [0, 0.6], to: [8, 0.6], color: 1 },
        { from: [1.5, 3.6], to: [5.2, 2.0], color: 2 }, { from: [5.2, 2.0], to: [2.0, 0.6], color: 2 },
        { from: [0.8, 2.0], to: [7.2, 2.0], color: 5, dash: true },
      ],
      points: [{ at: [1.5, 3.6], label: 'A', pos: 'nw', color: 1 }, { at: [2.0, 0.6], label: 'C', pos: 'sw', color: 1 }, { at: [5.2, 2.0], label: 'E', pos: 'ne', color: 2 }],
      curves: [lbl([7.5, 4.0], 'B', 10, 1), lbl([7.5, 1.0], 'D', 10, 1), lbl([3.2, 3.25], '3x+10°', 10, 2), lbl([3.6, 0.95], '2x+20°', 10, 3), lbl([6.2, 2.35], '105°', 10, 5)],
    }),
    parts: [
      prove(r`הוכיחו באמצעות קו עזר מקביל דרך $E$ כי $\sphericalangle AEC = \sphericalangle BAE + \sphericalangle DCE$.`,
        r`\sphericalangle AEC = \sphericalangle AEF + \sphericalangle CEF = \sphericalangle BAE + \sphericalangle DCE`,
        [r`העבירו דרך $E$ ישר $EF \parallel AB$ (ולכן גם $EF \parallel CD$ לפי חוק המעבר).`],
        [r`בניית עזר: מעבירים דרך $E$ ישר $EF \parallel AB$ (לצד של $A$ ו־$C$).`,
         r`טענה: $EF \parallel CD$. נימוק: שני ישרים המקבילים לישר שלישי ($AB$) מקבילים זה לזה.`,
         r`טענה: $\sphericalangle AEF = \sphericalangle BAE$ ו־$\sphericalangle CEF = \sphericalangle DCE$. נימוק: זוויות מתחלפות בין ישרים מקבילים.`,
         r`טענה: $\sphericalangle AEC = \sphericalangle AEF + \sphericalangle CEF = \sphericalangle BAE + \sphericalangle DCE$. נימוק: חיבור זוויות סמוכות.`]),
      num(r`מצאו את ערכו של $x$.`, 15,
        [r`הציבו $(3x + 10) + (2x + 20) = 105$.`],
        [r`טענה: $(3x + 10) + (2x + 20) = 105$. נימוק: מהמשפט שהוכחנו בסעיף הקודם ומהנתון.`,
         r`פתרון: $5x + 30 = 105 \Rightarrow 5x = 75 \Rightarrow x = 15$.`]),
      deg(r`חשבו את גודלה של $\sphericalangle BAE$.`, 55,
        [r`הציבו $x = 15$ בביטוי $3x + 10^\circ$.`],
        [r`$\sphericalangle BAE = 3 \cdot 15^\circ + 10^\circ = 55^\circ$ (בדיקה: $\sphericalangle DCE = 2\cdot 15^\circ + 20^\circ = 50^\circ$, ו־$55^\circ + 50^\circ = 105^\circ$).`]),
    ],
  },
];

export default exercises;
