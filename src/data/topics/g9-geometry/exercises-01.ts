import type { Exercise, Part } from '../../types';

const r = String.raw;
const L = 'g9-geometry/01-parallel-lines';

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
];

export default exercises;
