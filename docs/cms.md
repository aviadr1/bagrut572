# Editing the content

GitHub is the content database. Sveltia edits typed MDX, JSON and YAML in the repository. The student site and editor use the same files. Every change is a commit to `main`, and the site stays static: there is no server, no database and no student account.

You can edit in three ways: the editor at `/admin/`, GitHub's own web editor, or a local checkout. All three end in the same files.

A commit on `main` starts CI (`bun run test`, `bun run build`, `bun run check:links`). Only when all three pass is the site deployed. A mistake that breaks a test or the build therefore does not reach students; the site stays on the previous version until the mistake is fixed. A wrong number or a wrong sentence does reach them.

## The editor at /admin/

It is [Sveltia CMS](https://sveltiacms.app/) (open source, MIT), bundled from `node_modules` at the version in `package.json`. The page is `noindex`, no student page links to it, and its script loads only there.

### Sign in (once per browser)

Only the owner of the repository, or a collaborator with write access, can do this.

1. In GitHub open Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token.
2. Repository access: **Only select repositories**, and choose `bagrut572`.
3. Repository permissions: **Contents: Read and write**. Nothing else (GitHub adds Metadata: read by itself).
4. Set an expiry date, for example 90 days, and generate the token.
5. Open `/admin/`, choose "התחברות באמצעות אסימון גישה" and paste the token.

The token is kept in this browser's local storage and is sent only to GitHub. Anyone who can use that browser profile can use it, so do not sign in on a shared computer. Sign out from the account menu; delete the token in GitHub to revoke it. Never put it in the repository.

### Where to edit each item

| Material | Canonical files |
|---|---|
| Course order, chapters, annual plans, map | `src/data/syllabus/*.json` |
| Topic descriptions, ordered lessons and prerequisites | `src/data/topics/<topic>/topic.json` |
| Overviews and units | `src/content/lessons/<topic>/<lesson>.mdx` and `<lesson>/<unit>.mdx` |
| The real problem a lesson opens with (required, one question) | `story` in `src/content/lessons/<topic>/<lesson>.mdx` |
| Big ideas, formula derivations and sources | `src/content/{ideas,formulas}/**/*.mdx` |
| Questions, instructions, choices and table captions in idea activities | `src/data/moments/<topic>/*.json` |
| Worked interactive steps, diagrams and feedback | `src/data/guides/<topic>/<lesson>/<unit>.json` |
| Practice, quiz items, fixed drills, parts, answers, hints, solutions and figures | `src/data/exercises/banks/<topic>.json` |
| Formulas, motivation, printable sheets and technique recognition | `src/data/aids/<family>/<topic>.yaml` or `.json` |
| Simulation gallery and named lesson presets | `src/data/simulations/<renderer>.json` |
| Simulation tasks, questions and wording | `src/data/sim-copy/<renderer>.json` |
| YouTube URLs, timestamps and placements | `src/data/videos.json` (572) and `src/data/topics/<topic>/videos.json` |
| Exam facts, dates, papers, questions, full solutions, class tests, mocks, lesson materials and Ovad links | `src/data/exam-catalog/*.json` |
| External papers, worksheets and references | `src/data/resources.json` |
| Feedback and sharing destinations | `src/data/site-links.json` |

Edit a destination at its source. A resource used by a paper keeps its ID if the URL or title changes. A video can be assigned to several lessons and units. Paste the full YouTube URL, including the playlist if appropriate. Put the starting time in the URL or the seconds field. When both are present they must agree. The player and thumbnail use the ID parsed from that URL.

Edit citations in the source list. Markdown destinations also appear under קישורים בגוף הטקסט. Changing one of these updates occurrences of the same destination in this document. To change just one occurrence, edit it directly in the body. Do not change both at once.

### Edit safely

- Write formulas as `$...$` inside text. A `$$` display formula goes on lines of its own. A formula that KaTeX cannot read is refused when you save.
- The menu "הוספה" inserts the blocks (definition, theorem, example, steps, mistake, exam tip, note, reveal) and a simulation chosen from a list. The needed `import` line is added for you. The import lines at the top appear as code: leave them.
- Set a simulation's starting values, tasks and visible controls in its named preset. An empty selection normally uses the default. Use the separate hide field to hide every control. To change a single lesson using a shared preset, make a new preset and switch just that embed after publishing it.
- Some blocks appear as raw tags (`<Example title="...">` ... `</Example>`) instead of a form. The text inside is still editable. Keep both tags.
- Do not change "תיקיית האב" of an existing file. It moves the file and changes its address. CI stops a file that ends up outside a known lesson.
- "עריכה ב-Markdown" shows the exact source of the text.
- Two people can work at once on different files. For the same file, a later save can overwrite an earlier one, so agree who edits.

### Local mode

`bun run dev`, open `http://localhost:4321/admin/` in Chrome or Edge, choose "עבודה עם מאגר מקומי" and select the repository folder. No token is needed. The editor writes to your files, and you review and commit them yourself.

## Adding content

### A unit (תת־שיעור)

The rules for a good unit are in [AGENTS.md](../AGENTS.md), under "Units".

1. In the editor open the topic, open the **folder of the lesson**, and press the new-entry button. The form opens with a template: when to use, the idea, steps, examples, solution, mistake.
2. In the panel "מזהה בכתובת" type the file name: two digits, a dash and an English name, such as `05-middle-term`. The digits set the order of the units. The name becomes the address, so do not change it later.
3. Fill in title, summary, minutes (at most 8), level 1-4, technique and 1-2 goals. Save.

The lesson page lists the unit by itself; there is nothing to register. Without the editor: create `src/content/lessons/<lesson id>/<nn-slug>.mdx` with the same frontmatter as its neighbours.

Connect exercises with `unit: '<lesson id>/<nn-slug>'` (below), and videos through the field "תתי־שיעורים". The new unit appears in that list after the next deploy. Add its guided lesson in the same change set. See [interactive.md](interactive.md).

### A lesson

1. Add its id, `<topic>/<nn-slug>`, to `lessons` in `src/data/topics/<topic>/topic.json`. The position in the list is the order on the site.
2. In the same commit create `src/content/lessons/<topic>/<nn-slug>.mdx`, the short overview. A test fails if there is a file without an id in `topic.json`. Fill in `story`, the real problem the lesson opens with, as one question of at most 200 characters.
3. Create the units in the folder `src/content/lessons/<topic>/<nn-slug>/`.
4. Write its big idea, `src/content/ideas/<topic>/<nn-slug>.mdx`, and a motivation for each unit in `src/data/aids/motivation/<topic>.yaml`. The story, the idea and the motivations are required: tests fail without them, and the site is not deployed.

Do not rename ids: they are page addresses, and students' progress in their browsers is stored under them.

### A topic

The files, one by one, are in [courses.md](courses.md). The topic page and the editor's collections appear by themselves.

### An exercise

Choose תרגילים for the topic and select the unit. Set the level and use. Each part has a permanent zero-based slot used by saved progress. Append new parts without renumbering old ones. Select a numeric, complex, choice or open answer, then provide hints and a complete solution. A quiz requires one automatically checkable part. The bank stores exact numeric answers as decimal strings to preserve precision and signed zero. The student adapter converts them to numbers.

### A simulation or interactive activity

For a new renderer, implement the geometry and interactions in React, declare its supported options in `src/lib/plot/simulation-options.ts`, add the gallery and text files, and wire the static import and hydrated tag in `src/components/Sim.astro`. Insert with the editor's simulation block. A preset reference looks like `<Sim name="GrowthDecay" version="1" preset="GrowthDecay/model" />`.

For an idea activity, keep the title, instructions, question, answer labels, tables and authored cases in the moment record. Use the option IDs in the renderer. Keep template slots such as `{{value}}` in the text where the live value belongs. For a course, see [courses.md](courses.md).

### What stays in code and why

* Rendering and grading need executable behavior. React owns pointer events, geometry, accessibility, computation, numeric tolerances applied by checkers, and feedback selected from a live state. Guided records refer to unit-local math or drawing functions through typed keys. Fixed exercise data, including generated fixed drills, is editable.
* MDX preserves nested blocks, math, lists, tables, inline SVG and the exact location of a figure in a proof. The editor parses the ordered syntax tree. Imports and nonliteral expressions already used for drawings and computed examples have a reviewed inventory. Ordinary text, literal data and links remain editable. New behavior requires a code review. Run `node scripts/audit/mdx-guard.mjs` to inspect drift. Generate changes with `--write` only after reviewing the source, then review the inventory diff. Never regenerate it automatically during deployment.
* The browser creates privacy-enhanced player URLs, thumbnail addresses and encoded share payloads from CMS destinations. Hosting, authentication and route construction belong to the application. The original material at an external site remains at its source.

### Changes that span files

For a new lesson, a new renderer or a change of IDs, prepare one local commit with all dependent records, validate and build it, and then publish. An editor save is a commit. Sequential saves can leave intermediate revisions with missing relationships. Keep published IDs and filenames stable. Use a formula's stable ID on new derivations. The legacy proof references are retained for existing pages.

## Why Sveltia CMS

Compared in December 2026, from the current documentation of each project.

| | Sign-in on a static site | MDX with components | Hebrew and RTL |
|---|---|---|---|
| **Sveltia CMS** | GitHub token, straight from the browser | Yes, with math | Full interface |
| Keystatic | Needs a GitHub App, secrets and server routes; without a server it is local only | Yes | Not compared further |
| Decap CMS | GitHub sign-in needs an OAuth server | Needs a hand-written text pattern per component | Not compared further |

The alternative that needs nothing is GitHub's web editor. It works for every file here, including exercises, but without a preview.

## How the editor is wired

- `src/cms/config.ts`: collections, fields and the unit template. `src/cms/components.ts`: blocks and simulations. `src/pages/admin/index.astro`: the page.
- `src/cms/body.ts` runs on every save. It moves text that was typed right after a closing `$$` or a closing tag into its own paragraph, because MDX rejects it on the same line. It also checks the formulas.
- `src/data/validate.ts` checks the videos and resources when the site is built.
- Editing the text of a lesson also normalises its format: table rules become `| --- |`, and blank lines appear inside blocks. The page does not change. Editing only the title or the minutes leaves the text as it was.

### Verifying saves

Run `bun run test`, `bun run check`, `bun run build` and `bun run check:links`. Then run `uv run --with playwright --with pyyaml python scripts/cms_smoke.py` with Chrome installed. It edits disposable browser-local copies, compares the complete saved records, and exercises a student lesson. No GitHub credentials are used. For an inventory use `node scripts/audit/content-architecture.mjs`. Compare two built versions with `node scripts/audit/compare-site.mjs <old-dist> dist` and inspect every difference.

### Updating it

The version is pinned, so it does not update by itself. After changing `@sveltia/cms` in `package.json`, run `bun install` and `bun run build`, start `bun run preview --port 4606`, and repeat the round trip:

```sh
uv run --with playwright python scripts/cms_roundtrip.py meta shots/cms-meta
uv run --with playwright python scripts/cms_roundtrip.py body shots/cms-body
node scripts/cms-compare.mjs shots/cms-body
```

The first command changes only the minutes of every lesson and requires the text to stay identical. The second types a marker into every text area. The third builds the site from the result and requires every lesson page to be the same apart from the marker. The browser works on a copy, so the repository is not touched.
