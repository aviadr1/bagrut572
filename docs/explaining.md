# Explaining a technique

The standard for the text of a unit. Read three good units first: `sequences/01-basics/03-two-terms`, `sequences/01-basics/05-middle-term`, `complex/04-de-moivre/01-theorem`.

The reader missed the class. They are not stupid, they are lost. After the unit they should be able to **explain it to a friend, and rebuild the formula after forgetting it**. If the unit only lets them copy the example with other numbers, it has failed.

The essay in `src/content/ideas` gives context, history and theory of the whole lesson. The unit explains the technique itself. Link, do not repeat.

## The rule: as Richard Feynman would explain it to a teenager (user decision, 27.12.2026)

This comes before every other rule of style here. The user's words: explain things the way Feynman would explain them to a child of this age, with a lot of charm, practical, connected to the real world, deep, with some humour, visual and tangible, and **with enough information before moving on to puzzles. And the puzzles must be clear.**

1. **Start from a real thing**, one the student can see, hold, do or has met: a falling stone, a phone screen, a bus that is late. It must behave like the maths being taught, so that it carries the whole explanation and is not decoration. Real numbers, true facts.
2. **Tell first, ask later.** Before any question the student has everything needed to answer it: what the thing is, what the words mean, what the numbers are. Then a question with one clear meaning. Then an answer **with its reason**. Never a riddle whose point is understood only by someone who already knows.
3. **Say why it is so**, down to the bottom. "The stone speeds up, so it covers the last metres faster" is a reason. "The root grows slowly" is not.
4. **Show it**: a drawing, a table, something to drag, next to the sentence that needs it. Say what to look at.
5. **Only then the name and the symbol**, as a short way to write what was already understood.
6. **Charm and humour**: a light remark by a person who enjoys the subject, about life, at most one or two on a page, and the explanation is complete without it. Humour never replaces a step, and never makes fun of the student. Not a joke for its own sake.
7. **Connected sentences**: כי, לכן, למשל, אבל. Every step written. Ordinary words. A picture in words is welcome when it helps ("the curve bends, like a slide that gets flatter"), but it must be explained, not left as a clever line.
8. **Deep, not long.** One idea, followed to the end.

**The model:** `src/content/lessons/g10-roots/01-meet-root.mdx`.

### How a page opens (user decision, 27.12.2026)

Take the scene from wherever the mathematics was needed most: any era or people, such as Babylonian merchants, Arab scholars, crusaders, Leonardo da Vinci, Galileo, Newton, engineers or today's daily life. Choose what explains this material best, not the most famous name, and keep a scene that already does it (user decision, 29.12.2026).

The lesson's `story` field holds this problem as one question. It is what students see on every unit page, on the ideas page and at home, so it names the people and the difficulty, not the technique: "הצבא הרומי צריך לבנות גשר, ובגדה השנייה מחכה האויב. איך מודדים את רוחב הנהר בלי לחצות אותו?"

**Learn each opening from a great reference (user decision, 29.12.2026).** Before writing, find the best explanation of this idea that you can open, and learn how it presents it: what it shows first, where the surprise is, which wrong answer it takes seriously. Use the move in your own words and for our scene, and link the source of every fact. Moves that worked (the other lessons are in `docs/opening-references.md`):

