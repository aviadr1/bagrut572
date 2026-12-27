# Explaining a technique

The standard for the text of a unit. Read three good units first: `sequences/01-basics/03-two-terms`, `sequences/01-basics/05-middle-term`, `complex/04-de-moivre/01-theorem`.

The reader missed the class. They are not stupid, they are lost. After the unit they should be able to **explain it to a friend, and rebuild the formula after forgetting it**. If the unit only lets them copy the example with other numbers, it has failed.

The essay in `src/content/ideas` gives context, history and theory of the whole lesson. The unit explains the technique itself. Link, do not repeat.

## Say it plainly (after user feedback, 27.12.2026: comes before every other rule of style here)

The user read this opening of a lesson and called it strange and illogical. It had passed a review:

> שאלה לפתיחה. גן ריבועי ששטחו $100$ מ״ר הוגדל לשטח של $400$ מ״ר. כמה מטרים נוספו לכל צלע? רק $10$. השטח גדל פי ארבעה, והצלע רק פי שניים, מ־$10$ ל־$20$. ומה הצלע של גן ששטחו $-100$? אין גן כזה. בשתי התשובות האלה נמצא כל השיעור. השורש גדל, אבל לאט. והוא מסרב לחלק מהמספרים, ולכן לפני כל דבר אחר שואלים מה מותר להכניס.

What is wrong with it:
1. **It never says what it is about.** The word "root" arrives in the last lines, and nobody said that going from area to side *is* the root.
2. **Steps are missing.** Why is the side 10? Why does it matter? The reader has to rebuild the thought of the writer.
3. **An absurd case instead of a reason.** A garden with area $-100$ explains nothing. The reason is that a number times itself is never negative.
4. **Things behave like people.** A root does not refuse, a graph does not get tired, a solution is not an uninvited guest. Say what happens to the numbers.
5. **Riddles and punch lines.** Question, instant answer, "בזה נמצא כל השיעור". It sounds clever and leaves the reader outside.
6. **Chopped sentences.** Short is good, but each sentence must connect to the one before it: כי, לכן, למשל, אבל.

The same opening now is in `src/content/lessons/g10-roots/01-meet-root.mdx`. Write like that: a good teacher speaking calmly to one student.

- The first two or three sentences say, in ordinary words, what is being learned and what it is good for. A case from life comes only if it is realistic and leads straight to the idea.
- Every step of the reasoning is written. If a sentence needs a guess to be understood, it is missing a sentence.
- A question to the reader is a real one, which they can answer with what they know, and the answer comes with its reason.
- Headings say what the section is about ("הגרף עולה לאט יותר ויותר"), not a teaser ("למה הגרף מתעייף").
- A lesson overview may take up to 150 words. It says what we learn, why it matters, and what comes in which order.
- **Test:** read the paragraph aloud to someone who does not know the topic. Can they say what it was about, and why each sentence follows the one before? If not, rewrite it.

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
> אז נשאל בשפת הכפל. מ־$12$ ל־$96$ גדלנו פי $8$, בשלושה כפלים **שווים**. איזה מספר, אם כופלים בו שלוש פעמים, נותן פי $8$? $2$.
>
> … $\frac{a_m}{a_k}=q^{m-k}$. במילים: היחס בין שני איברים הוא $q$ בחזקת מספר הצעדים ביניהם.

Why it is better:
- The old text was true, and useful only to someone who already knew it. "לא חייבים לעבור דרך $a_1$" answers a question the reader never had.
- The new one lets the reader do something sensible (equal additions) and see it break. Now "equal multiplications" means something.
- The reader solves the case before meeting $m$ and $k$. The formula adds no new idea, only names.
- The sentence after the formula is what stays in memory, and the formula can be rebuilt from it.
- The two values $\pm$ are not a warning in step 3. Two drawings show two roads from $6$ to $54$, and "three flips leave a minus" explains why an odd number of steps gives one road.

## Checklist

Read the page as a tired student, on a phone, without the solution in your head.

- [ ] Can the first two sentences be answered or guessed without knowing the technique?
- [ ] Is there one sentence that says **why** the rule is true, without algebra?
- [ ] Is each formula followed or preceded by the same thing in Hebrew? Is every letter introduced?
- [ ] Do two independent ways meet somewhere on the page?
- [ ] Is at least one edge case tested?
- [ ] Does each example have a sentence that comes before the computation, and a check after it?
- [ ] Does the mistake say why it is tempting and how to catch it?
- [ ] Does the reader know what to look at in the figure or simulation?
- [ ] Is the main reasoning visible, and only "try it yourself" solutions and long proofs in a Reveal?
- [ ] Delete each sentence in turn. If nothing is lost, leave it deleted.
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
