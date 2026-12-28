# A typed content system for Lilmod

## Implementation status

The historical audit below was based on `bfcb39b`. The migration started from `e035036` and incorporates the grade 9 additions from `b7b8954`, the final comparison baseline. Use the [current editor guide](cms.md) for authoring paths and the [inventory](../scripts/audit/content-architecture.mjs) to measure the current tree. The earlier tables, paths, sample format and proposed migration sequence below describe the starting point.

* Git remains the single content store. Sveltia edits structured records and four kinds of MDX document. Typed parsers feed the existing Astro and React views. Course order, prerequisite edges, topics, exams, teaching aids, exercises, guided steps, activities, simulation presets and external resources each have an owning collection.
* The migration covered 725 MDX files, 5,032 exercises, 448 guided lessons, 225 interactive activities, 51 gallery simulations, 165 lesson embeds and 1,680 video records. External lesson links are projected into editable fields from the Markdown tree, so the destination has only one stored copy. Paper and solution links use stable references where the same resource serves multiple roles.
* MDX remains the storage format for nested authored prose. Ordered nodes, formulas, block position, SVG and figures survive a metadata save. The [guard](../src/cms/mdx-guard.ts) checks imports and expressions without evaluating them. The [inventory](../src/cms/mdx-permissions.ts) identifies the approved behavior by its AST and bindings. Each permission is scoped to its expression context and can be reused there across pages. The editor cannot grant new permissions. An exact drawing or computation that requires code changes still needs review in Git.
* 101 guides require only data. The other 347 use unit-specific typed functions for drawing, numerical feedback or checking a student's actions. React and Astro own keyboard, pointer and touch handling, grading, generated labels tied to geometry, saved progress and renderer dispatch. This preserves live calculations and avoids placing executable source in new form fields.
* To compare student output, run `node scripts/audit/compare-site.mjs <baseline-dist> dist --allow-added-overview-videos`. The optional flag reports extra overview video cards separately while retaining the old cards and their links. The migration restored 12 explicit assignments on ten overviews. The comparison normalizes generated identifiers, whitespace, asset hashes and absent optional properties. It excludes the editor, styles and scripts. See [the local browser test](../scripts/cms_smoke.py) for editor saves and a student interaction path. These checks do not establish the availability of third-party sites or exercise every possible drag, answer or mobile layout.
* Editorial follow-up remains separate. Three units have no assigned video, seven have fewer worked examples than recommended and one grade 9 ending lacks a level-four exercise. There is overlap across those groups. Run `node scripts/audit/units.mjs --report-only` to see the ten distinct units. Existing content was retained.

## Original audit, 28 December 2026

## Decision

Keep Git as the content store, Astro as the publisher, React for interactive work and Sveltia as the first editor. Make the **published content model** independent of the editor. Every teaching decision should have an addressable field, an owner, a preview and a validation path. Code owns how a diagram is drawn, how a drag works and how an answer is checked. Authors own the diagram's placement and meaning, the task, the answer and all feedback.

Start by proving **one complete unit** through editing, publishing, learning and resuming. Start with [the growth model](../src/content/lessons/growth/01-models/01-model.mdx), then exercise the difficult cases below before converting whole topics. A directory reshuffle would leave the important problems intact.

## Evidence and scope

Run from the repository root using Node and the existing Bun install.

```sh
node scripts/audit/content-architecture.mjs --yaml
node scripts/audit/content-architecture.mjs --details --yaml
```

The [audit](../scripts/audit/content-architecture.mjs) reads actual Vite exports, including globs and helper-built objects, parses MDX with math enabled, inspects the generated CMS config and walks nested functions. It only prints JSON. The detailed mode lists affected identifiers, including zero-based guided step positions. The picker and lesson suppression checks reproduce the current source rules. Replace those checks with calls to shared selectors when the rules move. The YAML option uses the installed serializer in memory. It measures data fidelity. A browser save is a separate test.

Grade 9 was present as local work and then committed separately as `ba33ebe` during this audit. All counts below cover 572 and grade 10 unless explicitly marked. Course membership is many-to-many, so future shared topics should be counted once for site totals. Grade 9 was included in the verification runs and kept separate in the inventory.

