# ללמוד (lilmod): working agreement

Hebrew (RTL) static site that teaches Israeli school maths. The student picks a course: an exam paper (572, 5 units) or a grade before the bagrut (grade 10, 4 units, being written). Later there will be more. The repository is still called bagrut572, and so are the keys in the browser's storage: do not rename them. Astro 7 + MDX + React islands + KaTeX. Readers: teenagers, grade 10 to 12.
**Courses, topics, and the exact files for writing one topic: `docs/courses.md`.** Mention an exam paper or a grade only inside its own course.
Commands: `bun install`, `bun run dev --port N`, `bun run check`, `bun run build`, `bun run test`. Package manager is Bun (`bun.lock`); never run npm install or commit package-lock.json.
Run `.ts`/`.mjs` scripts that import `src/data/**` with `node`, not `bun`: Bun 1.3.14 turns Hebrew inside `String.raw` into literal `\u05D1` text.

## Syllabus of course 572 (מיקוד 2027, source: roygeva.co.il mikud PDF)
2.5 hours, 3 questions out of 5, at least one from each chapter, 33.33 points each.
- Ch. א: analytic geometry (line, circle + tangent, parabola + tangent at a point on it, ellipse, hyperbola, loci, all combinations); vectors (geometric + algebraic, all relations, angles, distances incl. skew lines); solid geometry (box, triangular prism, pyramid with rectangle / right- or acute-triangle base); complex numbers (everything, incl. loci in the Gauss plane and **combined with geometric sequences**).
- Ch. ב: growth & decay; calculus of exponential (base e, a) and log (ln, log_a) functions: tangents, investigation, even/odd, absolute value, f / f' / f'' graphs, integrals (exp, 1/(linear), guess-the-derivative substitution, ∫f'), areas, transformations, optimization.
- REMOVED in the focus, do not teach as exam material: complex + **arithmetic** sequences; cylinder, cone, sphere; exp/log functions combined with trig or roots; optimization with trig or integrals.
- Sequences as a standalone topic belong to 571; here they are the needed base for complex + geometric.
Emphasis: sequences, complex, complex-sequences get the most depth.

## Contracts
- `src/data/courses.ts`: courses. `src/data/topics/<topic>/topic.ts`: a topic and its lesson ids. A lesson's file is `src/content/lessons/<id>.mdx`. Do not rename ids.
- `src/data/types.ts`: Exercise / Video / Resource types. `src/data/topics/<topic>/exercises.ts` (for the topics of 572: `src/data/exercises/<topic>.ts`) default-exports `Exercise[]`; use `String.raw` for LaTeX.
- Lesson pages automatically append matching videos and exercises. Never hand-write them in MDX.
- MDX: `$..$` inline, `$$` on its own lines for display. Import blocks from `components/lesson/` (Callout, Definition, Theorem, Example, Steps, Mistake, ExamTip, Reveal; all take optional `title`) and sims from `components/sims/<Name>` with `client:visible`.
- Sims take no required props. Names are fixed by the stub files.
- Use only CSS variables from `src/styles/global.css` for colors, never hex in components. RTL page; math, coordinates and SVG plots are `dir="ltr"`.
- Israeli conventions: `\text{cis}`, degrees in complex numbers, `\overline{z}`, vectors `\underline{u}`, `S_n`, `a_1`, `q`, `\ln`. Points as `A(2,3)`.
- Write original questions in the style of bagrut questions. Do not copy text of exams, books or sites; link to them.
- Every numeric answer must be verified by a script (python `sympy`/`numpy` or node), not by eye. Leave verification code in `scripts/verify/<topic>.*`.

## Units: how every lesson is built (user decision, overrides earlier lesson instructions)
Long lessons are out. Each lesson is split into 3-8 short units (תת-שיעורים), ordered by difficulty. A unit = ONE technique that a student can read, watch, practise and be tested on in one sitting.
- File: `src/content/lessons/<lesson id>/<nn-slug>.mdx`; its id is `<lesson id>/<nn-slug>`. Frontmatter: title (names the technique, e.g. "מציאת המנה משני איברים"), summary, minutes (at most 8), level 1-4, technique, goals (1-2).
- Unit body: EXPLAIN, do not summarise (user feedback: explanations were not good enough; the earlier 300-word cap turned units into cheat sheets and is cancelled). Short means one technique, not few words: usually 400-700 Hebrew words. A concrete case the reader can work out > what is going on and why it must be so, in words and in a picture > the rule, arriving as the answer to a question already asked > Steps > 2-3 Examples where the thinking is written out (why this move, how to check) > Mistake with the reason people make it. Main reasoning stays visible; only solutions to try alone and long formal proofs go in a Reveal. `docs/explaining.md` is the standard, and its first rule comes before everything else: explain it as Feynman would to a teenager.
- `<lesson id>.mdx` stays as a short overview (up to about 200 words: a real thing, what we learn from it and why, what comes in the units). The list of units is appended automatically.
- The last unit of a lesson combines the techniques at bagrut level.
- Exercises: set `unit`. Each unit has at least 4 practice exercises with rising level and 3-5 with `use: 'quiz'` (short, single part, auto-checkable, not copies of the practice). Emphasis topics: 6+ practice. Multi-part level-4 questions belong to the last unit.
- Videos: `units` on each Video, best match per unit; one video may serve several.
- The lesson test (מבחן שיעור) draws from the quiz items of all its units.

`tests/content.test.ts` checks the links between lessons, units, exercises and videos.

## Site structure
- Four sections, in `src/lib/site.ts`: נושאים, לתרגל, בחינה (מבחנים in a grade), נוסחאות. "ללמוד" is the name of the site, not of a section. The header, breadcrumbs and hub lists read that file. A new page is added there, or linked from a page that is.
- One word per level, in every text: נושא > שיעור > יחידה. Not חלק or תת־שיעור. Difficulty: קל, רגיל, מאתגר, רמת בגרות.
- A unit opens on the explanation. Order of steps: להבין (`#read`), לצפות (`#watch`), לנסות יחד (`#learn`), לתרגל (`#practice`), להיבחן (`#quiz`).
- The spiral (home, topic pages, `/practice/`) is one component: `src/lib/spiral-picker.ts` over `src/lib/shell.ts`, fed with a `View`. Every page that shows it also has a plain list under it.
- `bun run build && bun run check:links` runs in CI. A page that cannot be reached from the four hubs, or a broken internal link or #anchor, stops the deploy.

## Hebrew style
Direct, second person plural or neutral ("נחשב", "שימו לב"), short sentences. No marketing talk, no emoji. Explain why before how.

## Git
Work in your own clone. Commit only files you own, small commits, often. `git pull --rebase origin main` then `git push origin HEAD:main`. Build must pass before each push. If a rebase conflicts, keep the other owner's version of files you do not own. Never force push.
