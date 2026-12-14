# Kriah from the ground up: the ladder, the review and the brain that finds the hole

**What the HoS asked (2026-12-14), in his words:** "a Kriya app that has from the ground up the most basic stuff ... all the repetition with games with all the ways, and then the app is basically understanding the whole time where the gap is ... what that hole probably means and how to address it ... the assessment would be the actual learning itself." No glitz yet: the whole ladder, how to review it, and how the learning itself finds the hole.

**What is built so far (no screens yet):**
- `tools/kriah/ladder.js`: the whole ladder as data: every step, every letter and nekuda, every look-alike twin with its cue, and a sample bank of items.
- `tools/kriah/engine.js`: the brain. It plans each day, gives the taps for each question, records every answer and its time, and says where the hole is, what it probably means and how to fix it.
- `tools/kriah/simulate.js`: made-up boys, each with one hidden problem. The brain never sees the problem; the test checks that it finds it. Today: **88 of 90 boys read right** (`node tools/kriah/simulate.js --all`). The 2 misses are boys with no problem whom the brain flagged as "stuck" or "a part not right" while they were still learning a new step: a mild, short-lived alarm, never a wrong diagnosis of a boy who had a real problem.

---

## 1. The one idea

**There is no separate test.** Every tap he makes while learning is also a piece of evidence. Three things make that work:

1. **Every wrong choice means something.** The wrong taps on a question are never random: one is the look-alike twin (ב for כ), one is a word that only *starts* the same (a guess), one is the word turned around (an order slip), and the rest are plain other choices. So when he is wrong, the app knows *what kind* of wrong.
2. **Every answer is timed.** Right-and-slow is a different state from right-and-fast, and it is the state where things are forgotten.
3. **Every item comes back after days away.** That is how the app tells "he never learned it" apart from "he learned it and lost it."

## 2. The ladder (8 stages, bottom up)

Each step has an "I can" line, the steps it needs underneath, and a time that counts as fast. The brain never blames a step before it has checked the steps under it.

| Stage | Steps | What he learns | Live lessons it lines up with |
|---|---|---|---|
| 0. The ear (no page) | E1–E4 | Clap the beats, the first sound, put sounds together (b…aw = baw), pull a beat apart | (new) |
| 1. Letters | L1–L7 | 7 groups of letters; look-alikes are always in different groups (בּ and כּ, ד and ר, ה/ח/ת, ו/ז/ן, ג/נ, ט/מ, ס/ם, ע/צ); dagesh pairs; end letters last | LK.KRI.L01.01–04 |
| 2. Nekudos | N1–N10 | One at a time; Patach waits until Kometz holds, Segol until Tzeirei holds; then Sheva, Chatafs, Cholam and Chirik with their letter | LK.KRI.L01.05–08 |
| 3. Open beats | B1–B2 | Letter + nekuda as one sound, sliding sound into sound | LK.KRI.L01.05 |
| 4. Closed beats and words | C1–C2 | A last letter closes the beat; words of 2–3 beats | LK.KRI.L02.02 |
| 5. The rules | R1–R7 | Sheva, the three jobs of Vav, quiet letters, Chataf, a dot that works twice, end letters and a Patach at the end, Kometz Katan | LK.KRI.L02.01, 03, 04, 05 |
| 6. Fluency | F1–F2 | Siddur words, then a siddur line at davening speed | LK.KRI.L02.06 |
| 7. Meaning | M1–M2 | The 100 most common siddur words; the root (shoresh) | (new) |

Havarah follows the live lessons (Kometz "aw", Cholam "oh", Sav without dagesh "s").

**Every word step mixes real siddur words with made-up words** of the same shape (לָמִיד, שֶׁבוֹר). A boy cannot know a made-up word by heart, so it shows whether he is reading or remembering.

## 3. Finished means right, fast, and still there after days away

Every item (one letter, one nekuda, one beat, one word) moves through:

**NEW → LEARNING → ACCURATE (right) → FLUENT (right and fast) → RETAINED (still right and fast after days away)**

- Accurate: 4 of his last 5 tries right.
- Fluent: also his middle time is within the step's target (letters 1.5 s, beats 2 s, words 3–4 s).
- Retained: he stays fluent when it comes back after 4+ days.

A step is green when most of its items are fluent or retained. The old "he got it right" is only the middle of the road.

## 4. Review: little, often, spaced

Each item has its own review date. Right and fast moves it further out: 1, 2, 4, 7, 14, 30 days. Right but slow keeps it at tomorrow. Wrong brings it back today and resets it. When the brain sees forgetting, it halves every gap and stops adding new items until the old ones hold.

**One session is about 10 minutes, every day:**
1. **Warm-up:** 3 things he knows. He starts winning.
2. **Review:** what is due today, mixed together.
3. **The fix:** a few minutes on the top hole only (below).
4. **New:** at most 3 new items (1 when there is a hole, 0 while he is forgetting), each as I do → we do → you do. A look-alike waits until its twin is retained.
5. **One-minute sprint:** items he has right but not yet fast; his number goes on his chart.
6. **One easy last item,** so he ends on a win.

The first day is a short climb up the ladder, which only decides where to start. Steps he gets fully right there are marked "placed," and their items still come back in review to prove it.

## 5. The holes: what the brain looks for, what it means, how it is fixed