| Content | 572 | Grade 10 | Grade 9 branch | Editor today |
|---|---:|---:|---:|---|
| Topics / lessons / units | 8 / 34 / 208 | 10 / 45 / 201 | 5 / 11 / 39 | Lesson and unit metadata plus MDX. No curriculum structure |
| Idea essays / formula explanations | 42 / 68 | 55 / 6 | 0 / 0 | No collection for either |
| Formula entries / technique-choice questions | 100 / 36 | 107 / 107 | 43 / 39 | TypeScript |
| Practice / quiz exercises | 1,985 / 781 | 1,160 / 815 | 156 / 117 | TypeScript |
| Parts / figure placements in exercises | 3,832 / 219 | 3,033 / 471 | 351 / 14 | TypeScript |
| Guided lessons / steps | 208 / 1,686 | 201 / 1,374 | 39 / 234 | TypeScript with callbacks |
| Gallery simulations / selectable in CMS | 20 / 20 | 30 / 0 | 0 / 0 | Insert by name only |
| Video records / unit assignments | 719 / 793 | 870 / 1,047 | 91 / 91 | JSON forms missing start time |

The 79 lessons all have 3–8 units. Each of the 409 units has a guided lesson, at least four practice exercises and 3–5 quiz items. All three emphasis topics meet six practice items per unit. Every video unit reference resolves. Keep these properties. A heading count cannot tell whether a student understands an explanation.

## What could break, in order of impact

### 1. An editor can change the lesson by changing its representation

- [Collections](../src/content.config.ts) validate metadata. [The form](../src/cms/config.ts) gives an overview and a unit the same fields and default body. The form can create a 30-minute unit with no technique. The [ready-topic test](../tests/courses.test.ts) enumerates units from exercises, so a new MDX unit with zero exercises can escape that particular test. [The older audit](../scripts/audit/units.mjs) checks `t.featured`, absent from [Topic](../src/data/topics/types.ts). Drive checks from the actual unit catalog and an explicit course policy.
- 457 of 488 overview and unit documents use at least one capitalized component outside the eight lesson blocks and generic Sim. 37 documents have named exports. [The submarine example](../src/content/lessons/g10-derivative/05-derivative-graph.mdx) computes curves inside MDX. Component names alone also conflate [math-aware formula headings](../src/components/formulas/Mistake.astro) and [plain lesson headings](../src/components/lesson/Block.astro). Resolve imports and preserve title rendering.
- Twelve complex-sequence documents import [a local figure component](../src/content/lessons/complex-sequences/_Terms.astro) that imports its drawing function from the exercise bank. Move the shared geometry into a renderer before retiring the TypeScript bank. Keep the polar parameters, term count and caption editable. The [numerical verifier](../scripts/verify/_exercises.py) also imports the bank by path.
- Of 144 direct simulation embeds in lessons and units, 136 have attributes beyond hydration. [The admin picker](../src/pages/admin/index.astro) scans top-level TSX files. [The gallery](../src/lib/plot/registry.ts) also includes topic folders. [The insert form](../src/cms/components.ts) cannot specify settings. A name-only replacement of [the infinite sum](../src/content/lessons/complex-sequences/02-sums/03-infinite-sum.mdx) would discard its polar ratio and term count. An explicit empty control list means hide all, while an omitted list allows defaults. Test this against the CMS setting that omits empty optional values.
- Ideas and proofs add **243 hydrated component instances**. There are 224 topic-specific React files for idea interactions alone. [TreeShadow](../src/components/ideas/g10-trig/TreeShadow.tsx) combines guesses, movement and a table that remembers visited positions. [Reply data](../src/components/ideas/g10-trig/topic.story.ts) lives in another module. Counting gallery entries misses this whole class of work.
- [The save hook](../src/pages/admin/index.astro) checks top-level strings. Nested goals, response branches and diagrams need traversal by field type. [The existing editor round trip](../scripts/cms_roundtrip.py) edits lesson MDX, and [the comparison](../scripts/cms-compare.mjs) checks built lesson HTML. Neither proves a configured interaction still responds or that a nested YAML form preserves precision.

### 2. A plain export loses behavior and can move saved work

[Guided steps](../src/data/interactive/types.ts) contain functions in **340 of 409 guides**. Of 3,060 steps, 2,581 have no callbacks. The other 479 include 371 manipulation steps plus 108 predictions, choices, matches and other steps with functions inside diagrams. Checking only the step kind misses those 108. The audit records paths through reveal figures, pairs, curves, drag transforms, formatting, drawing, readouts, goals and near misses.

