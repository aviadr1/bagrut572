# ללמוד (lilmod): working agreement

Hebrew (RTL) static site that teaches Israeli school maths. Students choose paper 572 (5 units), grade 10 (4 units) or grade 9 (group A). The repository and browser storage keys still use bagrut572. Do not rename them. Astro 7 + MDX + React islands + KaTeX. Readers are teenagers in grades 9 to 12.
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
- Follow `docs/cms.md` for editing and `docs/courses.md` for the full file map. Keep stable IDs, storage keys and published order. Update the schema, editor and reader together when adding a field.
- Course order and defaults live in `src/data/syllabus/order.json`, each course in `src/data/syllabus/<course>.json`. Edit ordered lessons and prerequisites in `src/data/topics/<topic>/topic.json`. A lesson's file is `src/content/lessons/<id>.mdx`.
- Practice, drills and quizzes share `src/data/exercises/banks/<topic>.json`. Follow `src/data/exercises/schema.ts`. The unit determines lesson and topic. Keep existing exercise IDs, `from` references and zero-based part slots. Preserve decimal strings for answer values and point coordinates, including `-0`. Escape LaTeX backslashes in JSON. The published types are in `src/data/types.ts`.
- Write guided steps in `src/data/guides/<unit id>.json` with stable one-based slots. Put executable math and drawing callbacks in the matching `src/data/interactive/<unit id>.ts` only where needed.
- Use `src/data/aids/` for formula groups, motivation, technique questions and printable sheets. Use `src/data/exam-catalog/` for national exams, solutions, mock exams, class tests and their links. Put outbound content links in the CMS records that own them, including `resources.json`, the video collections and course formula sheets. Keep component code free of editorial URLs.
- Lesson pages automatically append matching videos and exercises. Never hand-write them in MDX.
- Use `$..$` inline in MDX and `$$` on its own lines for display. Import blocks from `components/lesson/` (Callout, Definition, Theorem, Example, Steps, Mistake, ExamTip, Reveal, all with optional `title`).
- Embed simulations through `<Sim name="GrowthDecay" version="1" preset="GrowthDecay/model" />`. Gallery text and presets live in `src/data/simulations/<Name>.json`. Keep renderer names stable and props optional. `src/components/Sim.astro` handles hydration.
- Use only CSS variables from `src/styles/global.css` for colors, never hex in components. RTL page; math, coordinates and SVG plots are `dir="ltr"`.
- Israeli conventions: `\text{cis}`, degrees in complex numbers, `\overline{z}`, vectors `\underline{u}`, `S_n`, `a_1`, `q`, `\ln`. Points as `A(2,3)`.
- Write original questions in the style of bagrut questions. Do not copy text of exams, books or sites; link to them.
- Every numeric answer must be verified by a script (python `sympy`/`numpy` or node), not by eye. Leave verification code in `scripts/verify/<topic>.*`.

## Units: how every lesson is built (user decision, overrides earlier lesson instructions)
Long lessons are out. Each lesson is split into 3-8 short units (תת-שיעורים), ordered by difficulty. A unit = ONE technique that a student can read, watch, practise and be tested on in one sitting.
- File: `src/content/lessons/<lesson id>/<nn-slug>.mdx`; its id is `<lesson id>/<nn-slug>`. Frontmatter: title (names the technique, e.g. "מציאת המנה משני איברים"), summary, minutes (at most 8), level 1-4, technique, goals (1-2).
- Unit body: EXPLAIN, do not summarise (user feedback: explanations were not good enough; the earlier 300-word cap turned units into cheat sheets and is cancelled). Short means one technique, not few words: usually 400-700 Hebrew words. A concrete case the reader can work out > what is going on and why it must be so, in words and in a picture > the rule, arriving as the answer to a question already asked > Steps > 2-3 Examples where the thinking is written out (why this move, how to check) > Mistake with the reason people make it. Main reasoning stays visible; only solutions to try alone and long formal proofs go in a Reveal. `docs/explaining.md` is the standard, and its first rule comes before everything else: explain it as Feynman would to a teenager.
- `<lesson id>.mdx` is the opening of the lesson (clear and interesting beats short: a real thing, what we learn from it and why, what comes in the units). The list of units is appended automatically. Its `story` field asks, in one question, the real problem it opens with (engineering, trade, navigation, armies, everyday life).
- Required, and checked by `tests/ideas.test.ts`: a `story` for every lesson, a big idea in `src/content/ideas` for every lesson and topic, and a motivation in `src/data/aids/motivation` for every unit. Each unit page shows all three at the top.
- The last unit of a lesson combines the techniques at bagrut level.
- Exercises: set `unit`. Each unit has at least 4 practice exercises with rising level and 3-5 with `use: 'quiz'` (short, single part, auto-checkable, not copies of the practice). Emphasis topics: 6+ practice. Multi-part level-4 questions belong to the last unit.
- Videos: `units` on each Video, best match per unit; one video may serve several.
- The lesson test (מבחן שיעור) draws from the quiz items of all its units.

`tests/courses.test.ts` checks ready units against the MDX files, guided records and exercise banks. `tests/content.test.ts` checks the links between lessons, units, exercises and videos.

## Site structure
- Five sections, in `src/lib/site.ts`: נושאים, רעיונות, לתרגל, בחינה (מבחנים in a grade), נוסחאות. "ללמוד" is the name of the site, not of a section. The header, breadcrumbs and hub lists read that file. A new page is added there, or linked from a page that is.
- One word per level, in every text: נושא > שיעור > יחידה. Not חלק or תת־שיעור. Difficulty: קל, רגיל, מאתגר, רמת בגרות.
- A unit opens on the explanation. Order of steps: להבין (`#read`), לצפות (`#watch`), לנסות יחד (`#learn`), לתרגל (`#practice`), להיבחן (`#quiz`).
- The spiral (home, topic pages, `/practice/`) is one component: `src/lib/spiral-picker.ts` over `src/lib/shell.ts`, fed with a `View`. Every page that shows it also has a plain list under it.
- `bun run build && bun run check:links` runs in CI. A page that cannot be reached from the section hubs, or a broken internal link or #anchor, stops the deploy.

## Hebrew style
Direct, second person plural or neutral ("נחשב", "שימו לב"), short sentences. No marketing talk, no emoji. Explain why before how.

## Git
Work in your own clone. Commit only files you own, small commits, often. `git pull --rebase origin main` then `git push origin HEAD:main`. Build must pass before each push. If a rebase conflicts, keep the other owner's version of files you do not own. Never force push.
