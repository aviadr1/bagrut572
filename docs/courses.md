# Courses and topics

A student of "ללמוד" chooses a course. The current courses are paper 572, grade 10 (4 units) and grade 9 (group A). Each course groups topics. A topic holds lessons, and each lesson holds units. See [CMS authoring](cms.md) for the editor workflow.

| What to change | Authored record |
|---|---|
| Course order and default | `src/data/syllabus/order.json` |
| Name, kind, groups, reading order, exam type and formula sheet | `src/data/syllabus/<course>.json` |
| Title, blurb, ordered lesson IDs, prerequisites and `ready` | `src/data/topics/<topic>/topic.json` |
| Topic placement and connections in the 572 map | `src/data/syllabus/map.json` |
| Which course a page shows, and what is remembered | `src/lib/course-head.js` |

- With `ready: false`, topic pages are built for review at their direct addresses. They say `noindex` and nothing links to them. A course appears on the home page once one of its topics is ready, and shows only the ready ones.
- `src/data/curriculum.ts` exports `TOPICS` for student-facing lists and `ALL_TOPICS` for lookups and checks. Use the helpers in `src/data/courses.ts` on a page that follows the student's course.
- Preview drafts with `PUBLIC_DRAFTS=1 bun run dev`. In PowerShell use `$env:PUBLIC_DRAFTS=1` before `bun run dev`.
- IDs identify page addresses and saved progress. Never rename one. Keep the order of previously published questions, answers, parts and guided steps intact.

## Write one topic

Use a registered topic such as `g10-algebra`. See [the grade 10 plan](grade10-plan.md), [how to explain](explaining.md) and the unit requirements in [AGENTS.md](../AGENTS.md). Coordinate any changes to files shared with other topics. Keep a new topic at `ready: false` while writing it.

1. **Lesson map.** In `src/data/topics/<topic>/topic.json`, add a lesson object to `lessons` in reading order, for example `{ "id": "g10-algebra/01-factoring" }`. Add direct prerequisite lesson IDs in `needs` when applicable. Keep the course's `year` list in sync.
2. **Overview.** Commit `src/content/lessons/<topic>/01-name.mdx` together with its lesson ID. The `story` field is required: the real problem the lesson opens with, in one question. Aim for fewer than 120 words. The page appends its unit list automatically.
3. **Units.** Write one MDX file per technique at `src/content/lessons/<topic>/01-name/01-unit.mdx`. Include `title`, `summary`, `minutes`, `level`, `technique` and `goals` in frontmatter. See `src/content/lessons/sequences/01-basics/`. Build from simple cases to a final unit that combines techniques.
4. **Practice and quizzes.** Edit the ordered array in `src/data/exercises/banks/<topic>.json`. Each record has a stable ID, full unit ID, level, title and ordered parts. The unit determines topic and lesson. Use `use: "quiz"` for short, single-part, automatically graded questions. Keep fixed drill IDs and their `from` references. Preserve zero-based part slots and option positions because students save answers by position. The [schema](../src/data/exercises/schema.ts) describes the answer variants, hints, solution steps and question, option and solution figures. Keep numeric answer values and planar point coordinates as decimal strings so precision and signed zero survive a save.
5. **Guided lesson.** Write one `src/data/guides/<topic>/01-name/01-unit.json` per unit. Set `unit` to the full ID and preserve one-based step slots. See [the schema](../src/data/interactive/schema.ts) and [guided lessons](interactive.md). Only an interaction that needs executable behavior also needs a TypeScript adapter in `src/data/interactive/<unit id>.ts`. Its named callbacks handle drawing and math that depend on student input.
6. **Ideas.** Write `src/content/ideas/<topic>.mdx` and `src/content/ideas/<topic>/01-name.mdx`. Components go in `src/components/ideas/<topic>/`. Every lesson piece needs a `<Try>` and a `<Ponder>`. See [interactive ideas](ideas-interactive.md).
7. **Study aids.** In `src/data/aids/` edit `formulas/<topic>.yaml`, `motivation/<topic>.yaml`, `sheets/<topic>.yaml` and `triage/<topic>.json`. Keep the IDs and order of groups, questions and answer options stable. The main formula group uses the topic ID and other group IDs start with it. Each formula title appears once per course. Its `link` points to a lesson or unit. Include a motivation per unit (required), questions about choosing a technique and the table and mistakes for the printable summary. Optional formula proofs live in `src/content/formulas/<slug>.mdx`.
8. **External resources.** Edit video IDs and placements in `src/data/topics/<topic>/videos.json` for grade topics and `src/data/videos.json` for 572. Check them with `node scripts/verify/videos.mjs`. Use `src/data/resources.json` for worksheets, books and resource links. Exam and lesson assets, their URLs and lesson references live in `src/data/exam-catalog/`. Course records own their formula sheet URLs. The feedback and share destinations live in `src/data/site-links.json`.
9. **Simulations.** Embed an existing activity with `<Sim name="GrowthDecay" version="1" preset="GrowthDecay/model" />`. Its text and named settings are in `src/data/simulations/GrowthDecay.json`. A new renderer requires a unique name, a component in `src/components/sims/` or its topic directory, options in `src/lib/plot/simulation-options.ts`, a corresponding simulation record and a static import and branch in `src/components/Sim.astro`.
10. **Numerical verification.** Recompute every numeric answer in `scripts/verify/<topic>.py` or an equivalent Node script. `Checker('<topic>')` in `scripts/verify/_exercises.py` loads the published records for comparison. Keep independent computations for fixed drills in `scripts/verify/drills/`. Add topic-specific tests to `tests/topics/<topic>.test.ts`.