[Practice results](../src/lib/progress.ts) use exercise ID and part index. [Guided progress](../src/lib/interactive-progress.ts) stores the cursor and notes by position. [Exam state](../src/components/practice/examState.ts) uses question number and part index, with raw option indices for choices. A perfectly valid reorder could silently give credit for a different answer. Freeze current IDs and ordering during import. Assign permanent child IDs, preserve an old-index map per published revision, translate existing state and exports on read, and keep old keys readable. Pin in-progress tests to their revision or retain their original ordering until completion. Never guess where an unmatched note belongs.

### 3. A valid edit can remove a link from a page

- [The page filter](../src/pages/lessons/[...id].astro) suppresses a lesson video if it has **any** unit assignment. Twelve declared lesson placements have assignments only in other lessons. For example, `VScLiINn4Jw` is listed for exam strategy and assigned to finding the ratio in spirals. It disappears from the strategy overview. Preserve the current output in the migration baseline, then fix the selector separately to suppress only if the same lesson already shows it in a unit, subject to an explicit overview placement.
- The 1,589 video IDs are unique. Twelve assets span topics. Cross-topic use is legitimate and only partly overlaps the suppressed placements. Two algebra videos, `PN5GifW9qls` and `SHqHPvOMNEI`, share a title in a single file. The CMS uses title as identifier. Use YouTube ID for identity. Eight videos use `start`, supported by [validation](../src/data/validate.ts) and [playback](../src/components/site/VideoCard.astro) but absent from the form. This is a save risk. The audit did not attempt a save.
- 43 units have more than eight videos, with 64 for quadrilaterals. [The unit view](../src/components/lesson/UnitView.astro) already features one and folds the rest. Keep all assignments. Preserve tie order because [time estimates](../src/lib/unit-time.ts) use the first video and its start time. The three units with no video assignment are infinite complex sums, derived complex sequences and distance by volume. Review for a genuine match. Do not fill them by keyword alone.
- There are 187 [lesson resource placements](../src/data/melumad.ts) for 136 unique URLs, plus 188 resource rows. Twenty-seven distinct question solution YouTube IDs also occur as teaching videos. Separate asset identity from each use, retaining playlist context, access conditions, rationale and direct links.
- [Resource tables](../src/pages/resources.astro) parse Hebrew titles and pair answers by exact title. [Formula explanations](../src/components/formulas/pages.ts) join by title and course. Formula titles happen to be unique today. Both joins make copy editing a data operation. [Exam display](../src/pages/exam.astro) splits exclusions on punctuation after an `as never` cast. [Exam timing](../src/components/practice/examState.ts) derives duration from the winter time slot. [The plan](../src/components/study/StudyPlan.tsx) separately stores chapters, question coverage and time. Give facts explicit fields and make prose a presentation of them.
- [Exam map](../src/data/exam-map.ts) and [question details](../src/data/exam-questions.ts) agree on all 170 question IDs after normalization and on all primary topics. They repeat sitting identity, numbering and classification. **Skills, summaries and per-part techniques carry different information.** Keep all three. [The join](../src/lib/bagrut-links.ts) reconstructs a key from the PDF URL and converts `-3` to `-q3`. Use the public ID and keep the other as an alias. Preserve 46 resource papers even though only 34 sittings are mapped. Some later 582 papers share questions with 572 and some official answer files use a different paper number.

### 4. Editorial gaps need a separate queue

Eighteen units lack the optional [why paragraph](../src/components/ideas/Why.astro), all in complex equations, complex loci and complex-sequence strategy. Read the opening before adding more copy. [One grade 10 unit](../src/content/lessons/g10-derivative/05-derivative-graph/03-combined.mdx) has three goals. Two grade 9 files have unquoted commas inside flow lists, splitting Hebrew phrases. Preserve the intended wording when repairing them. Store one goal per list item. Seven of the 170 mapped questions have full original solutions. The other 163 are a writing backlog. The 160 direct Ovad video links and 10 playlist fallbacks remain independent of that status.

## Target architecture

### One source for each fact

