# Courses and topics

A student of "ללמוד" chooses a **course**: an exam paper (572) or a grade before the bagrut (grade 10, 4 units). A course is a list of **topics** in groups. A topic holds lessons, a lesson holds units.

| What | Where |
|---|---|
| Courses: name, kind, groups and order, kind of exams, formula sheet | `src/data/courses.ts` |
| One topic: title, blurb, lessons, `ready` | `src/data/topics/<topic>/topic.ts` |
| The list of all topics and `TopicId` | `src/data/curriculum.ts` |
| Which course a page shows, and what is remembered | `src/lib/course-head.js` |

- `ready: false`: the pages of the topic are built, so they can be reviewed at their address, but they say `noindex` and nothing links to them. A course appears on the home page once one of its topics is ready, and shows only the ready ones.
- `TOPICS` holds ready topics: use it for anything a student sees. `ALL_TOPICS` holds all of them: use it for lookups and checks. In a page that follows the student's course, use the helpers of `courses.ts`.
- To see everything as if it were ready: `PUBLIC_DRAFTS=1 bun run dev` (PowerShell: `$env:PUBLIC_DRAFTS=1; bun run dev`).
- Ids are page addresses, and students' progress is saved under them. Never rename one.

## Write one topic: the files

`<topic>` is an id such as `g10-algebra`. All the files of grade 10 already exist, empty and connected. Several people can work at once, because **each topic touches only its own files**. The lesson and unit map is in `docs/grade10-plan.md`; how to explain is in `docs/explaining.md` and in AGENTS.md under "Units".

1. **`src/data/topics/<topic>/topic.ts`**: add the lesson ids to `lessons`, in order: `'<topic>/01-name'`. Improve `blurb` if needed. Leave `ready: false`.
2. **`src/content/lessons/<topic>/01-name.mdx`**: the lesson overview, under 120 words. The file and its id in step 1 go in the same commit.
3. **`src/content/lessons/<topic>/01-name/01-unit.mdx`**: one file per unit. Frontmatter: `title, summary, minutes, level, technique, goals`. Copy the shape from `src/content/lessons/sequences/01-basics/`.
4. **`src/data/topics/<topic>/exercises.ts`**: all practice and quiz questions of the topic. `id: '<topic>-01'`, `topic`, `lesson`, `unit: '<topic>/01-name/01-unit'`. Per unit: at least 4 for practice, and 3 to 5 with `use: 'quiz'`. Fields: `src/data/types.ts`. A long file can be split into files beside it, for example `exercises-01.ts`, and joined in `exercises.ts`.
5. **`src/data/interactive/<topic>/01-name/01-unit.ts`**: the guided lesson of a unit ("לנסות יחד"). Found by its path. See [interactive.md](interactive.md).
6. **`src/content/ideas/<topic>.mdx`** and **`src/content/ideas/<topic>/01-name.mdx`**: the big idea of the topic and of each lesson. Components go in `src/components/ideas/<topic>/`. Every lesson piece needs a `<Try>` and a `<Ponder>`. See [ideas-interactive.md](ideas-interactive.md).
7. **`src/data/topics/<topic>/formulas.ts`**: groups for the formula page. The `id` of the main group is the topic id, other groups start with it (`g10-trig-area`). `link` is a lesson or unit id. A formula title appears once in a course.
8. **`src/content/formulas/<topic>-name.mdx`** (optional): "why is it true" for a formula.
9. **`src/data/topics/<topic>/videos.json`**: fields as in `src/data/videos.json`. Check with `node scripts/verify/videos.mjs`.
10. **`src/data/topics/<topic>/why.ts`**: one short text per unit. **`triage.ts`**: "which technique" questions, ids `<topic>-t1`. **`sheet.ts`**: the table and the common mistakes of the printed summary page.
11. **A new simulation** (optional): `src/components/sims/<topic>/<Name>.tsx`, with a name that is new in the whole site; an import and a line in `Sims.astro` beside it; its texts in `src/data/topics/<topic>/sims.ts`. In a unit write `<Sim name="Name" />`, or import the component itself to give it settings. Existing simulations can be used as they are.
12. **`scripts/verify/<topic>.py`**: recomputes every numeric answer. `Checker('<topic>')` in `scripts/verify/_exercises.py` loads the exercises.
13. **`tests/topics/<topic>.test.ts`** (optional): checks that only this topic needs. Links, formulas, quizzes and figures are already tested for all topics.