Run `bun run check`, `bun run test`, `bun run build` and `bun run check:links`. Review the draft pages before publishing. Set `ready: true` in the topic's `topic.json` once the material is ready. [Course tests](../tests/courses.test.ts) enumerate actual MDX files. Every lesson needs 3–8 units. Each unit needs a guide, at least four practice exercises (six for sequences, complex numbers and their combination) and 3–5 quiz items. The [unit policy](../src/data/exercises/policy.ts) and reporting script `node scripts/audit/units.mjs` use the same practice and quiz requirements.

## Register a new topic

New IDs start with the course, for example `g10-...` or `571-...`. Keep these shared changes together.

1. Add `src/data/topics/<topic>/topic.json` with the first lesson and register its static import and key in `topicFiles` in `src/data/syllabus/files.ts`. The schema derives `TopicId` from those keys.
2. Add the topic ID to a course group in `src/data/syllabus/<course>.json`. One topic can serve several courses. Add lessons to each applicable `year` list. For 572 check the topic map.
3. Create the exercise bank, unit documents, guides and study aids as above. Register a new grade video file in `src/data/videos.ts` so plain Node scripts load it too.
4. Add `--t-<topic>` and the corresponding `[data-topic]` rule in `src/styles/global.css`. Adjacent topics need clearly different colours. Add the topic's drawing in `src/components/site/TopicFigure.astro`.

## Add a course

1. Add `src/data/syllabus/<course>.json`, register its static import and key in `courseFiles` in `src/data/syllabus/files.ts`, then add the ID to `src/data/syllabus/order.json`. The schema derives `CourseId`. Set `kind` to `grade` or `paper`, put topics in groups and choose a card topic from those groups.
2. Use `exams: "class"` for school tests. A course can reuse existing topics.
3. `exams: "national"` requires dates, past papers, mock exams, a study plan and a topic map. The current implementation targets 572. Review `src/data/exam-catalog/`, `src/data/syllabus/map.json`, `StudyPlan.tsx`, `map.astro`, national links in `src/lib/site.ts` and the pages with `course="572"` before enabling another paper.

## The order of the year

The optional `year` field in `src/data/syllabus/<course>.json` lists lessons in blocks when topics are learned side by side. It determines the page `/year/<course>/`, the link from the home page and נושאים, and the next lesson and unit. Include every lesson of that course exactly once. Without `year`, reading proceeds topic by topic.

## How a page knows the course

A small script in the head (`src/lib/course-head.js`, tested in `tests/course-choice.test.ts`) sets `data-course` on `<html>` before anything is drawn. The first matching rule wins.

1. The page belongs to a topic, or its address names one (`?topic=`, `?lesson=`, `?unit=`, `?set=`, `#topic`). Use that topic’s course. So a link from a search engine or a teacher always opens correctly. If the topic is in several courses, the student's own course is preferred.
2. `?course=<id>` in the address.
3. The course of this browser tab, then the saved choice (`bagrut572:course`).
4. Saved progress without a choice selects its course. Progress from before courses existed uses the default course, currently 572.
5. If nothing is known, the home page asks "מה לומדים?" and other pages show the default course.

An element with `data-for="572"` or `data-for="572 g10-4"` is shown only in those courses; for a topic use `forTopic(id)`. React components ask `useCourse()` in `src/lib/use-course.ts`.

## What the browser loads

Import the complete exercise and triage indexes only when building the site. A client script or React component importing them sends every topic to every student.

- `/practice/` and `/mistakes/` get a short index from `src/lib/exercise-index.ts`. IDs, locations, levels, titles and part counts suffice to filter and choose questions.
- `src/components/practice/LazyExercise.tsx` requests one topic through `loadTopic` in `src/data/exercises/load.ts` when displaying an exercise.
- `/triage/` loads the chosen course's questions through `src/data/triage-load.ts`.
- `src/lib/interactive.ts` loads the selected guided record and any matching behavior adapter.

## Class tests of a grade

Edit tests in `src/data/exam-catalog/class-tests.json` and assign each test to exactly one ordered group in `src/data/exam-catalog/class-settings.json`. The settings also hold chapters, test formats and print instructions. Preserve question IDs and part slots. `src/data/class-tests/index.ts` validates the records and resolves group order. The structure follows [the grade 10 plan](grade10-plan.md). A test appears when every topic its parts link to is ready.

`ExamRunner.tsx` runs the simulation. `ExamSimulator.tsx` for 572 and `ClassTests.tsx` for grades supply their own rules and words, and each keeps its own saved exam and scores. Recompute every new or changed answer in `scripts/verify/g10-class-tests.py`.