| Opening | Reference | What we learned from it |
|---|---|---|
| `g9-probability/01` | [NRICH](https://nrich.maths.org/12153), [Cut the Knot](https://www.cut-the-knot.org/Probability/dAlembert.shtml) | Three answers argue, one of them a famous mathematician's mistake. The reader picks before reading on |
| `g9-graphs/02` | [Galileo, University of Virginia](https://galileoandeinstein.phys.virginia.edu/tns244.htm) | Show each motion alone beside the combined one, at equal time steps |
| `g9-geometry/02` | [A frame calibration](https://permies.com/t/34007/permaculture/Frame-Calibration) | Ask how we know that the tool is honest. Swapping the legs shows the symmetry |
| `g9-algebra/02` | [BetterExplained](https://betterexplained.com/articles/understanding-algebra-why-do-we-factor-equations/) | A product is a tent of sticks: remove one and all of it falls |
| `g9-geometry/03` | [Roberval balance](https://en.wikipedia.org/wiki/Roberval_balance) | A true puzzle that the shape alone answers |
| `g9-geometry/01` | [Science Museum Group](https://www.sciencemuseumgroup.org.uk/learning/resources/periscope/) | Follow the light mirror by mirror, then twist one and look again |
| `g9-algebra/01` | [MacTutor](https://mathshistory.st-andrews.ac.uk/HistTopics/Babylonian_mathematics/) | Put the ancient table in the reader's hands first, then ask what it cannot do |

1. **Set the scene.** Where are we, who needs what, and why. Never open with "ה..." about a thing the reader has not met. "רוצים לדעת מה רוחב האגם" fails: which lake? "נניח שאתם מודדי קרקע בצבא הרומי. הצבא הגיע לנהר וצריך לבנות עליו גשר" works.
2. **A drawing of the scene comes at once**, right after the opening sentences and before any solution. No letters or numbers in it that were not introduced.
3. **First the obvious way**, and it must really fail: an enemy on the other bank, a distance no tape can reach. The first version of the model measured a quiet lake from a boat, and the user said that the boat was the better idea. If the simple way is good enough, the problem does not need the maths: choose another problem.
4. **Then the mathematical way**, much easier to carry out. **Mathematics was invented to solve problems in the real world**, so look first for the real problem behind the idea (history only from a source you opened, a legend marked as a legend). Say how each step is really done: not "put the sticks in a line" but how one knows that they are in a line.
5. **Draw each solution on the same drawing**, the impractical one too, so that the reader sees the same place each time and only the new thing changes.

**The idea before the steps.** Before a method with several steps, say in two or three sentences what we are going to do and why it will answer the question. Then one step at a time: short heading, what to do, a drawing with only what this step adds. The model once said "choose a tree on the other bank and stay on our side", and the user asked what on earth that means: nobody had said what the tree is for.

Letters for points come when they are needed, in the solution. When a topic has no impractical way, do not invent one; 1, 2 and 5 hold always. The same goes for a unit and for an exercise with a story: first who and where, then the question.

**The model:** `src/content/lessons/g10-geometry/02-midsegment.mdx` with `RiverScene.astro`, one scene with a `step`.

**What went wrong before.** This was the opening of that lesson. It had passed a review, and the user called it strange and illogical:

> שאלה לפתיחה. גן ריבועי ששטחו $100$ מ״ר הוגדל לשטח של $400$ מ״ר. כמה מטרים נוספו לכל צלע? רק $10$. השטח גדל פי ארבעה, והצלע רק פי שניים, מ־$10$ ל־$20$. ומה הצלע של גן ששטחו $-100$? אין גן כזה. בשתי התשובות האלה נמצא כל השיעור. השורש גדל, אבל לאט. והוא מסרב לחלק מהמספרים, ולכן לפני כל דבר אחר שואלים מה מותר להכניס.

- It never says what it is about. Nobody said that going from area to side *is* the root.
- Steps are missing. Why is the side 10? Why does it matter?
- An absurd case instead of a reason. The reason is that a number times itself is never negative.
- A root that "refuses", and elsewhere a graph that "gets tired": a clever line in place of what happens to the numbers.
- Riddle, instant answer, punch line. It sounds clever and leaves the reader outside.

The opposite fault is a dry, correct text without a real thing, a picture or a smile. That is not the goal either.

Headings say what the section is about, and may be warm, but not a teaser that is understood only afterwards. A lesson overview is as long as clarity and interest need: **clear and interesting beats short** (user decision, 29.12.2026). Cut what adds neither.

**Test:** read it aloud to a teenager who does not know the topic. Can they say what it was about, why it is true, and where they would meet it? Did they want to hear the next sentence?

## Problem statements vs. solution recipes (user decision, 29.12.2026)

Problem statements and solution recipes serve opposite purposes and must have **clearly different styles**. Never write a problem statement like a recipe, and never write a recipe like a riddle.

### Problem statements (exercises, guided questions, interactive labs)

A problem statement describes a **situation and a target**, never a step-by-step procedure ("מתחילים ב...", "כופלים...", "עושים...").

1. **State the object and given facts first**, using the exact labels shown in the drawing.
   - Bad (recipe tone + end-loaded stop condition): *"מתחילים ב־3 וכופלים כל פעם באותו מספר מרוכב שאורכו 1. באיזו זווית צריך לסובב בכל צעד כדי להגיע אל −3 בצעד השני?"*
   - Good (problem statement): *"בציור מופיעים שלושת האיברים הראשונים של סדרה הנדסית מרוכבת, כשהאיבר הראשון הוא $a_1 = 3$ ואורך המנה הוא $|q| = 1$. כל מעבר מאיבר לאיבר מסובב את הנקודה סביב הראשית בזווית $\arg q$. כוונו את $\arg q$ כך שהאיבר השלישי $a_3$ יגיע אל $-3$."*
2. **Never bury a stopping condition or constraint at the end of a long sentence** (`בצעד השני`, `לכל $n$ חיובי`, `ברביע השני`). Put the count, domain, and named target up front.
3. **1-to-1 symbol lock:** every symbol on the graph, control, and readout must appear in the text with the exact same name. Never call the same object three different things (`הצעד השני`, `$a_3$`, `האיבר האחרון`).
4. **Anchor every control visually and show real readouts:** if a slider controls an angle, draw the rays and angle from the origin; display the mathematical quantities the student is reasoning about, not an internal grading proxy.
5. **Never silently hide valid solutions:** if an equation has multiple roots (such as $q^2 = -1 \implies \arg q = 90^\circ$ or $270^\circ$), either allow the control to reach all of them or state the domain restriction explicitly in the prompt.
6. **No decorative or off-topic labs:** if an interactive lab does not carry the technique of the unit, do not bolt it on. Always render the lab's own title below the unit heading so the unit goal never masquerades as the puzzle title.
7. **5-second cold-reader check:** reading only the prompt and drawing, can a student tell immediately what is given, what moves, when it stops, and what exact state counts as solved?

### Solution recipes (`<Steps>`, worked-example plans, exam checklists)

A solution recipe gives **direct instructions on how to solve a problem**:

1. **Always precede the recipe with the idea** (2–3 sentences explaining *why* this plan works before step 1).
2. **Use numbered, imperative action steps** ("1. קוראים את כל הסעיפים...", "2. ממירים את $a_1$ ואת $q$ לקוטבית...", "3. מציירים ארבעה איברים..."). Each step is one concrete, checkable action.
3. **Keep each step self-contained and verifiable** — say how the student knows they did it right (e.g., an edge-case check or plugging one term back in).

## Zero dashes in prose (user decision, 29.12.2026)

**Strictly forbidden in all prose across the entire site:** ASCII hyphen `-`, Hebrew maqaf `־`, en-dash `–`, and em-dash `—`. They are allowed **only** inside `$...$` math expressions, URLs, and code/identifiers.

In Hebrew RTL text mixed with mathematics, any dash collides visually with minus signs (`−`) and makes negative numbers hard to parse.

- **Prefix + math/number:** never write `ב־$3$`, `ל־$x$`, `מ־$1$`, `ו־$a_2$`. Write full Hebrew words: `בנקודה $3$`, `במספר $3$`, `אל $x$`, `מן $1$`, `וגם $a_2$`.
- **Ranges:** never write `1–5`. Write `בין $1$ לבין $5$` or `מערך $1$ עד $5$`.
- **Clause breaks:** never use `—` or `–` inside sentences. Use periods, colons, or commas.
- **No wrapping inside negative numbers:** keep inline math non-breaking (`white-space: nowrap`) so `−` never detaches from its number across a line break.

## Principles

1. **Open with a case the reader can touch.** Numbers they can compute in their head, a guess that fails, or a blank to fill. Not "when to use" and not a definition. The wrong guess is best: it shows why a rule is needed.
2. **The rule answers a question already asked.** By the time the formula appears, the reader has done it once with numbers. The formula is then a short way to write what they did.
3. **Words, symbols, words.** Say what happens. Write it in symbols. Read the symbols back as a sentence, and say what each letter stands for. "היחס בין שני איברים הוא $q$ בחזקת מספר הצעדים ביניהם" is the thing to remember, not the fraction.
4. **Give the reason, not only the proof.** A proof shows that it is true. A reason shows that it could not be otherwise: "each of the two terms grew by a factor $q$, so their sum did too". Look for one sentence that begins with "כי".
5. **Show it a second way, and let the two agree.** A picture, a direct computation, a different route. Say aloud that they gave the same answer.
6. **Go to the edge.** $n=1$, $n=0$, $q=1$, $q\lt0$, angle $0$, $x\to\infty$. An edge case is also how the reader checks a half-forgotten formula in the exam.
7. **Think aloud in examples.** What do I see? What do I expect (sign, size, quadrant)? Why this step and not the obvious other one? How do I know the answer is reasonable? The algebra goes between these sentences.
8. **A mistake has a motive.** Say why a sensible person would do it, and give a check of a few seconds that exposes it.
9. **Tell the reader where to look.** Before a simulation or a figure: what to change, what to guess, which part to watch. After it: what they should have seen.

## Before and after

Unit `sequences/01-basics/03-two-terms`. Before:

> **הרעיון.** לא חייבים לעבור דרך $a_1$. ממקום $k$ למקום $m$ יש $m-k$ צעדים: $\frac{a_m}{a_k}=q^{m-k}$

After (shortened):

> מסדרה הנדסית נשארו רק שני איברים: $a_3=12$ ו־$a_6=96$. ניחוש ראשון טבעי הוא לחלק את הדרך לשלוש תוספות שוות של $28$: $12,40,68,96$. בדקו את היחסים: לא קבועים. זו סדרה של חיבור, ואנחנו צריכים סדרה של כפל.
>
> אז נשאל בשפת הכפל. מ־$12$ ל־$96$ גדלנו פי $8$, בשלושה צעדי כפל **שווים**. איזה מספר, אם כופלים בו שלוש פעמים, נותן פי $8$? $2$.
>
> … $\frac{a_m}{a_k}=q^{m-k}$. במילים: היחס בין שני איברים הוא $q$ בחזקת מספר הצעדים ביניהם.

Why it is better:
- The old text was true, and useful only to someone who already knew it. "לא חייבים לעבור דרך $a_1$" answers a question the reader never had.
- The new one lets the reader do something sensible (equal additions) and see it break. Now "equal multiplications" means something.
- The reader solves the case before meeting $m$ and $k$. The formula adds no new idea, only names.
- The sentence after the formula is what stays in memory, and the formula can be rebuilt from it.
- The two values $\pm$ are not a warning in step 3. Two drawings show two roads from $6$ to $54$, and "three flips leave a minus" explains why an odd number of steps gives one road.

## Natural Hebrew and anti-patterns (user decision, 29.12.2026)

Write like a clear Israeli maths teacher at the board, not like a dramatic essayist.

- **No empty aphorisms.** Never open a unit or a "למה זה מעניין" box with hollow meta-commentary that says nothing (e.g., *"סיפור ארוך מסתיר מעט מאוד מספרים: כמות בהתחלה, מקדם וזמן"*). State concretely what problem the student will solve or why the technique matters.
- **No staccato rhetorical Q&A or dramatic fragments.** Do not write clipped "mic-drop" lines like *"צריך שתיים. מה מחבר ביניהן? הכמות."*, *"זו עוד לא התשובה."*, or *"הכמות משותפת, המקדם לא:"*. State the idea plainly in connected, natural sentences.
- **No translated-sounding Hebrew (תרגומית).** Avoid *"הביטוי נכשל"* (use *"נותן תוצאה שגויה"* / *"לא מתאים לנתונים"*), *"מפתה להציב"* (use *"קל להתבלבל ולהציב"*), *"מחייבים $f'(x)=0$"* (use *"משווים לאפס"*), *"כפלים"* for repeated multiplications (use *"צעדי כפל"* / *"פעמים שכופלים ב־$q$"*), or *"שתי הארבעות"*.
- **Keep terminology consistent** within a unit (e.g. do not mix *"גדילה"* and *"גידול"*).
- **Format multi-part problems cleanly.** Never cram sub-questions (`א.`, `ב.`, `ג.`, `ד.`) into one inline paragraph — put them in a vertical list, and keep the worked solution visually clear with no skipped algebra steps and no rounding contradictions (e.g. writing `≈ 3.11` and then *"ופעמיים זה 6.21"*).

## Combined / Bagrut capstone units (`*-combined`, `*-bagrut`)

- **Teach every pattern the unit tests.** Before finishing a unit, check its exercises and quiz: if practice includes additive jumps mid-process, two parallel processes where only one changes stage, or symbolic parameters, `#read` must actually model them. Do not bolt on an unrelated bonus technique (like an optimization problem) that is never practiced in the unit.
- **Make summary tables actionable.** The right column should give the actual formula or move, not vague names of earlier units.
- **No spoilers and clear rounding.** A figure at the top of an exercise must not spoil a later sub-part; a later exercise must not give away an earlier exercise's numeric answer; and numeric questions with tight tolerances must state the required rounding precision.

## Checklist

Read the page as a tired student, on a phone, without the solution in your head.

- [ ] Can the first two sentences be answered or guessed without knowing the technique?
- [ ] No empty "למה זה מעניין" aphorisms, no staccato rhetorical Q&A fragments, and no translated-sounding Hebrew (`נכשל`, `מפתה`, `מחייבים`, `כפלים`)?
- [ ] Does `#read` cover every pattern tested in the unit's exercises and quiz, with no unrelated orphan examples?
- [ ] Are multi-part examples listed vertically (not crammed inline), with every algebra step shown and no rounding contradictions?
- [ ] Is there one sentence that says **why** the rule is true, without algebra?
- [ ] Is each formula followed or preceded by the same thing in Hebrew? Is every letter introduced?
- [ ] Do two independent ways meet somewhere on the page?
- [ ] Is at least one edge case tested?
- [ ] Does each example have a sentence that comes before the computation, and a check after it?
- [ ] Does the mistake say why it is tempting and how to catch it?
- [ ] Does the reader know what to look at in the figure or simulation?
- [ ] Is the main reasoning visible, and only "try it yourself" solutions and long proofs in a Reveal?
- [ ] Delete each sentence in turn. If nothing is lost, leave it deleted.
- [ ] Does every problem statement read like a situation + target (never a recipe), with no buried stopping condition and exact 1-to-1 symbol names with its drawing?
- [ ] Does every solution recipe use numbered imperative action steps, preceded by the idea behind it?
- [ ] Are there **zero** dashes (`-`, `־`, `–`, `—`) in prose outside math mode, URLs, and code?
- [ ] Numbers checked in `scripts/verify/`. Page checked at 390 px: `uv run --with playwright python scripts/verify/unit_shots.py <unit id>`. Text in drawings is at least 11 px on phones: `uv run --with playwright python scripts/verify/svg_text.py <part of the page path>`.

## Common faults

- **The dressed-up cheat sheet.** Same old text with a story on top, and then "לכן הנוסחה היא". Test: cover the formula. Does the text above it produce it?
- **Assertion in the shape of a reason.** "$a_1$ מצטמצם ולכן מחלקים". Why does it cancel? Because it multiplies the whole sequence; it is a scale, and a ratio does not feel scale.
- **A picture that decorates.** If removing it loses no step of the argument, remove it.
- **Generic checks.** "בדקו שהתשובה הגיונית" teaches nothing. "המספרים קטנו, אז $q$ בין $-1$ ל־$1$" does.
- **One mould.** Not every unit needs the same headings in the same order. Headings should say something: "למה 99 ולא 100", not "הרעיון". "מתי משתמשים" at the top is usually a label for a thing not yet explained; put it where the reader can use it, or drop it.
- **Talking down or cheering.** No "כידוע", "קל לראות", "פשוט", no slogans, no exclamation marks, no invented quotations.
- **Too much.** One technique. An interesting side road goes to the idea essay.
- **Layout.** Do not pad a formula with `$\ ...$`: in a right-to-left line the space lands on the wrong side and pushes the full stop away. Break displays longer than about 30 characters with `aligned`. In MDX write `\lt` and `\gt` inside formulas.

## Figures

`~/components/figures/TermRow` draws terms of a sequence in a row: `arcs` are steps between cells, `groups` are parts of a sum. `~/components/ideas/Drawing.astro` draws anything in equal scales, with or without axes. Prefer a figure that shows the **reason** (equal areas, a copy of the same block) to one that lists the terms.
