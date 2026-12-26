# bagrut572: working agreement

Hebrew (RTL) static site that teaches Israeli 5-unit math, exam 572 (formerly 582). Astro 7 + MDX + React islands + KaTeX. Reader: a 12th grader; winter sitting is weeks away.
Commands: `bun install`, `bun run dev --port N`, `bun run check`, `bun run build`, `bun run test`. Package manager is Bun (`bun.lock`); never run npm install or commit package-lock.json.
Run `.ts`/`.mjs` scripts that import `src/data/**` with `node`, not `bun`: Bun 1.3.14 turns Hebrew inside `String.raw` into literal `\u05D1` text.

## Syllabus (מיקוד 2027, source: roygeva.co.il mikud PDF)
2.5 hours, 3 questions out of 5, at least one from each chapter, 33.33 points each.
- Ch. א: analytic geometry (line, circle + tangent, parabola + tangent at a point on it, ellipse, hyperbola, loci, all combinations); vectors (geometric + algebraic, all relations, angles, distances incl. skew lines); solid geometry (box, triangular prism, pyramid with rectangle / right- or acute-triangle base); complex numbers (everything, incl. loci in the Gauss plane and **combined with geometric sequences**).
- Ch. ב: growth & decay; calculus of exponential (base e, a) and log (ln, log_a) functions: tangents, investigation, even/odd, absolute value, f / f' / f'' graphs, integrals (exp, 1/(linear), guess-the-derivative substitution, ∫f'), areas, transformations, optimization.
- REMOVED in the focus, do not teach as exam material: complex + **arithmetic** sequences; cylinder, cone, sphere; exp/log functions combined with trig or roots; optimization with trig or integrals.
- Sequences as a standalone topic belong to 571; here they are the needed base for complex + geometric.
Emphasis: sequences, complex, complex-sequences get the most depth.

## Contracts
- `src/data/curriculum.ts`: topics + lesson ids. A lesson's file is `src/content/lessons/<id>.mdx`. Do not rename ids.
- `src/data/types.ts`: Exercise / Video / Resource types. `src/data/exercises/<topic>.ts` default-exports `Exercise[]`; use `String.raw` for LaTeX.
- Lesson pages automatically append matching videos and exercises. Never hand-write them in MDX.
- MDX: `$..$` inline, `$$` on its own lines for display. Import blocks from `components/lesson/` (Callout, Definition, Theorem, Example, Steps, Mistake, ExamTip, Reveal; all take optional `title`) and sims from `components/sims/<Name>` with `client:visible`.
- Sims take no required props. Names are fixed by the stub files.
- Use only CSS variables from `src/styles/global.css` for colors, never hex in components. RTL page; math, coordinates and SVG plots are `dir="ltr"`.
- Israeli conventions: `\text{cis}`, degrees in complex numbers, `\overline{z}`, vectors `\underline{u}`, `S_n`, `a_1`, `q`, `\ln`. Points as `A(2,3)`.
- Write original questions in the style of bagrut questions. Do not copy text of exams, books or sites; link to them.
- Every numeric answer must be verified by a script (python `sympy`/`numpy` or node), not by eye. Leave verification code in `scripts/verify/<topic>.*`.

## Hebrew style
Direct, second person plural or neutral ("נחשב", "שימו לב"), short sentences. No marketing talk, no emoji. Explain why before how.

## Git
Work in your own clone. Commit only files you own, small commits, often. `git pull --rebase origin main` then `git push origin HEAD:main`. Build must pass before each push. If a rebase conflicts, keep the other owner's version of files you do not own. Never force push.
