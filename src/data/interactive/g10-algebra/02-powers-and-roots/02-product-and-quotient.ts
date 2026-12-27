import { guided, type Mark } from '../../types';
const r = String.raw;
export default guided({
  goal: 'לדעת מתי מותר לאחד או לפצל שורשים, ואיך לבדוק',
  minutes: 6,
  steps: [
    {
      kind: 'predict', title: 'שני ריבועים לאחד', text: r`שטח של ריבוע אחד $25$ ושל שני $144$. בונים ריבוע חדש ששטחו שווה לשניהם יחד. מה הצלע שלו?`,
      options: [
        { text: r`$5+12=17$`, say: r`נבדוק: $17^2=289$, אבל השטח הוא $25+144=169$.` },
        { text: r`$13$`, say: r`נבדוק: $13^2=169=25+144$. מתאים.` },
        { text: r`$169$`, say: r`$169$ הוא השטח. הצלע היא השורש שלו.` },
      ],
      reveal: r`$\sqrt{25+144}=\sqrt{169}=13$, וזה קטן מ־$5+12$. שורש לא מתפזר על חיבור.`,
    },
    {
      kind: 'manipulate', title: 'כשהצלעות מתחברות', text: r`ריבוע אחד ששטחו $36$, וצלעו $6$. הריבוע השני משתנה. מצאו מתי ריבוע שצלעו היא **סכום הצלעות** שווה בשטחו לסכום השטחים.`,
      widget: {
        label: 'ריבוע שצלעו 6 וריבוע שצלעו b בפינה הנגדית. בין השניים שני מלבנים', x: [-0.8, 10.8], y: [-0.6, 10.6], aspect: 0.86, axes: false, grid: false,
        params: [{ id: 'b', label: '$b$', min: 0, max: 4, step: 1, init: 3 }],
        draw: ({ b }) => { const q = (x: number, y: number, w: number, h: number, color: 'a' | 'b' | 'c', text: string): Mark[] => (w && h ? [{ m: 'poly', pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], close: true, fill: true, color }, { m: 'text', at: [x + w / 2, y + h / 2], text, anchor: 'middle', dy: 5 }] : []); return [...q(0, 0, 6, 6, 'a', '36'), ...q(6, 6, b, b, 'b', String(b * b)), ...q(6, 0, b, 6, 'c', String(6 * b)), ...q(0, 6, 6, b, 'c', String(6 * b))]; },
        read: ({ b }) => [r`סכום השטחים: $36+${b * b}=${36 + b * b}$`, r`הריבוע הגדול: $(6+${b})^2=${(6 + b) ** 2}$`],
      },
      goal: ({ b }) => b === 0, solution: { b: 0 },
      near: [{ when: ({ b }) => b === 1, say: r`כמעט: $37$ מול $49$. המלבנים עוד שם.` }, { when: ({ b }) => b > 1, say: r`המלבנים שבצדדים הם ההפרש. מתי הם נעלמים?` }],
      help: { nudge: r`ההפרש בין שני המספרים הוא שטח שני המלבנים.`, sub: { ask: r`מתי השטח $6\cdot b$ שווה לאפס?`, options: [{ text: r`כש־$b=0$`, ok: true, say: 'ואז אין בכלל ריבוע שני.' }, { text: r`כש־$b=6$`, say: r`אז כל מלבן הוא $36$.` }] }, explain: r`רק כש־$b=0$ אין מלבנים. לכל $b\gt0$ הריבוע הגדול גדול מהסכום.` },
      done: r`לכן $\sqrt a+\sqrt b$ גדול מ־$\sqrt{a+b}$ בכל פעם ששניהם חיוביים. אין מקרה מזל.`,
    },
    {
      kind: 'blanks', title: 'למה בכפל זה כן עובד', text: r`בודקים אם $\sqrt3\cdot\sqrt7$ הוא באמת $\sqrt{21}$, ומעלים אותו בריבוע.`,
      lines: [r`$(\sqrt3\cdot\sqrt7)^2=\sqrt3\cdot\sqrt3\cdot\sqrt7\cdot\sqrt7$`, r`$=[[1]]\cdot[[2]]=21$`, r`$\sqrt3\cdot\sqrt7=[[3]]$`],
      blanks: [
        { answer: '3', others: [{ tex: '9', say: r`$\sqrt3\cdot\sqrt3$ הוא $3$, זו ההגדרה של שורש.` }, { tex: r`\sqrt6`, say: r`$\sqrt3\cdot\sqrt3=\sqrt{3\cdot3}=\sqrt9$.` }] },
        { answer: '7', others: [{ tex: '49', say: r`$\sqrt7$ בריבוע הוא $7$.` }, { tex: '14', say: r`זה $7+7$. כאן כופלים שורש בעצמו.` }] },
        { answer: r`\sqrt{21}`, others: [{ tex: '21', say: r`$21$ הוא הריבוע שלו.` }, { tex: r`\sqrt{10}`, say: r`$10$ הוא הסכום. הריבוע יצא מכפלה.` }] },
      ],
      help: { nudge: r`שורש בריבוע מחזיר את המספר.`, explain: r`$3\cdot7=21$, ולכן $\sqrt3\cdot\sqrt7=\sqrt{21}$.` },
      done: r`בכפל אין מלבנים באמצע. לכן $\sqrt a\cdot\sqrt b=\sqrt{ab}$.`,
    },
    {
      kind: 'input', title: 'מאחדים', text: r`חשבו בלי מחשבון: $\sqrt{6}\cdot\sqrt{24}$`, answer: { kind: 'number', value: 12, display: '12' },
      wrong: [{ value: 144, say: r`$144$ הוא מה שבתוך השורש. נשאר להוציא שורש.` }, { value: 72, say: r`חילקתם ב־$2$. שורש של $144$ הוא המספר שבריבוע נותן $144$.` }],
      help: { nudge: r`כפלו בתוך שורש אחד.`, sub: { ask: r`$6\cdot24$ הוא`, options: [{ text: '$144$', ok: true, say: r`ועכשיו השורש שלו.` }, { text: '$30$', say: r`זה הסכום.` }] }, explain: r`$\sqrt{144}=12$.` },
      done: r`שני שורשים שאינם שלמים, והמכפלה שלמה.`,
    },
    {
      kind: 'choice', title: 'מותר או אסור?', text: r`איזה מעבר נכון?`,
      options: [
        { text: r`$\sqrt{\dfrac{100}{49}}=\dfrac{10}7$`, ok: true, say: r`חילוק מתפצל, כמו כפל.` },
        { text: r`$\sqrt{100-64}=10-8$`, say: r`$\sqrt{36}=6$, ואילו $10-8=2$. חיסור לא מתפצל.` },
        { text: r`$\sqrt{x^2+4}=x+2$`, say: r`יש פלוס בתוך השורש. נסו $x=1$: $\sqrt5$ מול $3$.` },
      ],
      help: { nudge: r`הסתכלו על הפעולה שבתוך השורש.`, explain: r`רק בכפל ובחילוק מותר לפצל. לכן $\sqrt{\frac{100}{49}}=\frac{10}7$.` },
      done: r`לפני כל פיצול שואלים: מה הפעולה בפנים?`,
    },
    {
      kind: 'find', title: 'מאיפה הגיע מספר שלילי', text: r`נתון $a=-3$. תלמידה חישבה את $\sqrt{a^2}$:`,
      lines: [
        { text: r`$a^2=(-3)^2=9$`, say: r`תקין. מינוס כפול מינוס.` },
        { text: r`$\sqrt9=3$`, say: r`תקין. שורש אינו שלילי.` },
        { text: r`לכן $\sqrt{a^2}=a$ לכל $a$`, wrong: true, say: r`כאן $a=-3$ והתוצאה $3$. השוויון נכון רק כש־$a\ge0$.` },
      ],
      help: { nudge: r`האם התוצאה $3$ שווה ל־$a$?`, explain: r`$\sqrt{a^2}$ מחזיר את המספר בלי הסימן. לכן הוא שווה ל־$a$ רק כש־$a$ אינו שלילי.` },
      done: r`כש־$a$ הוא אורך, מותר לכתוב $\sqrt{a^2}=a$ בלי לחשוש.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`למה מותר לכתוב $\sqrt{4\cdot9}=2\cdot3$ ואסור לכתוב $\sqrt{4+9}=2+3$?`,
      points: ['בודקים שורש בהעלאה בריבוע', 'ריבוע של סכום כולל שני מלבנים נוספים'],
      model: r`אם מעלים את $2\cdot3$ בריבוע מקבלים $4\cdot9$, אז הוא השורש. אם מעלים את $2+3$ בריבוע מקבלים $25$ ולא $13$, כי בריבוע של סכום יש עוד שני מלבנים.`,
    },
  ],
  takeaways: [r`$\sqrt a\cdot\sqrt b=\sqrt{ab}$ וגם $\frac{\sqrt a}{\sqrt b}=\sqrt{\frac ab}$.`, r`לחיבור ולחיסור אין כלל כזה: $\sqrt{9+16}=5$, לא $7$.`],
});