Use versioned, strict runtime schemas in a shared module usable by Node, the editor and Astro. Infer TypeScript types. Map each discriminant and field to Hebrew labels, hints, pickers, validation and a preview. Keep refinements in the schema where possible. Use graph checks for relationships such as a quiz belonging to an existing unit. Compile one resolved snapshot per build into student pages, indexes and lazy modules. Generated views are read-only.

| Authority | Owned fields | Derived or referenced |
|---|---|---|
| Course and syllabus edition | Groups with roles including foundation, ordered topic references, year blocks, focus, exam policy and sources | Topic membership, eligibility, section names, planning defaults |
| Topic | Stable ID, title, short label, blurb, status, ordered lessons, visual reference, printable extras | Course context comes from membership. Keep [map relationships](../src/pages/map.astro) distinct from [prerequisites](../src/data/lesson-needs.ts) |
| Lesson | Stable ID, overview, prerequisites, ordered unit IDs | Parent from topic membership. Year order is a separate course path |
| Unit | Stable ID, technique, level, role including synthesis, goals, reading minutes, summary, optional motivation and ordered body | Parent, topic, neighbors, full time and available activities from joins |
| Essay and formula explanation | Target ID, title, question, sources, ordered body, formula references and teaching unit where relevant | Stable formula ID replaces title lookup. Formula owns TeX, note, aliases, official status by edition and application link |
| Exercise | Immutable ID, unit, order, practice or quiz, level, stem, figures, ordered parts, optional source exercise | Lesson and topic from unit. Preserve [drill chains](../src/data/exercises/drills/kit.ts) and quick-practice eligibility |
| Guided lesson | Unit, minutes, objective, ordered typed steps, takeaways | Player loads by unit. Use the same answer and feedback primitives where equivalent |
| Technique choice and sheets | Cue, options, correct option ID, explanation, unit. Sheet rows and pitfalls are printable editorial text | Generate sheet formula list and links. Keep separate from graded exercises |
| Media and external resources | Provider plus provider ID or stable resource ID, original URL, title, channel, language, duration, attribution, access and verification | Per placement store target, role, order, why, start, playlist and original deep link. Generate reverse indexes, preserve direct YouTube links |
| Official sitting and question | Paper code, year, session, source URLs, aliases, number, skill tags, level, scope, summary, per-part technique and unit references | Question page and answer page are separate references. Derive map, weights, lesson lists and fallback labels |
| Worked solution | Question reference, setup, ordered parts with prompts, diagrams, explanation, math, reason, final answer and pitfalls | Distinguish original, provider walkthrough, final answers, video and sitting playlist. Keep several when available |
| Authored exam and class test | Stable question and part IDs, content or pinned exercise revision, chapters, points, choices, review targets and timing overrides | Share exercise parts. Preserve fractional points. External mocks instead hold original descriptions and source links |

Use a small file per independently edited item. A unit folder groups its document, guided activity and exercises by stable ID. A lesson owns its ordered list of units. Store global assets once and group placements by target so editing a lesson never rewrites a 700-video catalog. Keep parentage in one place and check storage paths against it. Generate file indexes for Node and lazy Vite imports from the same catalog. Retain the public exports until their consumers use the new loader. This replaces the manual 572 lists, `COURSES[0]` special case, and parallel topic globs together.

Use YAML for structured records, with quoted strings where needed. Large prose sections can use Markdown with math in typed fields. The source files remain reviewable in Git. Keep the current parser while migrating. The admin editor currently writes straight to `main`, and [CI](../.github/workflows/ci.yml) runs tests, build and link checks without `astro check`. A failed build protects the live deployment but can still leave the authoring branch broken. Test the installed Sveltia variable-type list and object fields with `typeKey: kind` on a local copy. If it loses precision, cannot preserve explicit empties, or makes nested editing impractical, build a focused editor for that record using the same schema and Git backend. No second writable format. A database is worth revisiting only for requirements such as simultaneous editing of the same record.

### Preserve how a lesson teaches

Use an ordered document tree. Encode headings with stable anchors, paragraphs, inline and display math, emphasis, links, lists, tables, definitions, theorems, steps, worked examples, common mistakes, advice, reveals, pictures, story interactions and simulations. Allow nested regions such as a diagram inside a reveal. Keep ordered children and separate math from surrounding RTL prose. Give block titles an explicit plain or math-capable format. A reference points to a registered component and its version. No imports, executable strings or unvalidated props in new author content.

