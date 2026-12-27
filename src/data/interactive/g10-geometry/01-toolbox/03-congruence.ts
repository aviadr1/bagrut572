import { apex, byAngles, guided, help, hint, live, n1, no, number, pic, polarAt, slider, yes, type XY } from '../kit.ts';
const r = String.raw, A: XY = [0, 0], C: XY = [4, 3], R = 3 * Math.SQRT2;
const swing = (t: number): XY => polarAt(C, R, 180 + t);
const pair = (a: [XY, XY, XY], dx: number) => { const m = (q: XY): XY => [q[0] + dx, q[1]]; return { A: a[0], B: a[1], C: a[2], K: m(a[0]), L: m(a[1]), M: m(a[2]) }; };
const t1: [XY, XY, XY] = [[0, 0], [4, 0], apex(4, 3.2, 3.9)], two = { poly: ['ABC', 'KLM3'] };
const fan = (() => { const [x, y, z] = byAngles(62, 40, 6); return { P: x, Q: y, S: z, T: [z[0], -z[1]] as XY }; })();

export default guided({
  goal: 'לבחור משפט חפיפה ולהסיק ממנו מסקנה', minutes: 7,
  steps: [
    { kind: 'manipulate', title: 'אותם נתונים, משולש אחר?', text: r`$\sphericalangle A$, $AC$ ו־$CB$ קבועים. המוט $CB$ מסתובב סביב $C$, ועכשיו $B$ מונחת על הקרן. מצאו **מקום שני** שבו $B$ על הקרן.`,
      widget: live('קרן מ־A, נקודה C מעליה ומוט CB באורך קבוע שמסתובב סביב C', [-1, 8.5], [-1.9, 4.2], [{ ...slider('t', r`סיבוב`, 30, 150, 5, 135, (v) => `${v}^\\circ`) }],
        ({ t }) => ({ A, C, B: swing(t!), k: [8.3, 0] }), ({ t }) => ({ seg: ['Ak1', 'AC1', 'CB2'], ang: Math.abs(swing(t!)[1]) < 0.01 ? ['CAB3'] : ['CAk3'], poly: Math.abs(swing(t!)[1]) < 0.01 ? ['ABC'] : [] }),
        { read: ({ t }) => [r`הגובה של $B$ מעל הקרן: $${n1(swing(t!)[1], 2)}$`] }),
      goal: ({ t }) => t === 45, solution: { t: 45 },
      near: [{ when: ({ t }) => t === 135, say: r`זה המקום הראשון. סובבו את המוט עד שהוא פוגש שוב את הקרן.` }, { when: ({ t }) => t! > 45 && t! < 135, say: r`$B$ מתחת לקרן. המשיכו לסובב.` }, { when: () => true, say: r`$B$ מעל הקרן. רדו בחזרה עד שהיא נוגעת בה.` }],
      help: help(r`סובבו לאט, ועקבו אחרי הגובה של $B$ עד שהוא $0$.`, r`בסיבוב של $45^\circ$ הנקודה $B$ שוב על הקרן, קרוב יותר ל־$A$.`, r`מה הגובה של $B$ כשהיא על הקרן?`, yes(r`$0$`, 'כן. חפשו סיבוב נוסף שנותן אפס.'), no(r`אורך המוט`, 'אורך המוט קבוע. הגובה נמדד מהקרן.')),
      done: r`קיבלנו שני משולשים שונים עם אותן שתי צלעות ואותה זווית. הסיבה: $\sphericalangle A$ **אינה בין** $AC$ ל־$CB$.` },
    { kind: 'choice', title: 'איזה נתון חסר?', text: r`נתון $AB=KL$ ו־$BC=LM$. איזה נתון שלישי יבטיח חפיפה לפי צ.ז.צ?`, figure: pic('שני משולשים ABC ו־KLM', pair(t1, 6), { ...two, tick: ['AB KL', 'BC LM'] }),
      options: [yes(r`$\sphericalangle B=\sphericalangle L$`, r`$B$ היא האות המשותפת ל־$AB$ ול־$BC$: הזווית ביניהן.`), no(r`$\sphericalangle A=\sphericalangle K$`, r`$\sphericalangle A$ לא בין $AB$ ל־$BC$. זה בדיוק המצב של המוט המסתובב.`), no(r`$\sphericalangle A=\sphericalangle L$`, 'הזוויות האלה אפילו לא במקומות מתאימים.')],
      help: hint(r`באיזה קודקוד נפגשות $AB$ ו־$BC$?`, r`הצלעות נפגשות ב־$B$, ובמשולש השני ב־$L$. לכן צריך $\sphericalangle B=\sphericalangle L$.`), done: r`גם $AC=KM$ היה מספיק, אבל אז המשפט הוא צ.צ.צ.` },
    { kind: 'match', title: 'סימונים ומשפטים', text: 'התאימו לכל ציור את המשפט שמוכיח חפיפה.',
      pairs: [
        { left: pic('סומנו שלושה זוגות של צלעות שוות', pair(t1, 6), { ...two, tick: ['AB KL', 'BC LM', 'AC KM'], mute: 'ABCKLM' }), right: 'צ.צ.צ', hint: 'ספרו כמה זוגות של צלעות מסומנים.' },
        { left: pic('סומנו שני זוגות צלעות והזווית שביניהן', pair(t1, 6), { ...two, tick: ['AB KL', 'AC KM'], eq: ['BAC LKM'], mute: 'ABCKLM' }), right: 'צ.ז.צ', hint: 'יש שתי צלעות וזווית אחת. איפה הזווית?' },
        { left: pic('סומנו זוג צלעות ושתי הזוויות שלידן', pair(t1, 6), { ...two, tick: ['AB KL'], eq: ['BAC LKM', 'ABC KLM'], mute: 'ABCKLM' }), right: 'ז.צ.ז', hint: 'יש צלע אחת ושתי זוויות בקצותיה.' },
      ],
      help: hint('סדר האותיות בשם המשפט הוא סדר הסימונים כשעוברים על היקף המשולש.', 'צ.צ.צ: שלוש צלעות. צ.ז.צ: צלע, הזווית ביניהן, צלע. ז.צ.ז: זווית, הצלע ביניהן, זווית.'), done: 'האות האמצעית היא תמיד מה שנמצא **בין** שני האחרים.' },
    { kind: 'blanks', title: 'מה מותר להסיק?', text: r`הוכחנו: $\triangle PQS\cong\triangle PQT$. קראו את המסקנות לפי סדר האותיות.`, figure: pic('שני משולשים PQS ו־PQT עם צלע משותפת PQ, אחד מעל השני', fan, { poly: ['PQS', 'PQT3'] }),
      lines: [r`$QS=[[1]]$`, r`$\sphericalangle SPQ=[[2]]$`],
      blanks: [{ answer: 'QT', others: [{ tex: 'PT', say: r`$PT$ מתאימה ל־$PS$. חפשו את האותיות השנייה והשלישית.` }, { tex: 'PS', say: r`זו צלע של **אותו** משולש. חפיפה משווה בין שני המשולשים.` }] }, { answer: r`\sphericalangle TPQ`, others: [{ tex: r`\sphericalangle TQP`, say: r`כאן הקודקוד הוא $Q$. ב־$\sphericalangle SPQ$ הקודקוד הוא $P$.` }, { tex: r`\sphericalangle PTQ`, say: r`$\sphericalangle PTQ$ מתאימה ל־$\sphericalangle PSQ$.` }] }],
      help: hint(r`$P$ מתאימה ל־$P$, $Q$ ל־$Q$, ו־$S$ ל־$T$.`, r`מחליפים כל $S$ ב־$T$: $QS=QT$ ו־$\sphericalangle SPQ=\sphericalangle TPQ$.`), done: 'כשהשם כתוב בסדר הנכון, אפשר לקרוא ממנו את כל שש המסקנות בלי להביט בציור.' },
    { kind: 'input', title: 'חפיפה ואז אורך', text: r`הזוויות ב־$A$ וב־$K$ שוות, $AB=KL$ ו־$AC=KM$. נתון $BC=3x-2$ ו־$LM=x+8$. חשבו את $x$.`, before: 'x=', answer: number(5),
      wrong: [{ value: 13, say: r`$13$ הוא אורך הצלע $BC$. שאלו על $x$.` }, { value: 2.5, say: r`חלוקה ב־$4$ נובעת מחיבור של $3x$ ו־$x$. כשמעבירים אגף, הסימן משתנה.` }, { value: 3, say: r`$3x-x=2x$, ומימין $8+2$. בדקו את הסימן של $2$.` }],
      help: help(r`מה החפיפה אומרת על $BC$ ועל $LM$?`, r`לפי צ.ז.צ המשולשים חופפים, ולכן $3x-2=x+8$. מכאן $2x=10$ ו־$x=5$.`, r`איזו משוואה נובעת מהחפיפה?`, yes(r`$3x-2=x+8$`, 'כן, צלעות מתאימות שוות.'), no(r`$3x-2+x+8=180$`, r`אלה אורכים, לא זוויות.`)), done: r`בדיקה: $3\cdot5-2=13$ וגם $5+8=13$.` },
    { kind: 'order', title: 'הוכחה מלאה', text: r`$O$ אמצע של $AB$ וגם אמצע של $CD$. סדרו את ההוכחה ש־$AC=BD$.`, figure: pic('קטעים AB ו־CD שחוצים זה את זה ב־O. מחוברים גם AC ו־BD', { A: [-3.4, -1.3], B: [3.4, 1.3], C: [-1.8, 1.7], D: [1.8, -1.7], O: [0, 0] }, { seg: ['AB1', 'CD1', 'AC2', 'BD2'], tick: ['AO OB', 'CO OD'], name: { O: 80 } }),
      lines: [{ text: r`$AO=OB$, $CO=OD$, נתון ש־$O$ אמצע`, why: 'פותחים בנתונים.' }, { text: r`$\sphericalangle AOC=\sphericalangle BOD$, זוויות קודקודיות`, why: 'לפני שכותבים צ.ז.צ צריך את הזווית שבין הצלעות.' }, { text: r`$\triangle AOC\cong\triangle BOD$, צ.ז.צ`, why: 'החפיפה מגיעה אחרי שלושת השוויונות.' }, { text: r`$AC=BD$, צלעות מתאימות`, why: 'המסקנה נובעת מהחפיפה.' }],
      help: hint('כמה שוויונות צריך לפני שמותר לכתוב חפיפה?', 'שתי צלעות מהנתון, זווית קודקודית, חפיפה, ורק אז המסקנה.'), done: 'זה המבנה של כמעט כל הוכחה בחפיפה: שלושה שוויונות, משפט, מסקנה.' },
    { kind: 'recap', title: 'במילים שלכם', text: 'מתי שתי צלעות וזווית מספיקות, ומתי לא?', points: ['הזווית צריכה להיות בין שתי הצלעות', 'אחרת ייתכנו שני משולשים שונים', 'אחרי חפיפה, החלקים המתאימים שווים'],
      model: 'שתי צלעות והזווית שביניהן קובעות משולש אחד. אם הזווית לא ביניהן, אחת הצלעות יכולה להסתובב ולפגוש את הקרן בשני מקומות. אחרי שמוכיחים חפיפה, קוראים את השוויונות לפי סדר האותיות.' },
  ],
  takeaways: ['צ.ז.צ: הזווית **בין** הצלעות. ז.צ.ז: הצלע **בין** הזוויות.', r`סדר האותיות ב־$\triangle ABC\cong\triangle KLM$ אומר מי מתאים למי.`],
});
