# Editing the content

GitHub is the content database. Lessons are MDX files, videos and resources are JSON files, exercises are TypeScript files. Every change is a commit to `main`, and the site stays static: there is no server, no database and no student account.

You can edit in three ways: the editor at `/admin/`, GitHub's own web editor, or a local checkout. All three end in the same files.

A commit on `main` starts CI (`bun run test`, then `bun run build`). Only when both pass is the site deployed. A mistake that breaks a test or the build therefore does not reach students; the site stays on the previous version until the mistake is fixed. A wrong number or a wrong sentence does reach them.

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

### What it edits

| In the editor | File |
|---|---|
| A topic, top level | Lesson overviews: `src/content/lessons/<topic>/<nn-slug>.mdx` |
| A topic, inside the folder of a lesson | Units: `src/content/lessons/<topic>/<lesson>/<nn-slug>.mdx` |
| סרטונים | `src/data/videos.json` |
| מבחנים ודפי עבודה | `src/data/resources.json` |

Exercises, guided lessons, mock exams, the formula page and `curriculum.ts` are code, and are not in the editor.

### Edit safely

- Write formulas as `$...$` inside text. A `$$` display formula goes on lines of its own. A formula that KaTeX cannot read is refused when you save.
- The menu "הוספה" inserts the blocks (definition, theorem, example, steps, mistake, exam tip, note, reveal) and a simulation chosen from a list. The needed `import` line is added for you. The import lines at the top appear as code: leave them.
- A simulation that has settings (`<GeometricSpiral client:visible initialN={6} ... />`) appears as code. You can edit its text; the settings are described in [sims.md](sims.md).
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

Then connect practice to it: exercises with `unit: '<lesson id>/<nn-slug>'` (below), and videos through the field "תתי־שיעורים". The new unit appears in that list after the next deploy. A guided lesson is optional: see [interactive.md](interactive.md).

### A lesson

1. Add its id, `<topic>/<nn-slug>`, to `lessons` of the topic in `src/data/curriculum.ts`. The position in the list is the order on the site.
2. In the same commit create `src/content/lessons/<topic>/<nn-slug>.mdx`, the short overview. A test fails if there is a file without an id in `curriculum.ts`.
3. Create the units in the folder `src/content/lessons/<topic>/<nn-slug>/`.

Do not rename ids: they are page addresses, and students' progress in their browsers is stored under them.

### A topic

1. `src/data/curriculum.ts`: add the id to `TopicId` and an entry to `TOPICS`.
2. `src/data/exercises/<topic>.ts`: default export of `Exercise[]`, and add it to `src/data/exercises/index.ts`.
3. `src/components/site/TopicFigure.astro`: add a drawing for the topic.
4. `src/data/formulas.ts`: add a formula group if the topic needs one.
5. Lessons and units as above. The topic page and the editor's collection appear by themselves.

### An exercise

Add an object to `src/data/exercises/<topic>.ts` (the larger topics are split into files in a folder beside it). `src/data/types.ts` documents every field.

- `id` is unique in the whole site. `lesson` and `unit` must exist. `level` is 1-4.
- `use: 'quiz'` puts it in the unit quiz: one part, and an answer that can be checked automatically (never `open`).
- Write LaTeX in `` String.raw`...` ``.
- Verify the numbers with a script in `scripts/verify/`, then run `bun run test`.

### A simulation

1. `src/components/sims/<Name>.tsx`, a React component with no required props.
2. `src/lib/plot/registry.ts`: its text for the simulations page.
3. `src/components/Sim.astro`: three lines, the import, the name in `known` and the tag. A test reminds you.
4. `src/cms/components.ts`: a Hebrew name in `SIM_LABELS`, for the editor's menu.

### A course

There is one course today, exam 572, and the code assumes it. See the next section.

## Growing to other subjects and grades

Nothing here is needed for 572, and none of it has been done. The order below keeps every existing id and address.

**In `curriculum.ts`**

- Add a level above topics: `Course { id, title, subject, grade, examCode?, chapters: { id, title }[], topics: Topic[] }` and `COURSES: Course[]`. The current `TOPICS` becomes the topics of the course `572`; keep `TOPICS`, `topicOf` and `ALL_LESSONS` as exports, so existing imports keep working.
- `TopicId` is a closed union, and `Record<TopicId, ...>` style code relies on it. Derive it from the data (`as const satisfies`), or use `string` with a test.
- `chapter: 'א' | 'ב' | null` describes the structure of exam 572. It becomes a chapter id of the course.
- `featured` depends on the course, not on the topic.
- Topic ids must be unique in the whole site. New courses should prefix them (`571-trigonometry`); the existing eight stay as they are, because they are in addresses, in exercise ids and in saved progress.

**Elsewhere**

- Addresses: keep `/lessons/...` and `/topics/...`, and add `/courses/<id>/` as the page that lists a course's topics. The home page becomes the list of courses, or stays the page of 572.
- `exam-info.ts`, `exam-map.ts`, `mock-exams.ts`, `formulas.ts` and `resources.json` describe one exam. Each needs a `course` field, or a file per course.
- The words "שאלון 572" are fixed in `src/layouts/Base.astro` and `src/pages/index.astro`.
- Progress keys in the browser start with `bagrut572:`. Keep them; ids are unique, so one store can serve all courses.
- `Answer` covers numbers, complex numbers, choice and open. Subjects without computation (history, literature) can use choice and open, but will probably need a short-text kind.
- In the editor, `src/cms/config.ts` creates a collection per topic. With many topics, group them by course with dividers.

A practical trigger is the second course. Doing this earlier adds a level that every page must carry for no benefit.

## Moving exercises into the editor (proposal)

Exercises stay in TypeScript for now. Many files build them with small helper functions, and `String.raw` keeps LaTeX readable. JSON would double every backslash, which makes hand editing and review harder.

If a person without a code editor needs to edit exercises:

1. Move one small topic first (`growth`). Generate one **YAML** file per exercise, `src/content/exercises/<topic>/<id>.yaml`, from the evaluated `Exercise` objects. YAML block text keeps LaTeX as it is.
2. Load them with an Astro content collection and a Zod schema that mirrors `Exercise`. Student code that imports `EXERCISES` runs in the browser, so also generate the array at build time behind the same export.
3. Prove it is the same data: deep-compare `EXERCISES` before and after, as was done for videos and resources, and run `scripts/verify`.
4. Add a collection to the editor, with a variable-type list for the four kinds of answer. Leave `figure` as code.
5. Move the other topics one at a time.

Keep generated drills (`exercises/drills`) in TypeScript.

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

### Updating it

The version is pinned, so it does not update by itself. After changing `@sveltia/cms` in `package.json`, run `bun install` and `bun run build`, start `bun run preview --port 4606`, and repeat the round trip:

```sh
uv run --with playwright python scripts/cms_roundtrip.py meta shots/cms-meta
uv run --with playwright python scripts/cms_roundtrip.py body shots/cms-body
node scripts/cms-compare.mjs shots/cms-body
```

The first command changes only the minutes of every lesson and requires the text to stay identical. The second types a marker into every text area. The third builds the site from the result and requires every lesson page to be the same apart from the marker. The browser works on a copy, so the repository is not touched.