Provide **different starting forms** for an overview, one technique, an essay and a derivation. The editor should prompt the author to set a scene, show it, explain the idea, demonstrate the method, check it and explain why a plausible error occurs. Use [the writing guide](explaining.md) for human review. Allow headings in the author's words and omit a failed approach where none is natural. Validate meaningful constraints like visible core reasoning, required figure descriptions and reveal boundaries where structurally knowable. Ask a reviewer whether the question is fair and the visual actually explains it. A filled field cannot answer those questions.

In [the river lesson](../src/content/lessons/g10-geometry/02-midsegment.mdx), preserve the scene, rope, tree, poles, three sightlines, path and final alignment in that order with prose between them. Keep one shared coordinate model. The author edits captions, directional labels, alternative descriptions and instructions. The renderer derives geometry and right-angle markers. Editing a length should update the affected drawing and calculation together, or leave the length fixed as a declared constraint until that relationship is implemented.

### Example of the proposed author format

Two distinct records from the same growth unit, abbreviated. The first is a reading embed. The second is a graded task from the [guided lesson](../src/data/interactive/growth/01-models/01-model.ts). The proposed behavior keys identify reviewed implementations.

```yaml
kind: simulation
component: GrowthDecay
version: 1
props:
  show: model
  initialM: 40
  initialRate: 10
---
kind: manipulate
id: match-measurements
title: מתאימים מודל למדידות
widget:
  behavior: exponential-fit
  version: 1
  params:
    - { id: a, label: "$f(0)$", min: 1, max: 8, step: 1, init: 6 }
    - { id: q, label: "$q$", min: 0.5, max: 3, step: 0.5, init: 1 }
goal:
  all: [{ param: a, eq: 3 }, { param: q, eq: 2 }]
solution: { a: 3, q: 2 }
near:
  - when: { param: a, eq: 3 }
    say: 'נקודת ההתחלה מדויקת. עכשיו $q$: פי כמה גדלה הכמות מנקודה לנקודה?'
```

The full task also needs its introduction, drawing data, remaining ordered near misses, hint ladder, smaller question and success message. Check success before near misses. Use simple comparisons, bounds, tolerances and conjunctions for common rules. Use the existing [curve parser](../src/lib/figure.ts) only for compatible expressions. Preserve angle conventions and units. Avoid inventing a general programming language inside YAML.

## Exceptions and their limits

