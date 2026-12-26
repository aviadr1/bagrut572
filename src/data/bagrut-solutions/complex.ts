import type { BagrutFullSolution } from './types.ts';

const r = String.raw;

const pt = (rad: number, deg: number): [number, number] => [
  +(rad * Math.cos((deg * Math.PI) / 180)).toFixed(3),
  +(rad * Math.sin((deg * Math.PI) / 180)).toFixed(3),
];

const parabolaPts = (minX: number, maxX: number, denom: number, n = 40): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = minX + ((maxX - minX) * i) / n;
    return [+x.toFixed(2), +((x * x) / denom).toFixed(2)];
  });

/** Full solutions with drawings for the complex number questions of paper 572. Givens and solutions are in our own words; the paper itself is only linked. */
export const COMPLEX_SOLUTIONS: BagrutFullSolution[] = [
  /* =========================================================================
   * 572 חורף 2026 · שאלה 3
   * ========================================================================= */
  {
    id: '572-2026-1-q3',
    setup: r`התנאי $|z-2i|=\dfrac{z-\overline z}{2i}+2$ מגדיר עקומה במישור גאוס. בנוסף יש מספר $w=r\,\text{cis}\,\theta$ ברביע הראשון, ובעזרתו בונים שני מצולעים. הקודקודים של $\text{I}$ הם השורשים של $z^4=\dfrac{1}{r^4}\,\text{cis}(4\theta)$. הקודקודים של $\text{II}$ הם $w$, ההופכי שלו $\dfrac1w$, והנגדיים של שניהם.`,
    diagram: {
      alt: 'פרבולה y=x²/8 במישור גאוס עם הנקודה w=(8,8) על הזווית 45 מעלות, מעוין II והריבוע I סביב הראשית',
      caption: 'הפרבולה $y=\\frac{x^2}{8}$ ומיקום $w=(8,8)$ בזווית $45^\\circ$. הנקודות $\\frac1w$ ו־$-\\frac1w$ מסורטטות רחוק מהראשית יותר מהאמיתי, כדי שיהיה אפשר לראות אותן.',
      x: [-10, 10],
      y: [-9, 10],
      xName: 'Re',
      yName: 'Im',
      polys: [
        { pts: parabolaPts(-9, 9, 8), color: 3 },
        { pts: [[8, 8], [1.4, -1.4], [-8, -8], [-1.4, 1.4]], close: true, color: 1, fill: true },
        { pts: [[1.4, 1.4], [-1.4, 1.4], [-1.4, -1.4], [1.4, -1.4]], close: true, color: 2, dash: true },
      ],
      segments: [
        { from: [-8, -8], to: [8, 8], color: 1, dash: true },
        { from: [-1.4, 1.4], to: [1.4, -1.4], color: 1, dash: true },
      ],
      arcs: [{ cx: 0, cy: 0, r: 2.8, startDeg: 0, endDeg: 45, color: 5, label: '45°' }],
      dots: [
        { at: [8, 8], label: 'w (8,8)', dx: -4, dy: -12, color: 1 },
        { at: [-8, -8], label: '−w', dx: 6, dy: 16, color: 1 },
        { at: [1.4, -1.4], label: '1/w', dx: 18, dy: 8, color: 2 },
        { at: [-1.4, 1.4], label: '−1/w', dx: -24, dy: -6, color: 2 },
        { at: [0, 2], label: 'F(0,2)', dx: 26, dy: 4, color: 3 },
      ],
    },
    parts: [
      {
        label: 'סעיף א',
        ask: r`להוכיח שהעקומה היא פרבולה, ולכתוב את המשוואה שלה.`,
        steps: [
          {
            title: 'הצבת $z=x+yi$ בכל אחד משני האגפים',
            explain: r`נציב $z=x+yi$ ו־$\overline z=x-yi$. באגף שמאל נקבל מרחק מהנקודה $(0,2)$, ובאגף ימין נזהה את החלק המדומה $y$:`,
            math: [
              r`\begin{aligned} |z-2i| &= |x + (y-2)i| \\[6pt] &= \sqrt{x^2+(y-2)^2} \end{aligned}`,
              r`\frac{z-\overline z}{2i} + 2 = \frac{2yi}{2i} + 2 = y + 2`,
            ],
            reason: r`באגף שמאל מופיע מודול (אי־שלילי), ולכן נדרש גם $y+2\ge 0$, כלומר $y\ge -2$.`,
          },
          {
            title: 'העלאה בריבוע וכינוס איברים',
            explain: r`נשווה בין שני האגפים, נעלה בריבוע ונפתח סוגריים:`,
            math: [
              r`\sqrt{x^2+(y-2)^2} = y + 2`,
              r`x^2 + y^2 - 4y + 4 = y^2 + 4y + 4`,
              r`x^2 = 8y \;\Longrightarrow\; y = \frac{x^2}{8}`,
            ],
            reason: r`לכל $x$ ממשי מתקיים $y=\frac{x^2}{8}\ge 0 > -2$, ולכן התנאי $y\ge -2$ מתקיים אוטומטית ואין פתרונות זרים.`,
          },
        ],
        answer: r`פרבולה שמשוואתה $y=\dfrac{x^2}{8}$`,
      },
      {
        label: 'סעיף ב',
        ask: r`קודקודי מצולע $\text{I}$ בהצגה קוטבית, לפי $r$ ו־$\theta$.`,
        steps: [
          {
            title: 'הפעלת נוסחת השורשים מסדר $4$',
            explain: r`מוציאים שורש רביעי מהמודול ומחלקים את הזווית ועוד $360^\circ k$ ב־$4$:`,
            math: [
              r`\begin{aligned} z_k &= \sqrt[4]{\frac{1}{r^4}}\,\text{cis}\left(\frac{4\theta+360^\circ k}{4}\right) \\[6pt] &= \frac{1}{r}\,\text{cis}\left(\theta+90^\circ k\right) \end{aligned}`,
              r`k=0,1,2,3`,
            ],
          },
          {
            title: 'פירוט ארבעת הפתרונות',
            explain: r`מציבים $k=0,1,2,3$ ומקבלים ארבע נקודות על מעגל ברדיוס $\dfrac{1}{r}$ במרווחים של $90^\circ$ (ריבוע):`,
            math: [
              r`\begin{aligned} z_0 &= \frac{1}{r}\,\text{cis}\,\theta \\[6pt] z_1 &= \frac{1}{r}\,\text{cis}(\theta+90^\circ) \\[6pt] z_2 &= \frac{1}{r}\,\text{cis}(\theta+180^\circ) \\[6pt] z_3 &= \frac{1}{r}\,\text{cis}(\theta+270^\circ) \end{aligned}`,
            ],
          },
        ],
        answer: r`$\dfrac{1}{r}\,\text{cis}\,\theta$, $\dfrac{1}{r}\,\text{cis}(\theta+90^\circ)$, $\dfrac{1}{r}\,\text{cis}(\theta+180^\circ)$, $\dfrac{1}{r}\,\text{cis}(\theta+270^\circ)$`,
      },
      {
        label: 'סעיף ג',
        ask: r`קודקודי מצולע $\text{II}$ בהצגה קוטבית, לפי $r$ ו־$\theta$.`,
        steps: [
          {
            title: 'המרת נגדי והופכי להצגה קוטבית',
            explain: r`כפל במינוס מוסיף $180^\circ$ לארגומנט, ומעבר להופכי הופך את המודול ל־$\dfrac{1}{r}$ ואת הזווית ל־$-\theta$:`,
            math: [
              r`\begin{aligned} w &= r\,\text{cis}\,\theta \\[6pt] -w &= r\,\text{cis}(\theta+180^\circ) \end{aligned}`,
              r`\begin{aligned} \frac{1}{w} &= \frac{1}{r}\,\text{cis}(-\theta) \\[6pt] -\frac{1}{w} &= \frac{1}{r}\,\text{cis}(180^\circ-\theta) \end{aligned}`,
            ],
            reason: r`שימו לב שאלכסון אחד מחבר את $w$ עם $-w$ (עובר דרך הראשית ונחצה בה), והאלכסון השני מחבר את $\frac{1}{w}$ עם $-\frac{1}{w}$ (וגם הוא נחצה בראשית), ולכן מצולע $\text{II}$ הוא תמיד מקבילית.`,
          },
        ],
        answer: r`$r\,\text{cis}\,\theta$, $r\,\text{cis}(\theta+180^\circ)$, $\dfrac{1}{r}\,\text{cis}(-\theta)$, $\dfrac{1}{r}\,\text{cis}(180^\circ-\theta)$`,
      },
      {
        label: 'סעיף ד',
        ask: r`מוסיפים: $\text{II}$ הוא מעוין. מהי $\theta$?`,
        steps: [
          {
            title: 'אלכסוני המעוין מאונכים זה לזה',
            explain: r`האלכסון בין $w$ ל־$-w$ נמצא בזווית $\theta$, והאלכסון בין $\dfrac{1}{w}$ ל־$-\dfrac{1}{w}$ נמצא בזווית $-\theta$. במקבילית שהיא מעוין האלכסונים מאונכים:`,
            math: [
              r`\theta - (-\theta) = 90^\circ`,
              r`2\theta = 90^\circ \;\Longrightarrow\; \theta = 45^\circ`,
            ],
            reason: r`נתון $0^\circ<\theta<90^\circ$, ולכן $0^\circ<2\theta<180^\circ$ והפתרון היחיד הוא $\theta=45^\circ$.`,
          },
        ],
        answer: r`$\theta = 45^\circ$`,
      },
      {
        label: 'סעיף ה',
        ask: r`מוסיפים: $w$ על הפרבולה מסעיף א. מהו היחס $S_{\text{II}}:S_{\text{I}}$?`,
        steps: [
          {
            title: 'מציאת $r$ מהצבת $w$ במשוואת הפרבולה',
            explain: r`הזווית היא $45^\circ$, ולכן שני השיעורים של $w$ שווים: $x=y=\frac{r\sqrt2}{2}$. מציבים במשוואת הפרבולה:`,
            math: [
              r`\frac{r\sqrt2}{2} = \frac{\left(\frac{r\sqrt2}{2}\right)^2}{8} = \frac{r^2}{16}`,
              r`r > 0 \;\Longrightarrow\; r = 8\sqrt2`,
              r`r^2 = 128`,
            ],
          },
          {
            title: String.raw`חישוב שטח המעוין $\text{II}$ ושטח הריבוע $\text{I}$`,
            explain: r`בשני המצולעים האלכסונים מאונכים, ולכן השטח הוא חצי ממכפלת האלכסונים:`,
            math: [
              r`S_{\text{II}} = \frac{1}{2}\cdot(2r)\cdot\left(\frac{2}{r}\right) = 2`,
              r`\begin{aligned} S_{\text{I}} &= \frac{1}{2}\cdot\left(\frac{2}{r}\right)\cdot\left(\frac{2}{r}\right) = \frac{2}{r^2} \\[6pt] &= \frac{2}{128} = \frac{1}{64} \end{aligned}`,
            ],
          },
          {
            title: 'חישוב היחס בין השטחים',
            explain: r`מחלקים את שטח מצולע $\text{II}$ בשטח מצולע $\text{I}$:`,
            math: [
              r`\frac{S_{\text{II}}}{S_{\text{I}}} = \frac{2}{\frac{1}{64}} = 128`,
            ],
          },
        ],
        answer: r`היחס הוא $128$`,
      },
    ],
    mistakes: [
      r`לשכוח את ה־$i$ שבמכנה של $\frac{z-\overline z}{2i}=y$ (לרשום בטעות $yi$ במקום $y$).`,
      r`לחשוב ש־$S_{\text{II}}$ תלוי ב־$r$: במכפלת האלכסונים $(2r)\cdot\frac{2}{r}$ ה־$r$ מצטמצם ונשאר $S_{\text{II}}=2$.`,
      r`להתבלבל בסדר היחס: מבקשים $\frac{S_{\text{II}}}{S_{\text{I}}}=128$, ולא ההפך.`,
    ],
  },

  /* =========================================================================
   * 572 קיץ 2026, מועד א · שאלה 3
   * ========================================================================= */
  {
    id: '572-2026-6-q3',
    setup: r`השאלה מתחילה מהשורשים השלישיים של $-64$. אחר כך מופיעים $w_1=r\,\text{cis}\,\alpha$ ו־$w_2=2r\,\text{cis}(4\alpha)$, ששניהם על ישר אחד דרך הראשית $O$, כאשר $50^\circ<\alpha<130^\circ$. לקראת הסוף נוספים $w_3=4i$ ו־$w_4=\dfrac{8}{i}$. המספרים $w_1,w_3,w_2,w_4$, בסדר הזה, הם הקודקודים של מרובע קמור $ABCD$.`,
    diagram: {
      alt: 'מישור גאוס עם המרובע הקמור ABCD שקודקודיו A=4cis60, B=4i, C=8cis240, D=-8i והקרן של u בזווית 75 מעלות',
      caption: 'המרובע $ABCD$ (אלכסונים $AC=12$ ו־$BD=12$ בזווית $30^\\circ$ ביניהם) והמספר $u=5\\,\\text{cis}\\,75^\\circ$ על חוצה הזווית $\\angle BOA$.',
      x: [-9, 9],
      y: [-9.5, 6.5],
      xName: 'Re',
      yName: 'Im',
      polys: [
        { pts: [pt(4, 60), [0, 4], pt(8, 240), [0, -8]], close: true, color: 1, fill: true },
      ],
      segments: [
        { from: pt(4, 60), to: pt(8, 240), color: 2, dash: true },
        { from: [0, 4], to: [0, -8], color: 2, dash: true },
        { from: [0, 0], to: pt(5, 75), color: 3, arrow: true },
      ],
      arcs: [{ cx: 0, cy: 0, r: 2.6, startDeg: 240, endDeg: 270, color: 5, label: '30°' }],
      dots: [
        { at: pt(4, 60), label: 'A (w₁)', dx: 24, dy: -6, color: 1 },
        { at: [0, 4], label: 'B (4i)', dx: -24, dy: -4, color: 1 },
        { at: pt(8, 240), label: 'C (w₂)', dx: -28, dy: 14, color: 1 },
        { at: [0, -8], label: 'D (−8i)', dx: 28, dy: 4, color: 1 },
        { at: pt(5, 75), label: 'E (u)', dx: 18, dy: -8, color: 3 },
      ],
    },
    parts: [
      {
        label: 'סעיף א',
        ask: r`כל הפתרונות של $z^3=-64$.`,
        steps: [
          {
            title: 'המרת $-64$ להצגה קוטבית והוצאת שורש שלישי',
            explain: r`המספר $-64$ נמצא על הציר הממשי השלילי, כלומר בזווית $180^\circ$:`,
            math: [
              r`z^3 = 64\,\text{cis}\,180^\circ`,
              r`\begin{aligned} z_k &= \sqrt[3]{64}\,\text{cis}\left(\frac{180^\circ+360^\circ k}{3}\right) \\[6pt] &= 4\,\text{cis}(60^\circ+120^\circ k) \end{aligned}`,
              r`k=0,1,2`,
            ],
          },
        ],
        answer: r`$4\,\text{cis}\,60^\circ$, $4\,\text{cis}\,180^\circ$, $4\,\text{cis}\,300^\circ$`,
      },
      {
        label: 'סעיף ב',
        ask: r`שתי האפשרויות ל־$\alpha$.`,
        steps: [
          {
            title: 'תנאי לנקודות על אותו ישר דרך הראשית',
            explain: r`שתי נקודות נמצאות על ישר אחד דרך הראשית בדיוק כאשר הפרש הארגומנטים שלהן הוא כפולה של $180^\circ$:`,
            math: [
              r`4\alpha - \alpha = 180^\circ k`,
              r`3\alpha = 180^\circ k \;\Longrightarrow\; \alpha = 60^\circ k`,
            ],
            reason: r`מכיוון ש־$50^\circ<\alpha<130^\circ$, רק $k=1$ ו־$k=2$ נכנסים לתחום.`,
          },
        ],
        answer: r`$\alpha = 60^\circ$ או $\alpha = 120^\circ$`,
      },
      {
        label: 'סעיף ג',
        ask: r`מוסיפים: $w_1$ מופיע בין הפתרונות של סעיף א. מהם $\alpha$ ו־$r$?`,
        steps: [
          {
            title: 'השוואת זוויות ומודול לפתרונות סעיף א',
            explain: r`הזוויות של פתרונות סעיף א הן $60^\circ, 180^\circ, 300^\circ$, והמודול של כולם הוא $4$. מבין $\alpha\in\{60^\circ,120^\circ\}$ רק $\alpha=60^\circ$ מופיע ברשימה:`,
            math: [
              r`\alpha = 60^\circ, \qquad r = 4`,
            ],
          },
        ],
        answer: r`$\alpha = 60^\circ$, $r = 4$`,
      },
      {
        label: 'סעיף ד',
        ask: r`להוכיח: $S_{ABCD}=36$.`,
        steps: [
          {
            title: 'כתיבת ארבעת הקודקודים בהצגה קוטבית ומציאת אורכי האלכסונים',
            explain: r`נציב $r=4,\;\alpha=60^\circ$ ונפשט את $w_4=\dfrac{8}{i}=-8i$:`,
            math: [
              r`\begin{aligned} A:&\; w_1 = 4\,\text{cis}\,60^\circ \\[6pt] C:&\; w_2 = 8\,\text{cis}\,240^\circ \end{aligned}`,
              r`\begin{aligned} B:&\; w_3 = 4\,\text{cis}\,90^\circ \\[6pt] D:&\; w_4 = 8\,\text{cis}\,270^\circ \end{aligned}`,
            ],
            reason: r`$A$ ו־$C$ נמצאות על קרניים מנוגדות ($240^\circ-60^\circ=180^\circ$), ולכן האלכסון $AC$ עובר בראשית ואורכו $4+8=12$. בדומה $B$ ו־$D$ על ציר ה־$y$ בכיוונים מנוגדים, ולכן $BD=4+8=12$.`,
          },
          {
            title: 'חישוב השטח לפי אלכסונים והזווית ביניהם',
            explain: r`הזווית בין האלכסונים בראשית היא $\angle AOB = 90^\circ - 60^\circ = 30^\circ$:`,
            math: [
              r`\begin{aligned} S_{ABCD} &= \frac{1}{2}\cdot AC \cdot BD \cdot \sin 30^\circ \\[6pt] &= \frac{1}{2}\cdot 12 \cdot 12 \cdot \frac{1}{2} = 36 \end{aligned}`,
            ],
          },
        ],
        answer: r`$S_{ABCD} = 36$ (מ.ש.ל.)`,
      },
      {
        label: 'סעיף ה',
        ask: r`מספר $u$ ברביע הראשון נמצא על חוצה הזווית $BOA$, המודול שלו גדול מ־$1$, ומתקיים $\overline u+\dfrac{1}{u}=5.2\,\text{cis}\,285^\circ$. מהו $u$?`,
        steps: [
          {
            title: 'מציאת הארגומנט של $u$',
            explain: r`הקרן $OA$ בזווית $60^\circ$ והקרן $OB$ בזווית $90^\circ$, ולכן חוצה הזווית נמצא בדיוק באמצע:`,
            math: [
              r`\arg u = \frac{60^\circ+90^\circ}{2} = 75^\circ`,
              r`u = R\,\text{cis}\,75^\circ, \quad R=|u|>1`,
            ],
          },
          {
            title: String.raw`הצבת $u=R\,\text{cis}\,75^\circ$ במשוואה ופתרון עבור $R$`,
            explain: r`לצמוד $\overline u$ ולהופכי $\dfrac{1}{u}$ יש **אותו ארגומנט** $-75^\circ\equiv 285^\circ$, ולכן אפשר לחבר את המודולים:`,
            math: [
              r`\begin{aligned} \overline u + \frac{1}{u} &= R\,\text{cis}\,285^\circ + \frac{1}{R}\,\text{cis}\,285^\circ \\[6pt] &= \left(R+\frac{1}{R}\right)\text{cis}\,285^\circ \end{aligned}`,
              r`R + \frac{1}{R} = 5.2 = \frac{26}{5}`,
              r`5R^2 - 26R + 5 = 0`,
              r`(5R-1)(R-5) = 0`,
              r`R = 5 \quad\text{או}\quad R=\tfrac{1}{5}`,
            ],
            reason: r`נתון $|u|>1$, ולכן $R=\frac15$ נפסל ונשאר $R=5$.`,
          },
        ],
        answer: r`$u = 5\,\text{cis}\,75^\circ$`,
      },
    ],
    mistakes: [
      r`בסעיף ד: לשכוח שהנקודות $A$ ו־$C$ משני צדי הראשית ולחסר $8-4$ במקום לחבר $8+4=12$.`,
      r`בסעיף ה: לנסות להציב $u=a+bi$ במקום לשים לב של־$\overline u$ ול־$\frac{1}{u}$ יש בדיוק אותה זווית $285^\circ$.`,
    ],
  },

  /* =========================================================================
   * 572 קיץ 2026, מועד ב · שאלה 3
   * ========================================================================= */
  {
    id: '572-2026-8-q3',
    setup: r`שני מספרים תלויים ב־$r>0$ ובזווית חדה $\alpha$: $z_1=r\,\text{cis}\,\alpha$ ו־$z_2=\dfrac{1}{r}\,\text{cis}(\alpha+90^\circ)$. בונים מהם את $w=z_1z_2+\dfrac{z_1}{z_2}$, ומסמנים ב־$A$ את הנקודה שלו במישור גאוס. שני הסעיפים הראשונים מגלים את $\alpha$ ואת $r$ לפי המקום של $A$. שני האחרונים עוסקים במשוואה ממעלה $4$ ובמרובע שנבנה מהפתרונות שלה.`,
    diagram: {
      alt: 'ארבעת הפתרונות של סעיף ג על מעגל ברדיוס 4, הנקודות B ברביע הראשון ו-C ברביע השני, הנקודה K=(0,3.5) על ציר y והמרובע CKBO',
      caption: 'המרובע $CKBO$: $B(2\\sqrt2,2\\sqrt2)$, $C(-2\\sqrt2,2\\sqrt2)$ ו־$K(0,3.5)$. האלכסון $BC=4\\sqrt2$ מאונך לאלכסון $OK=b$. הנקודות הריקות הן שני הפתרונות האחרים.',
      x: [-5.5, 5.5],
      y: [-5, 5.5],
      xName: 'Re',
      yName: 'Im',
      circles: [
        { cx: 0, cy: 0, r: 4, color: 3, dash: true },
        { cx: 0, cy: 0, r: 3.5, color: 5, dash: true },
      ],
      polys: [
        { pts: [[-2.828, 2.828], [0, 3.5], [2.828, 2.828], [0, 0]], close: true, color: 1, fill: true },
      ],
      segments: [
        { from: [-2.828, 2.828], to: [2.828, 2.828], color: 2, dash: true },
        { from: [0, 0], to: [0, 3.5], color: 2, dash: true },
      ],
      dots: [
        { at: [2.828, 2.828], label: 'B', dx: 14, dy: -10, color: 1 },
        { at: [-2.828, 2.828], label: 'C', dx: -14, dy: -10, color: 1 },
        { at: [0, 3.5], label: 'K', dx: 14, dy: -10, color: 5 },
        { at: [0, 0], label: 'O', dx: 12, dy: 14, color: 1 },
        { at: [-2.828, -2.828], color: 3, hollow: true },
        { at: [2.828, -2.828], color: 3, hollow: true },
      ],
    },
    parts: [
      {
        label: 'סעיף א',
        ask: r`שיעור ה־$x$ של $A$ הוא $-1$. מהי $\alpha$?`,
        steps: [
          {
            title: String.raw`חישוב $z_1z_2$ ו־$\dfrac{z_1}{z_2}$ בהצגה קוטבית`,
            explain: r`מכפילים ומחלקים מודולים ומחברים/מחסרים זוויות:`,
            math: [
              r`\begin{aligned} z_1 z_2 &= \left(r\cdot\frac{1}{r}\right)\text{cis}(2\alpha+90^\circ) \\[6pt] &= \text{cis}(2\alpha+90^\circ) \\[6pt] &= -\sin 2\alpha + i\cos 2\alpha \end{aligned}`,
              r`\frac{z_1}{z_2} = r^2\,\text{cis}(-90^\circ) = -r^2 i`,
              r`w = -\sin 2\alpha + i(\cos 2\alpha - r^2)`,
            ],
          },
          {
            title: 'השוואת החלק הממשי ל־$-1$',
            explain: r`משווים את החלק הממשי של $w$ ל־$-1$ בתחום $0^\circ<\alpha<90^\circ$:`,
            math: [
              r`-\sin 2\alpha = -1 \;\Longrightarrow\; \sin 2\alpha = 1`,
              r`2\alpha = 90^\circ \;\Longrightarrow\; \alpha = 45^\circ`,
            ],
          },
        ],
        answer: r`$\alpha = 45^\circ$`,
      },
      {
        label: 'סעיף ב',
        ask: r`גם שיעור ה־$y$ של $A$ הוא $-1$. מהו $r$?`,
        steps: [
          {
            title: String.raw`הצבת $\alpha=45^\circ$ בחלק המדומה של $w$`,
            explain: r`משווים את החלק המדומה ל־$-1$:`,
            math: [
              r`\cos(2\cdot 45^\circ) - r^2 = -1`,
              r`0 - r^2 = -1 \;\Longrightarrow\; r^2 = 1`,
              r`r > 0 \;\Longrightarrow\; r = 1`,
            ],
          },
        ],
        answer: r`$r = 1$`,
      },
      {
        label: 'סעיף ג',
        ask: r`כל הפתרונות של $z^4=128(z_1w)^2$.`,
        steps: [
          {
            title: 'חישוב אגף ימין בהצגה קוטבית',
            explain: r`כאן $z_1=\text{cis}\,45^\circ$ ו־$w=-1-i=\sqrt2\,\text{cis}\,225^\circ$:`,
            math: [
              r`\begin{aligned} z_1\cdot w &= \sqrt2\,\text{cis}(45^\circ+225^\circ) \\[6pt] &= \sqrt2\,\text{cis}\,270^\circ \end{aligned}`,
              r`(z_1\cdot w)^2 = 2\,\text{cis}\,540^\circ = 2\,\text{cis}\,180^\circ`,
              r`\begin{aligned} z^4 &= 128\cdot 2\,\text{cis}\,180^\circ \\[6pt] &= 256\,\text{cis}\,180^\circ \end{aligned}`,
            ],
          },
          {
            title: 'הוצאת שורש רביעי',
            explain: r`$\sqrt[4]{256}=4$, והזווית הראשונה $\dfrac{180^\circ}{4}=45^\circ$ בקפיצות של $90^\circ$:`,
            math: [
              r`z_k = 4\,\text{cis}(45^\circ+90^\circ k)`,
              r`k=0,1,2,3`,
            ],
          },
        ],
        answer: r`$4\,\text{cis}\,45^\circ$, $4\,\text{cis}\,135^\circ$, $4\,\text{cis}\,225^\circ$, $4\,\text{cis}\,315^\circ$`,
      },
      {
        label: 'סעיף ד',
        ask: r`$B$ ו־$C$ הן הפתרונות מסעיף ג שברביע הראשון וברביע השני. $K$ היא הנקודה שבה המעגל $|z|=b$ פוגש את החלק החיובי של ציר $y$. שטח $CKBO$ הוא $7\sqrt2$. מהו $b$?`,
        steps: [
          {
            title: 'מציאת קודקודי $B,C$ ואלכסוני המרובע $CKBO$',
            explain: r`מהפתרונות של סעיף ג: $B(2\sqrt2,\;2\sqrt2)$ ו־$C(-2\sqrt2,\;2\sqrt2)$, כלומר הקטע $BC$ אופקי ואורכו $4\sqrt2$. הקטע $OK$ מונח על ציר $y$ ואורכו $b$.`,
            math: [
              r`BC = 2\sqrt2 - (-2\sqrt2) = 4\sqrt2`,
              r`OK = b, \qquad BC \perp OK`,
            ],
            reason: r`שני אלכסוני המרובע $CKBO$ מאונכים זה לזה ($BC$ אופקי, $OK$ אנכי), ולכן השטח הוא חצי ממכפלתם (תקף גם למרובע קעור וגם לקמור, כי $BC$ ו־$OK$ מאונכים).`,
          },
          {
            title: String.raw`השוואת השטח ל־$7\sqrt2$`,
            explain: r`מציבים בנוסחת השטח ופותרים עבור $b$:`,
            math: [
              r`\begin{aligned} S_{CKBO} &= \frac{1}{2}\cdot BC \cdot OK \\[6pt] &= \frac{1}{2}\cdot 4\sqrt2 \cdot b = 2\sqrt2\,b \end{aligned}`,
              r`2\sqrt2\,b = 7\sqrt2 \;\Longrightarrow\; b = 3.5`,
            ],
          },
        ],
        answer: r`$b = 3.5$`,
      },
    ],
    mistakes: [
      r`לטעות בסימן של החלק הממשי: $\cos(2\alpha+90^\circ)=-\sin 2\alpha$, עם מינוס.`,
      r`לחשוב ש־$K$ נמצאת על המעגל $|z|=4$ של הפתרונות ולרשום $b=4$. הנקודה $K$ נמצאת על מעגל אחר, $|z|=b$, ואת $b$ מוצאים מהשטח.`,
    ],
  },

  /* =========================================================================
   * 572 קיץ 2025, מועד ב · שאלה 3
   * ========================================================================= */
  {
    id: '572-2025-8-q3',
    setup: r`ידועים $z_1=2+3i$ והמכפלה $z_1z_2=-19+4i$. מהסכום $z_1+z_2$ בונים משוואה ממעלה שלישית. לצידה מחפשים מספרים שהמודול שלהם $2$ ושנמצאים על ישר אחד עם החזקה השלישית שלהם. כל הנקודות שמתקבלות הן קודקודים של מצולע קמור אחד.`,
    diagram: {
      alt: 'המשושה הקמור על מעגל ברדיוס 2 שזוויות קודקודיו 0, 30, 90, 150, 180, 270 מעלות',
      caption: 'ששת הקודקודים השונים על המעגל $|z|=2$ (שימו לב: $2\\,\\text{cis}\\,270^\\circ$ משותף לשני הסעיפים!).',
      x: [-3, 3],
      y: [-3, 3],
      xName: 'Re',
      yName: 'Im',
      circles: [{ cx: 0, cy: 0, r: 2, color: 3, dash: true }],
      polys: [
        { pts: [pt(2, 0), pt(2, 30), pt(2, 90), pt(2, 150), pt(2, 180), pt(2, 270)], close: true, color: 1, fill: true },
      ],
      segments: [
        { from: [0, 0], to: pt(2, 0), color: 2, dash: true },
        { from: [0, 0], to: pt(2, 30), color: 2, dash: true },
        { from: [0, 0], to: pt(2, 90), color: 2, dash: true },
        { from: [0, 0], to: pt(2, 150), color: 2, dash: true },
        { from: [0, 0], to: pt(2, 180), color: 2, dash: true },
        { from: [0, 0], to: pt(2, 270), color: 2, dash: true },
      ],
      dots: [
        { at: pt(2, 0), label: '0°', dx: 14, dy: 4, color: 2 },
        { at: pt(2, 30), label: '30°', dx: 18, dy: -6, color: 1 },
        { at: pt(2, 90), label: '90°', dx: 0, dy: -12, color: 2 },
        { at: pt(2, 150), label: '150°', dx: -20, dy: -6, color: 1 },
        { at: pt(2, 180), label: '180°', dx: -20, dy: 4, color: 2 },
        { at: pt(2, 270), label: '270° (משותף)', dx: 0, dy: 18, color: 4 },
      ],
    },
    parts: [
      {
        label: 'סעיף א',
        ask: r`המספר $z_2$.`,
        steps: [
          {
            title: 'חילוק בעזרת הצמוד',
            explain: r`מבודדים את $z_2$ וכופלים מונה ומכנה בצמוד $2-3i$:`,
            math: [
              r`\begin{aligned} z_2 &= \frac{-19+4i}{2+3i}\cdot\frac{2-3i}{2-3i} \\[6pt] &= \frac{-38+57i+8i-12i^2}{4+9} \\[6pt] &= \frac{-26+65i}{13} = -2+5i \end{aligned}`,
            ],
          },
        ],
        answer: r`$z_2 = -2+5i$`,
      },
      {
        label: 'סעיף ב',
        ask: r`כל הפתרונות של $w^3=z_1+z_2$.`,
        steps: [
          {
            title: 'חיבור $z_1+z_2$ והוצאת שורש שלישי',
            explain: r`הסכום הוא מספר מדומה חיובי, ולכן הארגומנט שלו $90^\circ$:`,
            math: [
              r`\begin{aligned} z_1+z_2 &= (2+3i)+(-2+5i) \\[6pt] &= 8i = 8\,\text{cis}\,90^\circ \end{aligned}`,
              r`\begin{aligned} w_k &= \sqrt[3]{8}\,\text{cis}\left(\frac{90^\circ+360^\circ k}{3}\right) \\[6pt] &= 2\,\text{cis}(30^\circ+120^\circ k) \end{aligned}`,
              r`k=0,1,2`,
            ],
          },
        ],
        answer: r`$2\,\text{cis}\,30^\circ=\sqrt3+i$, $2\,\text{cis}\,150^\circ=-\sqrt3+i$, $2\,\text{cis}\,270^\circ=-2i$`,
      },
      {
        label: 'סעיף ג',
        ask: r`ארבעה מספרים מהצורה $z=2\,\text{cis}\,\theta$, שכל אחד מהם על ישר אחד עם $z^3$ ועם הראשית.`,
        steps: [
          {
            title: String.raw`הפרש הארגומנטים הוא כפולה של $180^\circ$`,
            explain: r`לפי דה־מואבר $\arg(z^3)=3\theta$, ולכן:`,
            math: [
              r`3\theta - \theta = 180^\circ k`,
              r`2\theta = 180^\circ k \;\Longrightarrow\; \theta = 90^\circ k`,
              r`k=0,1,2,3`,
            ],
          },
        ],
        answer: r`$2\,\text{cis}\,0^\circ$, $2\,\text{cis}\,90^\circ$, $2\,\text{cis}\,180^\circ$, $2\,\text{cis}\,270^\circ$`,
      },
      {
        label: 'סעיף ד',
        ask: r`הפתרונות של סעיפים ב ו־ג יחד הם קודקודי המצולע. (1) סרטוט שלו. (2) השטח שלו.`,
        steps: [
          {
            title: 'ד(1): סימון הקודקודים לסרטוט',
            explain: r`כל הפתרונות על המעגל $|z|=2$. המספר $2\,\text{cis}\,270^\circ$ מופיע בשני הסעיפים, ולכן יש $3+4-1=6$ קודקודים. לפי הסדר נגד כיוון השעון:`,
            math: [
              r`(2,0),\quad (\sqrt3,1),\quad (0,2)`,
              r`(-\sqrt3,1),\quad (-2,0),\quad (0,-2)`,
            ],
            reason: r`מחברים כל קודקוד לשכן שלו על המעגל. המשושה מסורטט למעלה, מתחת לנתוני השאלה.`,
          },
          {
            title: 'ד(2): חלוקה למשולשים מהראשית',
            explain: r`הזוויות של הקודקודים הן $0^\circ,30^\circ,90^\circ,150^\circ,180^\circ,270^\circ$. לכן הזוויות המרכזיות בין שכנים הן $30^\circ,60^\circ,60^\circ,30^\circ,90^\circ,90^\circ$, וסכומן $360^\circ$. מכל זווית $\gamma$ מתקבל משולש ששטחו $\frac12\cdot 2^2\cdot\sin\gamma$. כל זווית מופיעה פעמיים:`,
            math: [
              r`\begin{aligned} 2\cdot\tfrac12\cdot 4\sin 30^\circ &= 2 \\[6pt] 2\cdot\tfrac12\cdot 4\sin 60^\circ &= 2\sqrt3 \\[6pt] 2\cdot\tfrac12\cdot 4\sin 90^\circ &= 4 \end{aligned}`,
              r`S = 2 + 2\sqrt3 + 4 = 6 + 2\sqrt3`,
            ],
            reason: r`הראשית נמצאת בתוך המשושה, ולכן ששת המשולשים מכסים אותו בדיוק, בלי חפיפה.`,
          },
        ],
        answer: r`ד(1): המשושה שבסרטוט. ד(2): $S = 6 + 2\sqrt3 \approx 9.46$`,
      },
      {
        label: 'סעיף ה',
        ask: r`כופלים את כל הקודקודים ב־$3\,\text{cis}\,\alpha$. פי כמה גדל השטח?`,
        steps: [
          {
            title: 'משמעות גאומטרית של כפל במספר מרוכב',
            explain: r`כפל ב־$3\,\text{cis}\,\alpha$ מסובב את המצולע ב־$\alpha$ (לא משנה שטח) ומותח כל אורך פי $3$, ולכן מתקבל מצולע דומה ביחס דמיון $k=3$:`,
            math: [
              r`\frac{S_{\text{new}}}{S_{\text{old}}} = k^2 = 3^2 = 9`,
            ],
            reason: r`יחס שטחי מצולעים דומים שווה לריבוע יחס הדמיון (ולא תלוי בזווית הסיבוב $\alpha$).`,
          },
        ],
        answer: r`פי $9$`,
      },
    ],
    mistakes: [
      r`לשכוח ש־$2\,\text{cis}\,270^\circ$ מופיע גם ב־ב וגם ב־ג ולחשוב שיש $7$ קודקודים.`,
      r`לענות בסעיף ה שהשטח גדל פי $3$ במקום פי $3^2=9$.`,
    ],
  },

  /* =========================================================================
   * 572 קיץ 2025, מועד א · שאלה 3
   * ========================================================================= */
  {
    id: '572-2025-6-q3',
    setup: r`מצד אחד, הנקודות שמקיימות $|z|=|z-(2+2i)|$. מצד שני, המשוואה $z^2-(2+2i)z+4i=0$, ששני פתרונותיה הם $A$ ו־$B$. מוסיפים על הצירים את $C$ ואת $D$ כך שמתקבל ריבוע $ABCD$, ומסובבים אותו סביב הראשית נגד כיוון השעון בזווית חדה $\alpha$. ארבעת הקודקודים וארבעת התמונות שלהם פותרים כולם משוואה אחת $z^n=b$, שבה $b$ ממשי.`,
    diagram: {
      alt: 'האנך האמצעי y=-x+2, הריבוע ABCD שקודקודיו (2,0), (0,2), (-2,0), (0,-2) וסיבובו ב-45 מעלות לקבלת מתומן משוכלל',
      caption: 'האנך האמצעי $y=-x+2$ (עובר דרך $A(2,0)$ ו־$B(0,2)$), הריבוע $ABCD$, והריבוע המסובב ב־$45^\\circ$ (מתומן משוכלל על $|z|=2$).',
      x: [-3, 3.2],
      y: [-3, 3.2],
      xName: 'Re',
      yName: 'Im',
      circles: [{ cx: 0, cy: 0, r: 2, color: 3, dash: true }],
      polys: [
        { pts: [[2, 0], [0, 2], [-2, 0], [0, -2]], close: true, color: 1, fill: true },
        { pts: [pt(2, 45), pt(2, 135), pt(2, 225), pt(2, 315)], close: true, color: 2, dash: true },
      ],
      segments: [{ from: [-1, 3], to: [3, -1], color: 4 }],
      dots: [
        { at: [2, 0], label: 'A', dx: 12, dy: -10, color: 1 },
        { at: [0, 2], label: 'B', dx: 14, dy: -8, color: 1 },
        { at: [-2, 0], label: 'C', dx: -14, dy: 14, color: 1 },
        { at: [0, -2], label: 'D', dx: 14, dy: 12, color: 1 },
        { at: pt(2, 45), label: "A'", dx: 14, dy: -8, color: 2 },
      ],
    },
    parts: [
      {
        label: 'סעיף א',
        ask: r`משוואת המקום הגאומטרי, לפי $x$ ו־$y$.`,
        steps: [
          {
            title: 'הצבת $z=x+yi$ והעלאה בריבוע',
            explain: r`הנקודות נמצאות במרחק שווה מ־$(0,0)$ ומ־$(2,2)$, ולכן יתקבל האנך האמצעי של הקטע ביניהן. מעלים בריבוע, פותחים סוגריים ומצמצמים את $x^2$ ואת $y^2$:`,
            math: [
              r`x^2 + y^2 = (x-2)^2 + (y-2)^2`,
              r`0 = -4x + 4 - 4y + 4`,
              r`4x + 4y = 8 \;\Longrightarrow\; y = -x + 2`,
            ],
          },
        ],
        answer: r`$y = -x + 2$`,
      },
      {
        label: 'סעיף ב',
        ask: r`להוכיח ששתי הנקודות $A$ ו־$B$ על הישר מסעיף א.`,
        steps: [
          {
            title: 'פתרון המשוואה הריבועית בעזרת שורש מרוכב',
            explain: r`נחשב את הדיסקרימיננטה $\Delta$ ונוציא שורש ריבועי:`,
            math: [
              r`\begin{aligned} \Delta &= (2+2i)^2 - 16i \\[6pt] &= (4+8i-4) - 16i \\[6pt] &= -8i = 8\,\text{cis}\,270^\circ \end{aligned}`,
              r`\begin{aligned} \sqrt{\Delta} &= \pm 2\sqrt2\,\text{cis}\,135^\circ \\[6pt] &= \pm(-2+2i) \end{aligned}`,
              r`z_{1,2} = \frac{(2+2i)\pm(-2+2i)}{2}`,
              r`z_1 = 2i,\quad z_2 = 2`,
            ],
          },
          {
            title: 'בדיקה על הישר $y=-x+2$',
            explain: r`הנקודות הן $A(2,0)$ ו־$B(0,2)$ — שתיהן מקיימות $0=-2+2$ ו־$2=0+2$, ולכן נמצאות על המקום הגאומטרי.`,
            reason: r`השאלון לא קובע איזה פתרון הוא $A$ ואיזה הוא $B$. אם בחרתם להפך, גם $C$ ו־$D$ מתחלפות, אבל הריבוע, $b$ ו־$\alpha$ נשארים אותו דבר.`,
          },
        ],
        answer: r`$A(2,0)$ ו־$B(0,2)$ מקיימות $y=-x+2$ (מ.ש.ל.)`,
      },
      {
        label: 'סעיף ג(1)',
        ask: r`עבור $n=8$: מהם $b$ ו־$\alpha$?`,
        steps: [
          {
            title: 'מציאת הקודקודים $C$ ו־$D$',
            explain: r`הצלע $BC$ מאונכת ל־$AB$. שיפוע $AB$ הוא $-1$, ולכן $BC$ מונחת על הישר $y=x+2$. הישר הזה חותך את ציר $x$ ב־$(-2,0)$, וזו הנקודה $C$. באותה דרך $AD$ מונחת על $y=x-2$, ומתקבלת $D(0,-2)$:`,
            math: [
              r`A(2,0),\quad B(0,2)`,
              r`C(-2,0),\quad D(0,-2)`,
            ],
            reason: r`כל ארבעת הקודקודים במרחק $2$ מהראשית, בזוויות $0^\circ,90^\circ,180^\circ,270^\circ$. סיבוב סביב הראשית משאיר אותם על המעגל $|z|=2$.`,
          },
          {
            title: 'חישוב $b$ בעזרת הקודקוד $A$',
            explain: r`המספר $2$, שמיוצג על ידי $A$, הוא פתרון של $z^8=b$. מציבים אותו:`,
            math: [
              r`b = 2^8 = 256`,
            ],
          },
          {
            title: 'מציאת זווית הסיבוב',
            explain: r`למשוואה $z^8=256$ יש בדיוק $8$ פתרונות, במרווחים של $\dfrac{360^\circ}{8}=45^\circ$. ארבעה מהם הם קודקודי $ABCD$, ולכן הקודקודים אחרי הסיבוב הם ארבעת האחרים, בזוויות $45^\circ,135^\circ,225^\circ,315^\circ$:`,
            math: [
              r`0^\circ<\alpha<90^\circ \;\Longrightarrow\; \alpha = 45^\circ`,
            ],
          },
        ],
        answer: r`$\alpha = 45^\circ$, $b = 256$`,
      },
      {
        label: 'סעיף ג(2)',
        ask: r`עבור $\alpha=15^\circ$: ערך מתאים אחד של $n$, וה־$b$ שלו.`,
        steps: [
          {
            title: String.raw`בחירת מרווח שמגיע גם ל־$15^\circ$ וגם ל־$90^\circ$`,
            explain: r`גם כאן $z=2$ הוא פתרון, ולכן $b=2^n$ והזוויות של הפתרונות הן הכפולות של $\dfrac{360^\circ}{n}$. הזווית $15^\circ$ צריכה להיות אחת מהן. המרווח הגדול ביותר שמתאים הוא $15^\circ$ עצמו, והוא מגיע גם ל־$90^\circ=6\cdot 15^\circ$ ולכל שאר הקודקודים:`,
            math: [
              r`\frac{360^\circ}{n} = 15^\circ \;\Longrightarrow\; n = 24`,
              r`b = 2^{24} = 16{,}777{,}216`,
            ],
            reason: r`השאלה מבקשת ערך אפשרי אחד. מתאים כל $n$ שמתחלק ב־$24$, עם $b=2^n$, והקטן שבהם הוא $24$.`,
          },
        ],
        answer: r`למשל $n = 24$ ו־$b = 2^{24}$ (מתאים גם כל $n$ שמתחלק ב־$24$, עם $b=2^n$)`,
      },
    ],
    mistakes: [
      r`בסעיף ג(1): להסתבך עם נוסחת השורשים כש־$b$ לא ידוע. די להציב את הקודקוד $z=2$ במשוואה $z^8=b$.`,
      r`בסעיף ג(2): לבחור $n=8$ כי יש $8$ נקודות. למשוואה יכולים להיות פתרונות נוספים, שאינם קודקודים.`,
    ],
  },

  /* =========================================================================
   * 572 חורף 2025 · שאלה 3
   * ========================================================================= */
  {
    id: '572-2025-1-q3',
    setup: r`המספר $w=r\,\text{cis}\,\theta$ נמצא ברביע השני. הנקודה $A$ מייצגת אותו, $B$ מייצגת את ההופכי שלו, ו־$O$ היא הראשית. שטח המשולש $AOB$ הוא $\dfrac{\sqrt2}{4}$, והזווית $AOB$ חדה. בהמשך אוספים את הפתרונות של שתי משוואות, $z^8=w^8$ ו־$z^8=(w\overline w)^4$, והם הקודקודים של מצולע קמור אחד.`,
    diagram: {
      alt: 'הנקודה A ברביע השני בזווית 157.5 מעלות, הנקודה B=1/w ברביע השלישי בזווית 202.5 מעלות, והזווית החדה ביניהן 45 מעלות',
      caption: 'הזווית בין $A(w)$ ($157.5^\\circ$) ל־$B(1/w)$ ($202.5^\\circ$) היא $45^\\circ$, ושטח $\\triangle AOB$ הוא $\\frac{\\sqrt2}{4}$ לכל $r$. הסרטוט אינו בקנה מידה: $B$ קרובה לראשית הרבה יותר.',
      x: [-5.2, 5.2],
      y: [-5, 5],
      xName: 'Re',
      yName: 'Im',
      circles: [{ cx: 0, cy: 0, r: 4.5, color: 3, dash: true }],
      polys: [
        { pts: [[0, 0], pt(4.5, 157.5), pt(1.2, 202.5)], close: true, color: 1, fill: true },
      ],
      arcs: [{ cx: 0, cy: 0, r: 1.6, startDeg: 157.5, endDeg: 202.5, color: 5, label: '45°' }],
      dots: [
        { at: pt(4.5, 157.5), label: 'A (w)', dx: -16, dy: -10, color: 1 },
        { at: pt(1.2, 202.5), label: 'B (1/w)', dx: -22, dy: 16, color: 2 },
        { at: [0, 0], label: 'O', dx: 12, dy: 4, color: 1 },
      ],
    },
    parts: [
      {
        label: 'סעיף א',
        ask: r`ההופכי $\dfrac{1}{w}$ בהצגה קוטבית, לפי $r$ ו־$\theta$.`,
        steps: [
          {
            title: 'נוסחת ההופכי בהצגה קוטבית',
            explain: r`מחלקים את $1=\text{cis}\,0^\circ$ ב־$r\,\text{cis}\,\theta$:`,
            math: [
              r`\frac{1}{w} = \frac{1}{r}\,\text{cis}(-\theta) = \frac{1}{r}\,\text{cis}(360^\circ-\theta)`,
            ],
          },
        ],
        answer: r`$\dfrac{1}{w} = \dfrac{1}{r}\,\text{cis}(-\theta)$`,
      },
      {
        label: 'סעיף ב',
        ask: r`הערך של $\theta$, לפי השטח והזווית החדה.`,
        steps: [
          {
            title: 'שימוש בנוסחת שטח משולש',
            explain: r`במכפלת הצלעות $OA\cdot OB = r\cdot\dfrac{1}{r} = 1$, ה־$r$ מצטמצם מיד:`,
            math: [
              r`\begin{aligned} S_{\triangle AOB} &= \frac{1}{2}\cdot r\cdot\frac{1}{r}\cdot\sin(\angle AOB) \\[6pt] &= \frac{1}{2}\sin(\angle AOB) \end{aligned}`,
              r`\frac{1}{2}\sin(\angle AOB) = \frac{\sqrt2}{4}`,
              r`\sin(\angle AOB) = \frac{\sqrt2}{2}`,
              r`\angle AOB = 45^\circ`,
            ],
            reason: r`הסינוס מתאים גם ל־$135^\circ$, אבל נתון שהזווית חדה.`,
          },
          {
            title: String.raw`קישור בין $\angle AOB$ ל־$\theta$`,
            explain: r`כיון ש־$90^\circ<\theta<180^\circ$, הנקודה $A$ ברביע השני ($\theta$) והנקודה $B$ ברביע השלישי ($360^\circ-\theta$), ולכן:`,
            math: [
              r`(360^\circ - \theta) - \theta = 45^\circ`,
              r`2\theta = 315^\circ \;\Longrightarrow\; \theta = 157.5^\circ`,
            ],
          },
        ],
        answer: r`$\theta = 157.5^\circ$`,
      },
      {
        label: 'סעיף ג',
        ask: r`(1) מספר הקודקודים של המצולע. (2) האם יש מעגל אחד סביב הראשית שעובר דרך כולם? צריך לנמק.`,
        steps: [
          {
            title: 'פתרון שתי המשוואות',
            explain: r`הזווית של $w^8$ היא $8\theta=1260^\circ$. מורידים $3\cdot360^\circ$ ונשאר $180^\circ$. במשוואה השנייה $w\overline w=r^2$, ולכן $(w\overline w)^4=r^8$:`,
            math: [
              r`\text{I: } z^8 = r^8\,\text{cis}\,180^\circ`,
              r`z_k = r\,\text{cis}(22.5^\circ+45^\circ k)`,
              r`\text{II: } z^8 = r^8\,\text{cis}\,0^\circ`,
              r`z_m = r\,\text{cis}(45^\circ m)`,
              r`k,m=0,1,\dots,7`,
            ],
            reason: r`אין זווית שמופיעה בשתי הקבוצות (כפולות אי־זוגיות לעומת זוגיות של $22.5^\circ$), ולכן יש $8+8=16$ קודקודים. לכל $16$ הפתרונות יש אותו מודול $|z|=r$, ולכן כולם על המעגל $|z|=r$ שמרכזו בראשית.`,
          },
        ],
        answer: r`ג(1): $16$ קודקודים. ג(2): כן, כולם על המעגל $|z|=r$ שמרכזו בראשית.`,
      },
      {
        label: 'סעיף ד',
        ask: r`שטח המצולע הוא $62$. מהו $r$?`,
        steps: [
          {
            title: 'שטח מצולע משוכלל בן $16$ צלעות',
            explain: r`הזווית המרכזית היא $\dfrac{360^\circ}{16}=22.5^\circ$:`,
            math: [
              r`\begin{aligned} S &= 16\cdot\frac{1}{2}r^2\sin 22.5^\circ \\[6pt] &= 8r^2\sin 22.5^\circ = 62 \end{aligned}`,
              r`r^2 = \frac{62}{8\sin 22.5^\circ} \approx 20.25`,
              r`r \approx 4.5`,
            ],
          },
        ],
        answer: r`$r \approx 4.5$`,
      },
    ],
    mistakes: [
      r`לכתוב בסעיף ב ש־$\angle AOB = 2\theta = 45^\circ$ במקום $360^\circ-2\theta=45^\circ$ (שימו לב שהתחום הוא רביע שני, $90^\circ<\theta<180^\circ$!).`,
    ],
  },

  /* =========================================================================
   * 572 חורף 2024 · שאלה 3 (מרוכבים + סדרה הנדסית!)
   * ========================================================================= */
  {
    id: '572-2024-1-q3',
    setup: r`התנאי $|6-\overline z-8i|^2-|10i|=|9+12i|$ מגדיר מעגל במישור גאוס, ומרכזו $M$ מייצג את $z_M$. הנקודה $A$ מייצגת את $z_A$, שנמצא על אותה קרן מהראשית במחצית המרחק: $2|z_A|=|z_M|$. בחלק השני $z_A$ ו־$z_M$ הם האיבר הראשון והאיבר החמישי של סדרה הנדסית $z_1,z_2,z_3,\dots$`,
    diagram: {
      alt: 'מעגל שמרכזו M(6,8) ורדיוסו 5 במישור גאוס, והנקודה A(3,4) באמצע הדרך בין הראשית ל-M',
      caption: 'המעגל $(x-6)^2+(y-8)^2=25$ שמרכזו $M(6,8)$, והנקודה $A(3,4)$ על אותה קרן בחצי המרחק מהראשית.',
      x: [-2, 13],
      y: [-1.5, 14.5],
      xName: 'Re',
      yName: 'Im',
      circles: [{ cx: 6, cy: 8, r: 5, color: 3, fill: true }],
      segments: [
        { from: [0, 0], to: [6, 8], color: 1, arrow: true },
        { from: [6, 8], to: [11, 8], color: 2, dash: true },
      ],
      dots: [
        { at: [0, 0], label: 'O', dx: -10, dy: 14, color: 1 },
        { at: [3, 4], label: 'A (3,4) = z₁', dx: 42, dy: 6, color: 2 },
        { at: [6, 8], label: 'M (6,8) = z₅', dx: -44, dy: -8, color: 1 },
      ],
      texts: [{ at: [8.5, 7.2], text: 'R=5', color: 2 }],
    },
    parts: [
      {
        label: 'סעיף א',
        ask: r`להוכיח שהמקום הגאומטרי הוא מעגל. כאן נמצא גם את המרכז והרדיוס, כי צריך אותם בהמשך.`,
        steps: [
          {
            title: 'חישוב שני המודולים הקבועים',
            explain: r`המודול של $10i$ הוא $10$. המודול של $9+12i$ הוא $\sqrt{81+144}=15$. מציבים:`,
            math: [
              r`|6 - \overline z - 8i|^2 - 10 = 15`,
              r`|6 - \overline z - 8i|^2 = 25`,
            ],
          },
          {
            title: String.raw`הצבת $\overline z = x - yi$`,
            explain: r`שימו לב לסימן המינוס לפני $\overline z$:`,
            math: [
              r`\begin{aligned} & 6 - (x-yi) - 8i \\[6pt] &= (6-x) + (y-8)i \end{aligned}`,
              r`(6-x)^2 + (y-8)^2 = 25`,
              r`(x-6)^2 + (y-8)^2 = 5^2`,
            ],
            reason: r`זוהי משוואת מעגל שמרכזו $M(6,8)$ ורדיוסו $R=5$.`,
          },
        ],
        answer: r`מעגל שמרכזו $M(6,8)$ ורדיוסו $R=5$`,
      },
      {
        label: 'סעיף ב',
        ask: r`השיעורים של $A$.`,
        steps: [
          {
            title: 'קשר וקטורי בין שני מספרים על אותה קרן',
            explain: r`שני מספרים מרוכבים עם אותו ארגומנט שהמודול של האחד חצי מהשני מקיימים $z_A=\dfrac{1}{2}z_M$:`,
            math: [
              r`z_M = 6 + 8i`,
              r`z_A = \frac{1}{2}(6+8i) = 3 + 4i`,
            ],
          },
        ],
        answer: r`$A(3,4)$`,
      },
      {
        label: 'סעיף ג',
        ask: r`כל הערכים האפשריים של מנת הסדרה.`,
        steps: [
          {
            title: 'חלוקת איבר באיבר ומעבר להצגה קוטבית',
            explain: r`ממקום $1$ למקום $5$ יש $4$ צעדים, וידוע ש־$z_5=2z_1$:`,
            math: [
              r`q^4 = \frac{z_5}{z_1} = 2 = 2\,\text{cis}\,0^\circ`,
              r`q_k = \sqrt[4]{2}\,\text{cis}(90^\circ k)`,
              r`k=0,1,2,3`,
            ],
            reason: r`בסדרה הנדסית של מספרים מרוכבים יש לרשום את כל ארבעת השורשים המרוכבים, לא רק את הממשיים.`,
          },
        ],
        answer: r`$q = \sqrt[4]{2}$, $\sqrt[4]{2}\,i$, $-\sqrt[4]{2}$, $-\sqrt[4]{2}\,i$`,
      },
      {
        label: 'סעיף ד',
        ask: r`סכום המכפלות $z_n\overline{z_n}$ של עשרת האיברים הראשונים.`,
        steps: [
          {
            title: 'זיהוי סדרה הנדסית ממשית של ריבועי המודולים',
            explain: r`לכל איבר מתקיים $z_n\overline{z_n}=|z_n|^2$. נסמן $b_n=|z_n|^2$:`,
            math: [
              r`b_1 = |z_1|^2 = 3^2 + 4^2 = 25`,
              r`\begin{aligned} \frac{b_{n+1}}{b_n} &= \frac{|z_{n+1}|^2}{|z_n|^2} = |q|^2 \\[6pt] &= \left(\sqrt[4]{2}\right)^2 = \sqrt2 \end{aligned}`,
            ],
            reason: r`לכל ארבע המנות האפשריות מסעיף ג יש אותו מודול $|q|=\sqrt[4]{2}$, ולכן הסכום זהה לכולן.`,
          },
          {
            title: 'הצבה בנוסחת סכום סדרה הנדסית סופית ($n=10$)',
            explain: r`מציבים $b_1=25$, $Q=\sqrt2$ ו־$n=10$:`,
            math: [
              r`\begin{aligned} S_{10} &= \frac{25\left((\sqrt2)^{10}-1\right)}{\sqrt2-1} \\[6pt] &= \frac{25(32-1)}{\sqrt2-1} = \frac{775}{\sqrt2-1} \\[6pt] &= 775(\sqrt2+1) \approx 1871.02 \end{aligned}`,
            ],
          },
        ],
        answer: r`$775(\sqrt2+1) \approx 1871.02$`,
      },
    ],
    mistakes: [
      r`לשכוח ש־$\overline z = x - yi$ ולקבל בטעות מרכז $(6,-8)$ במקום $(6,8)$.`,
      r`בסעיף ג: לרשום רק $q=\pm\sqrt[4]{2}$ ולשכוח את שתי המנות המדומות $\pm\sqrt[4]{2}\,i$.`,
      r`בסעיף ד: להציב בנוסחת הסכום את המנה $|q|=\sqrt[4]{2}$ במקום $|q|^2=\sqrt2$.`,
    ],
  },
];