The brain checks from the bottom up, and a random slip is not a pattern: a kind of mistake counts only when it is far more common than a random wrong tap would make it (there are always 4 wrong taps, so any one of them is a 1-in-4 slip), and only over recent answers, so a fixed hole goes away.

| Hole | How the brain sees it | What it probably means | The fix it plans |
|---|---|---|---|
| **EAR** | No-page sound tasks fail over 2+ days, or beats fail while letters and nekudos are right and the no-page "put sounds together" also fails | The gap is in hearing sounds, not seeing letters | No-page sound work first; letters come back after |
| **PART** | Beats with one letter or nekuda fail, and that part alone is not right yet | The beat is fine; one part is missing | Practice that one part alone |
| **TWIN** | He chooses the same look-alike again and again, over every item that has either twin in it | Two things filed in the same drawer | One at a time with a spoken cue ("Vais has a line at the bottom right; Chaf is round"), then a contrast drill of just the two |
| **BLEND** | Letters and nekudos right, beats wrong, and his ear is fine | He says the parts, not the beat | Slide sound into sound (mmm-aw = maw), read aloud with a finger under it |
| **STUCK** | A step stays under 60% for 3+ days while the steps under it are in place | The teaching step was too big | Teach it again from "I do," in smaller pieces |
| **ORDER** | The turned-around word is chosen far more than chance | Right to left is not automatic | Finger on the right letter first, every word |
| **MEMORY** | Siddur words 30+ points better than made-up words of the same shape | He remembers; he is not yet reading | Made-up words, uncovered one beat at a time |
| **GUESS** | He picks a word that only starts the same, far more than chance | He reads the first beat and guesses | Every beat read before the next is uncovered |
| **FORGET** | 35%+ of things he had right are lost after 2+ days away | Learned, not overlearned | Shorter gaps, extra days past "right," nothing new until it holds |
| **SLOW** | Right (85%+) but his middle time is 30%+ over the target | Not finished: this is where forgetting happens | Daily one-minute sprints on a chart |
| **ASK-ADULT** | Slow in 3+ steps across stages, including the no-page steps | A pattern worth a reading specialist's look | Keep practicing; ask the specialist; check vision and hearing |

Every hole carries three lines for the adult: what it means, the fix, and one thing to do tonight (2 minutes).

## 6. Questions with taps, read aloud, and the adult

- **Taps (scored by the app, no microphone):** hear a sound and tap it among its twins; build a beat (drag letter + nekuda to make what he heard); sort two twins; sprint grids.
- **Read aloud (scored by a person):** the screen shows the item; a parent, rebbe or older brother taps ✓ or what kind of slip it was (a twin letter, the wrong nekuda, a guess, turned around, stuck). Tapping right is not the same as reading: the brain already plans read-aloud tries when an adult is there, and with the screens (step 3) a step will turn green only after read-aloud tries too. A computer judging a young boy's Ashkenazi reading out loud is not reliable enough today; when it is, it can replace the person's tap without changing anything else here.

## 7. What the rebbe and parents see

A one-page gap map: every step green, yellow, red, placed or not yet; the top hole in plain words with its evidence ("13 times he chose ב for כ"); what it means; and the 2-minute thing to do tonight. No money or rewards on staff screens.

## 8. Order of the work (each piece is its own pull request)

1. **Done:** ladder, brain, made-up boys (this page).
2. **The bank:** every step gets its full set of items (each letter in many shapes and places; 30+ beats per beat step; 20 real and 20 made-up words per word step) and sound clips for every letter, nekuda, beat and word.
3. **The plain screens:** hear-and-tap, build-a-beat, read-aloud with the adult's buttons, the sprint, the gap map. Built from the button system (`src/UiKit.html`); no glitz.
4. **Try it with real boys** (made-up names in the repo); tune the numbers in `engine.js` from what real answers show.
5. **The game feel:** the lesson stage (`docs/LESSON-STAGE.md`), money set only by the server.

**HOS QUESTION:** Should Kriah live in 1.0 (inside the Game Pavilion's Kodesh Quest, next to the live Kriyah lessons) or be built fresh in 2.0?

## 9. How to run the checks

```
node tools/kriah/simulate.js          # 6 made-up boys, one class
node tools/kriah/simulate.js 31 -v    # one class, with each boy's gap map
node tools/kriah/simulate.js --all    # 15 classes (90 boys): passes at 95% read right
```

## Handoff (for the next session)

- **Done:** ladder, brain, made-up boys (branch `claude/lucid-gates-yf8of1`). Nothing goes live from this yet: no screen calls it.
- **Next step:** the HoS answers the HOS QUESTION above (1.0 or 2.0); meanwhile, the bank (section 8, step 2) waits on nothing: start with the full item lists for L1–L7, N1–N10 and B1–B2, and order the sound clips (search `art/CATALOG.md` for letter clips first; the placement test already uses `CLIP letter-name:*`).
- **Decided and why:** taps carry their meaning (twin, guess, turned-around, other) so a wrong answer explains itself; 4 wrong taps on every question so a pattern must beat a 1-in-4 slip; only the last 10 answers per item count, so a fixed hole goes away; the first try after days away counts for memory, not for "stuck."
- **Open:** the 2 false alarms in 90 made-up boys (a typical boy flagged "stuck" or "part" early in beats); every threshold is a guess until real boys' answers tune it.
