# Interactive idea pages

How to rebuild a page of `src/content/ideas`. The approved model is `exp-log/01-exponential`: open it live, then read its mdx, `src/components/ideas/exp-log/` and `tests/ideas-exp-log-01.test.ts`. Language and tone: `docs/explaining.md`. Drawing toolkit: `docs/sims.md`.

## The page

Two or three interactive moments. One is enough for a small idea or a topic opener, four is the maximum. Every moment keeps this order:

1. **Question.** One or two short sentences with a case the student can picture.
2. **Guess.** Two to four options. Each wrong option is a mistake a student really makes.
3. **Move.** Something to drag, split, step through or switch, which settles the guess.
4. **Words.** Only now name what was seen. Then the algebra, one step at a time, each with its reason ("כי").

- **Reply to the guess that was made:** repeat it, say what is right in it, then what the drawing showed. Never only "correct".
- **Show the number that matters live**, above all one that does not change. Let results collect in a table, with "?" for what was not tried.
- Say what is approximate, and show with numbers that it improves.
- **The text must work without the drawing:** repeat the key numbers in it. With JavaScript off the first state still shows.
- Do not give the answer in the text above the drawing, in its title or in its first state.
- End with "חזרה לבחינה" and one self-check in `<Try>` with `<Reveal>` (a topic opener needs only the self-check). The answer explains the likely mistakes. Lesson pages also keep one `<Ponder>`.
- Keep the opening question, the facts and the sources that support them. New facts need a source. No invented quotes.
- Guideline: ~300 to 820 Hebrew words (topic openers ~230 to 520) — treat these as guidelines, not hard rules; good writing always prevails. Replace old text and static pictures, do not pile on top of them. The time under the title is computed.

## The code

Components: `src/components/ideas/<topic>/<Name>.tsx`, one default export each, usable with no props. Numbers and replies: `src/components/ideas/<topic>/<page>.story.ts`, no React (`topic.story.ts` for an opener). In the mdx: `<Name client:visible />` on one line. Component names are unique across topics.

```tsx
import { Found, Guess, Live, Reply } from '../Story';
<Sim name="Name" title="for screen readers" ask="one line: what to do"
  stage={<><Guess ask="…" options={[['same', 'לא ישתנה'], ['up', 'יגדל']]} value={guess} onChange={setGuess} /><Plot …/></>}>
  <Controls><Slider …/></Controls>
  <Live items={[{ text: `גובה $${fmt(y)}$`, tone: C.b }, { text: `היחס $${fmt(k)}$`, strong: true }]} />
  <Reply {...reply(guess, reached)} />
  <Found caption="…" head={['גובה', 'יחס']} rows={[{ key: '4', cells: ['$4$', '$0.69$'], seen, now }]} />
</Sim>
```

- `const [guess, setGuess] = useState<MyGuess | ''>('')`. A reply function returns `Said`: `{ text, done }`. Three stages: no guess yet, guessed but not yet moved, `done`. `answer()` in `src/components/ideas/answer.ts` builds them, and `allReplies()` lists them for the test. `passed()` and `join()` in the same file remember the stops a slider went over (see `exp-log/02-logarithmic.story.ts`).
- Hold "has been there" in state (`useSeen` in `Story.tsx`), so that a reply does not disappear when the student moves on.
- Inside `Sim`, texts are Hebrew with `$math$`. A `Label` in the drawing is either Hebrew words or a formula, not a mix, and it stays off the curves.
- Every handle also has a slider or arrow keys. `usePlay` and `useGlide` already respect reduced motion. Colours only from `C`.
- `Found` keeps equal columns and switches to columns by content when a cell is too narrow. Still keep cells short: at 360 px three columns have about 95 px each.
- `=` at the start of a formula after Hebrew reads backwards. Write a colon, or put both sides in the formula.
- `Story.tsx`, `story.css` and this file have one owner. Ask for changes, do not edit.

## Checks

1. `tests/ideas-<topic>-<page>.test.ts`: the numbers, and `checkReplies` from `tests/ideas-story.ts` with **every** guess in every stage. `tests/ideas-moments.test.ts` finds new components by itself.
2. Numbers quoted in the text: add them to `scripts/verify/ideas.py` or compare them in the test.
3. `bun run check`, `bun run test`, `bun run build`, `bun run check:links`.
4. `uv run --with playwright python scripts/verify/ideas_drive.py <page>` presses everything at 390 and 360 px and reports overlaps, small text, overflow, cut table cells and errors. Run once more with `--light`. Use your own `--port` (both scripts take it). For many pages, run it in three or four parts at once.
5. **Look** at the pictures in `shots/ideas/moments`, and at the page at 1280 px with `ideas_shots.py`. Scripts do not see a label on a curve or a sentence that reads backwards. The "-b" picture is taken after every button was pressed, so it is often not the finished state: also finish each moment yourself and read the green reply.

One commit per page. Pull with rebase, never force push.
