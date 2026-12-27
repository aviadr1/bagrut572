import { guided, type Mark } from '../../types';
const r = String.raw;
const grid = (n: number): Mark[] => Array.from({ length: n * n }, (_, i): Mark => { const x = i % n, y = Math.floor(i / n); return { m: 'poly', pts: [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], close: true, fill: true, color: 'a' }; });
export default guided({
  goal: 'להחליף צורה של שורש בלי לשנות את ערכו',
  minutes: 6,
  steps: [
    {
      kind: 'manipulate', title: 'רצפה של אריחים', text: r`השטח של כל אריח הוא $3$, ולכן צלעו $\sqrt3$. בנו רצפה ריבועית ששטחה $27$.`,
      widget: {
        label: 'רצפה ריבועית מאריחים שווים, n אריחים בכל שורה', x: [-0.4, 5.4], y: [-0.3, 5.2], aspect: 0.8, axes: false, grid: false,
        params: [{ id: 'n', label: 'אריחים בשורה', min: 1, max: 5, step: 1, init: 1 }],
        draw: ({ n }) => grid(n), read: ({ n }) => [r`$${n * n}$ אריחים, השטח $${n * n}\cdot3=${3 * n * n}$`],
      },
      goal: ({ n }) => n === 3, solution: { n: 3 },
      near: [{ when: ({ n }) => n < 3, say: 'השטח עוד קטן מדי.' }, { when: ({ n }) => n > 3, say: r`עברתם את $27$.` }],
      help: { nudge: r`כמה אריחים של $3$ יש ב־$27$?`, sub: { ask: r`$27:3$ שווה ל־`, options: [{ text: '$9$', ok: true, say: r`ותשעה אריחים מסתדרים $3$ על $3$.` }, { text: '$3$', say: r`$3\cdot3=9$. חסר.` }] }, explain: r`תשעה אריחים, $3$ בכל שורה.` },
      done: r`לפי השטח, הצלע של הרצפה היא $\sqrt{27}$. לפי האריחים, היא שלוש פעמים $\sqrt3$, כלומר $3\sqrt3$. זו אותה צלע, ולכן $\sqrt{27}=3\sqrt3$.`,
    },
    {
      kind: 'blanks', title: 'בלי ציור', text: r`פשטו את $\sqrt{80}$. חפשו מספר ריבועי גדול שמחלק אותו.`,
      lines: [r`$\sqrt{80}=\sqrt{[[1]]\cdot5}$`, r`$=[[2]]\sqrt5$`],
      blanks: [
        { answer: '16', others: [{ tex: '8', say: r`$8\cdot5=40$, ובנוסף $8$ אינו ריבוע של מספר שלם.` }, { tex: '4', say: r`$4\cdot5=20$. צריך $80$.` }] },
        { answer: '4', others: [{ tex: '16', say: r`יוצא השורש של $16$, לא $16$ עצמו.` }, { tex: '8', say: r`שורש אינו חצי. איזה מספר בריבוע נותן $16$?` }] },
      ],
      help: { nudge: r`$80:5=16$.`, explain: r`$\sqrt{16\cdot5}=4\sqrt5$.` },
      done: r`בתוך השורש היה $16$. כשמוציאים אותו, כותבים בחוץ את השורש שלו, $4$.`,
    },
    {
      kind: 'match', title: 'אותו מספר בשתי צורות', text: r`התאימו ערכים שווים.`,
      pairs: [
        { left: r`$\sqrt{20}$`, right: r`$2\sqrt5$`, hint: r`$20=4\cdot5$.` },
        { left: r`$\sqrt{50}$`, right: r`$5\sqrt2$`, hint: r`$50=25\cdot2$.` },
        { left: r`$\sqrt{10}$`, right: 'אי אפשר לפשט', hint: r`האם $4$ או $9$ מחלקים את $10$?` },
        { left: r`$\sqrt{100}$`, right: r`$10$`, hint: r`כולו ריבוע.` },
      ],
      help: { nudge: r`חפשו בכל מספר גורם מהרשימה $4,9,16,25$.`, explain: r`$4\cdot5$, $25\cdot2$, ב־$10=2\cdot5$ אין גורם ריבועי, ו־$100=10^2$.` },
      done: r`לא כל שורש מתפשט, וגם $\sqrt{10}$ היא תשובה גמורה.`,
    },
    {
      kind: 'input', title: 'מכניסים גורם לשורש', text: r`$4\sqrt7=\sqrt k$. מהו $k$?`, before: 'k=', answer: { kind: 'number', value: 112, display: '112' },
      wrong: [{ value: 28, say: r`$4$ נכנס כמו שהוא. אבל $4=\sqrt{16}$, ולכן בתוך השורש כותבים $16$.` }, { value: 11, say: r`חיברתם. $4\sqrt7$ הוא כפל.` }, { value: 56, say: r`$4^2$ הוא $16$, לא $8$.` }],
      help: { nudge: r`כתבו את $4$ כשורש של משהו.`, sub: { ask: r`$4=\sqrt{\ ?\ }$`, options: [{ text: '$16$', ok: true, say: r`לכן $4\sqrt7=\sqrt{16}\cdot\sqrt7$.` }, { text: '$2$', say: r`$\sqrt2$ קטן מ־$2$.` }] }, explain: r`$\sqrt{16\cdot7}=\sqrt{112}$.` },
      done: r`בדיקת גודל: $\sqrt7\approx2.6$, אז $4\sqrt7\approx10.6$, ו־$\sqrt{112}$ קצת יותר מ־$10$.`,
    },
    {
      kind: 'choice', title: 'מחברים', text: r`$\sqrt{28}+\sqrt{63}$ שווה ל־`,
      options: [
        { text: r`$5\sqrt7$`, ok: true, say: r`$2\sqrt7+3\sqrt7$.` },
        { text: r`$\sqrt{91}$`, say: r`חיברתם בתוך השורש. $\sqrt{28}+\sqrt{63}$ הוא יותר מ־$13$, ו־$\sqrt{91}$ פחות מ־$10$.` },
        { text: r`$5\sqrt{14}$`, say: r`את המספרים בחוץ חיברתם נכון. אבל את מה שבתוך השורש לא מחברים: פעמיים $\sqrt7$ ועוד שלוש פעמים $\sqrt7$ הן חמש פעמים $\sqrt7$.` },
        { text: r`$6\sqrt7$`, say: r`$2\cdot3=6$, אבל כאן מחברים.` },
      ],
      help: { nudge: r`פשטו כל אחד לחוד.`, explain: r`$\sqrt{28}=2\sqrt7$ ו־$\sqrt{63}=3\sqrt7$. ביחד $5\sqrt7$.` },
      done: r`כמו $2x+3x=5x$, כש־$x$ הוא $\sqrt7$.`,
    },
    {
      kind: 'order', title: 'מהקטן לגדול', text: r`סדרו מהקטן לגדול, בלי מחשבון. הכניסו הכול לתוך השורש.`,
      lines: [
        { text: r`$2\sqrt{10}$`, why: r`$\sqrt{4\cdot10}=\sqrt{40}$, הקטן מכולם.` },
        { text: r`$\sqrt{41}$`, why: r`$41$ בא אחרי $40$.` },
        { text: r`$3\sqrt5$`, why: r`$\sqrt{9\cdot5}=\sqrt{45}$.` },
        { text: r`$4\sqrt3$`, why: r`$\sqrt{16\cdot3}=\sqrt{48}$.` },
      ],
      help: { nudge: r`מעלים בריבוע את המספר שבחוץ וכופלים.`, explain: r`$40\lt41\lt45\lt48$.` },
      done: r`כשמשווים שורשים כדאי להכניס את הגורם לשורש, וכשמחברים שורשים כדאי להוציא.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`הסבירו למה $3\sqrt2$ אינו $\sqrt6$, ומה הוא כן.`,
      points: [r`$3$ הוא $\sqrt9$, ולכן הוא נכנס כ־$9$`, r`$3\sqrt2=\sqrt{18}$`],
      model: r`כדי להכניס את $3$ לשורש צריך קודם לכתוב אותו כשורש: $3=\sqrt9$. אז $3\sqrt2=\sqrt{9\cdot2}=\sqrt{18}$. גם לפי הגודל: $3\sqrt2$ בערך $4.2$ ו־$\sqrt6$ בערך $2.4$.`,
    },
  ],
  takeaways: [r`$\sqrt{a^2b}=a\sqrt b$ כש־$a\ge0$.`, r`מחברים רק שורשים עם אותו מספר בפנים.`],
});