| What stays outside author data | Why | What still belongs in the CMS |
|---|---|---|
| React and Astro implementations, SVG paths, numerical algorithms, projection, gesture constraints and animation | They compute state, geometry and accessible input behavior. Executing author code would make content edits code deployments | Component choice, state presets, permitted ranges, axes, labels, alt text, captions, prompts, tasks, visible controls and readout selection |
| A specific mathematical callback that exceeds the supported expression grammar | A tested implementation can preserve discontinuities, drag inverses or stateful behavior that a simplified rule would change | Named versioned reference, typed inputs, solution witnesses, ordered feedback and all human wording. Never exempt an entire guide |
| Answer parser, grading, shuffle, timing and scheduler engines, browser storage and recovery | They enforce shared behavior and own private student state | Expected value, exact display, tolerance, choice IDs, scoring policy, duration, review links, schedule, sources and syllabus edition |
| Independent verification programs and genuine generators | A second computation can detect a wrong answer. A generator may produce an open-ended family | Author parameters, constraints and explanations. Fixed drills and helper-expanded examples are ordinary records |
| Third-party originals under the [project's link policy](content-permissions.md) | The project publishes links and its own descriptions for these materials | Source, deep link, access, credit, allowed use, checking method and original summary. Preserve manual-only checks for GuyAI |
| Temporary legacy document adapter | An unconverted import, expression or custom drawing may be essential to the page | List every affected ID, original revision, owner, reason, preview fixture and exit test. Preserve the old renderer until replacement passes. No new opaque blocks |

A permanent exception requires a named behavior, a reason the typed primitives cannot express it faithfully, typed inputs and output, an owner, a fixture and tests for its reachable states. Review repeated exceptions for a reusable primitive. Schema complexity, LaTeX escaping, helper syntax, a large file count, a unique illustration and missing editor widgets are not reasons to exempt instructional material.

## Migration and acceptance

1. **Freeze evidence.** Capture the source revision, activities available in each unit, order, existing URLs and anchors, asset URLs, published HTML, open/closed reveal states, math source, visible text, figures and representative saved progress. Record known gaps. Start from the chosen commit in a clean checkout. Never use a stale generated report as a baseline.
2. **Make editing safe.** Split the templates, add the start field, enumerate simulations from the registry, disambiguate same-title videos, surface missing linked data and check all nested math. Use an unpublished draft state for incomplete records. Validate a full proposed revision before publication, check the source revision on save and show conflicts rather than overwriting someone else's changes. Build previews with the student renderer. Save a recoverable draft on failure. Keep the last good publication.
3. **Prove the growth unit.** Read the evaluated data once. Export in memory, then shadow-read the proposed records using strict schemas. Compare old and new values, order and rendered behavior. Switch one ownership boundary at a time. Exactly one side accepts edits. Keep a rollback commit and a way to replay edits made after cutover. Remove the old source after parity. Never maintain two editable copies.
4. **Port predictable data.** Curriculum and IDs, video assets and placements, links, formulas, motivation, sheets, technique questions, exercises, exams and solutions. Replace text joins before allowing free renames. Preserve the 572 and grade layouts as input adapters only. Update numerical verification scripts that read TS source to read the normalized records without losing independent expected results.
5. **Port documents and interactions.** Parse the MDX tree, resolve imports, automatically convert recognized literals and blocks, and record the exact location of unsupported expressions. Use reviewed adapters for computed scenes. Convert data-only steps first, then callbacks by family. Keep static figures static, hydrate only used islands and preserve lazy topic, guided and triage loads. Generate Astro's static dispatch and editor options from one registry.
6. **Retire the old paths.** Require every public record to have an editor path or a documented exception. Remove retired registries, duplicated readers and stale templates only after checking all callers, including print, planning, timing, search, verification and author docs. Fix the 12 suppressed placements in a separate reviewed change so it is clear which output changed on purpose.

### What has to pass before a switch

- **Data.** Match all IDs, edge targets, order, deep links including page, playlist and time, display math, unrounded values, tolerances, hints, figures and solution visibility. Verify every record in both directions. Run the existing answer and numerical checks. Keep every choice paired to its figure and use stable option IDs. Explicitly test zero, false, empty lists and missing fields.
- **Editor.** Open, save unchanged, edit one nested field, reorder, undo, re-open and compare. Try a duplicate title, invalid reference, malformed formula, stale concurrent edit and unsupported legacy component. Keep the original and show a repair path. Test adding an entire unit with prerequisites, practice, quiz, media and guided content before its first publication.
- **Presentation.** Compare normalized DOM, headings, anchors, KaTeX, visual snapshots on phones and desktop, RTL/LTR boundaries, captions, print and no-JS reading. Exercise the river, configured complex sum, algebra title collision, the 64-video unit, a 3D drawing, a formula proof and a multi-part exam. Preserve asset identity even if build hashes change.
- **Behavior.** Replay keyboard, pointer and touch actions, prediction feedback, drag boundaries, reset, near misses, success, hint ladders, answer checking, score and resume. For [the trigonometry guide](../src/data/interactive/g10-trig/01-ratios/01-why-fixed.ts), 8 must give the near-miss reply and 9 must solve it. Test a function-backed non-manipulation step too. Compare lazy-load boundaries and full ordered exercise data, beyond the sorted ID check in [exercise-index tests](../tests/exercise-index.test.ts).
- **Publication.** Run type checking, tests, build and link checks, then compare the published route set and all incoming references. Add these preservation checks to CI as each family migrates. A missing external service should flag a link for review and retain its last known metadata.

## What was demonstrated

The in-memory YAML test preserved all 4,741 evaluated exercises, all 223 mapped and other questions, 7 original mocks, 12 class tests, 23 linked mocks and 7 full solutions after omitting undefined object properties. The 273 additional grade 9 exercises passed as well. No functions occurred in evaluated exercise data. JSON changed 10 exercise records even after optional fields were normalized because it loses signed zero. This is a strict fidelity difference, with no demonstrated scoring failure.

The working tree passed 11,774 tests in 131 files. Astro check reported zero errors, zero warnings and 41 hints. The audit did not run a browser save, verify external destinations, regrade the maths, test a migrated site or deploy anything. The proposed schema, editor and release checks are a plan. The first implementation milestone is a real editor round trip and student replay of the growth unit.