Do not edit shared files (`curriculum.ts`, `courses.ts`, `videos.json`, `formulas.ts`, `global.css`, the pages). If something shared is missing, ask.

**Check:** `bun run check`, `bun run test`, `bun run build`, `bun run check:links`. Look at the pages with `PUBLIC_DRAFTS=1 bun run dev --port N`.

**Publish the topic:** set `ready: true` in its `topic.ts`. A test then requires every lesson file, and in every unit 4 practice and 3 quiz questions. Nothing else is needed: the topic appears in its course, on every page and tool.

## Add a topic that has no folder yet

1. Copy the folder `src/data/topics/g10-algebra/`, empty the lists, and change the `id` and the texts. Copy `src/components/sims/g10-algebra/` too.
2. `src/data/curriculum.ts`: the import, the id in `TopicId`, the entry in `ALL_TOPICS`.
3. `src/data/courses.ts`: the id in a group of its course. The same topic can be in several courses; its pages are shared.
4. `src/data/videos.ts`: the import and the entry (scripts load it with plain node, so it cannot collect files by itself).
5. `src/styles/global.css`: a colour, `--t-<topic>`, and the `[data-topic]` line. Neighbours in a course need clearly different colours.
6. `src/components/site/TopicFigure.astro`: a small drawing.

New ids start with the course: `g10-...`, `571-...`. Everything else is found by itself: exercises, formulas, sheets, texts, simulations, guided lessons, and the collection in the editor.

## Add a course

1. `src/data/courses.ts`: the id in `CourseId` and an entry in `COURSES`. `kind: 'grade'` or `'paper'` decides under which heading its card stands. `exams: 'class'` is for tests at school.
2. Its topics, as above. A course made only of existing topics needs nothing else.
3. `exams: 'national'` means dates, past papers, mock exams, the study plan and the map of topics. Today these exist for 572 only (`exam-info.ts`, `exam-map.ts`, `mock-exams.ts`, `StudyPlan.tsx`, `map.astro`), and `national: true` in `src/lib/site.ts` keeps their links inside it (their pages say `course="572"` to `Base`). A second exam paper needs its own data for them first.

## The order of the year

`year` of a course (in `courses.ts`) lists its lessons in blocks, for a course where topics are learned side by side. It gives the page `/year/<course>/`, a link to it on the home page and in נושאים, and the "next" of lessons and units. A new lesson in such a course is added there too; a test tells when one is missing. Without `year`, "next" goes topic after topic.

## How a page knows the course

A small script in the head (`src/lib/course-head.js`, tested in `tests/course-choice.test.ts`) sets `data-course` on `<html>` before anything is drawn. The first rule that fits wins:

1. The page belongs to a topic, or its address names one (`?topic=`, `?lesson=`, `?unit=`, `?set=`, `#topic`): the course of that topic. So a link from a search engine or a teacher always opens correctly. If the topic is in several courses, the student's own course is preferred.
2. `?course=<id>` in the address.
3. The course of this browser tab, then the saved choice (`bagrut572:course`).
4. Saved progress without a choice: the course it belongs to. Anyone who studied before courses existed gets 572.
5. Nothing is known: the home page asks "מה לומדים?", and other pages show 572.

An element with `data-for="572"` or `data-for="572 g10-4"` is shown only in those courses; for a topic use `forTopic(id)`. React components ask `useCourse()` in `src/lib/use-course.ts`.

## What the browser loads

A page must not import `data/exercises` or `data/triage` in a script or in a React component: that sends every topic to every student. While building it is fine.

- `/practice/` and `/mistakes/` get a short index of all exercises (`lib/exercise-index.ts`: id, place, level, title, number of parts). It is enough to filter, count and choose.
- The exercise itself comes from `loadTopic` (`data/exercises/load.ts`) when it is shown, through `components/practice/LazyExercise.tsx`.
- `/triage/` loads the questions of the chosen course with `data/triage-load.ts`.

A new topic needs nothing special: its files are found by their names.

## Class tests of a grade

`src/data/class-tests/` holds the tests on `/exam/` in grade 10: `index.ts` puts them in the order of the year with the lesson tests before each, `make.ts` has the short ways to write one. The structure is in `docs/grade10-plan.md`. A test is shown when every topic its parts link to is `ready`, so nothing has to be switched on. The simulator is `ExamRunner.tsx`; `ExamSimulator.tsx` (572) and `ClassTests.tsx` (grades) give it their rules and words, and each keeps its own saved exam and scores. Every answer is recomputed in `scripts/verify/g10-class-tests.py`; a new or changed question is checked there too.
