# G3-MATH.STAT: Grade 3 scaled graphs and line plots (MATH.STAT.L04.01), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving. No repetition, no routine, not so much judging."
**The one-line check:** a Grade 3 boy READS a key, BUILDS a picture graph where one picture stands for 5, BUILDS a line plot with halves, WRITES what it shows, and BUILDS a total with tens when one picture stands for 10.

## Read this first
- One lesson: `B['MATH.STAT.L04.01']` in `src/OneBiteDataMath.html`, rebuilt with `N()` (drops do, your, ready). Not on the quality baseline.
- **Check questions** come from the generator in `packs/MathMore.html` ('MATH.STAT.L04.01', 4 branches, all typed numbers): (0) a star picture graph, key 2, 5 or 10, 3-5 days: how many on one day; (1) how many more on one day than another; (2) how many in all; (3) a line plot of pencil lengths (3 in, 3½ in, 4 in): how many longer than 3 inches. All fair: one answer, nothing printed. The lesson teaches each without its numbers or its setting (mishnayos, pencils).
- **Kit:** graph (picture and line), write, blocks: all DONE. The graph kind is used twice (a picture graph in learn 2, a line plot in Try 1): one tool, two different models that look and work differently; the generator asks about both.
- **Player fix in this pull request:** a Try it's picture `m` was drawn twice in the READ panel since the screen layout change (`src/OneBite.html`, vKit: readPanel already adds it). One line; it also fixes the live MATH.STAT.L03.01 and MATH.MEAS screens.

## The plan
| | **MATH.STAT.L04.01 Logs for the Bonfire** |
|---|---|
| Skill | Read a key; picture and bar graphs with a scale (2, 5, 10): one value, how many more, in all; a line plot with halves: how many in a range (3.MD.3, 3.MD.4) |
| What an expert does | Reads the key first, counts by it, builds a column as value ÷ key pictures, compares by extra pictures × key; places each measure as an X above its mark, then counts the Xs in the range ("longer than 3" = 3½ and 4) |
| Method | Concrete → picture: a filled graph (I do, key 2), he builds one (we do, key 5, first column shown), Who's right on "how many more" (pictures vs logs), a clapping move that counts by the key; then you do: line plot, a written answer, a total built as tens (key 10: one 🪵 = one ten) |
| Style | `build` (G2-MATH.STAT before it is `workshop`) |
| Setting (A7) | A Grade 3 class gathers wood for the Lag BaOmer bonfire (Amram, Hillel, Yonasan, Rabbi Bitton). Not pages, not the siyum (G2-MATH.STAT), not mishnayos or pencils (the check) |
| Hook | `notice`, no buttons · scene 🪵🪵🪵🪵🪵🪵 "Amram's graph: Monday, 30 logs": t "Lag BaOmer is coming! Amram drew 6 logs for Monday." q "How can 6 pictures mean 30 logs?" pay "Each 🪵 stands for *5* logs. That is the *key*." |
| Learn | 1. m graph picture, key 2: Sun 4, Mon 10, Tue 6 ("Read the *key* first. Here each 🪵 is 2 logs."). 2. act graph picture, key 5, from a table: Sun 10 (shown), Mon 25, Tue 15, Wed 20; tell lines count by 5s. 3. Who's right: "Mon has 5 🪵, Tue has 3 🪵. Each 🪵 is 5. How many more logs on Monday?" Hillel "2 more" / Yonasan "10 more" (right): "Monday has 2 more 🪵. Each is *5*: 10 logs." 4. move: "Clap once for each 🪵. Count by 5s as you clap: 5, 10, 15, 20, 25!" |
| Try it | 1. graph line: stick lengths in feet (3, 3 1/2, 4) from Rabbi Bitton's list of 8: he puts each X. 2. write (the plot shown): "How many sticks are longer than 3 feet?" key 6 (six) and longer / more than / over / 3 1/2 / or 4; model "6 sticks are longer than 3 feet." 3. blocks n 60 (graph key 10: Bunk A 20, B 30, C 10): "How many logs did all three bunks bring?" |
| Real making | graph (learn 2), graph line (Try 1), write, blocks: 4 |
| Judging | one Who's right (pictures vs logs: the heart of "how many more" with a key) |
| Move | clap the key (acts out counting by 5s) |
| New words (Grade 3, at most 2) | *key*, *line plot* |
| Done | "Six 🪵 showed 30 logs, because each was *5*. Read the *key* first!" |

## Which check question each part teaches
- One day's value (key 2, 5, 10): learn 1 (key 2), learn 2 (key 5), Try 3 (key 10), hook.
- How many more: Who's right (count the extra pictures, times the key), the move.
- How many in all: Try 3 (all the 🪵 as tens).
- Line plot, longer than 3: Try 1 (he builds it, halves), Try 2 (3½ and 4 only).

## Read-aloud check
Words: key (taught), line plot (taught), measured, bonfire, Lag BaOmer, bunk, gathered: everyday for a Tashbar Grade 3 boy. Sentences 10 words or fewer.

## Capped list and patterns
No hop, no order strip, no tiles, no sort or match, no barmodel or storymap (both on the capped list). Hook without buttons. Move acts out the skill. First Try it is a graph he builds (PATTERNS "reach for": graph, write, blocks he builds).

## Visual support
`docs/visual-plans/MATH.STAT.L04.md`: the key and counting by it (HIGH, the graphs he builds); halves on a line plot (HIGH, the line plot he builds).

## Lesson review round 1 (fresh agent) and the bored-boy test
Review: taught-then-asked 2 and correct 2, progression and mistakes 3, the rest 4-5; every answer key right. Fixed:
- **Line plots were never taught:** learn 4 is now a filled line plot ("A *line plot*: one X above each stick's length.", sticks 2, 2 1/2, 3 feet) where he counts the Xs longer than 2 feet (`count`, the "skip the Xs above 2" mistake named in How). Learn cards: 5, 3 hands-on.
- **The write accepted false sentences** ("longer than 4 feet", "3 1/2 feet long", "3 or 4 feet"): the second key is now "longer / more / over than 3" or "3 1/2 and/or 4"; traps for "than 4", "than 2", "3 or 4", "and longer", "or longer"; max 15. Re-tested on 10 more answers.
- **"In all" was only practised with key 10:** Try 3 is now key 5 (15 + 20 + 10 = 45, nine 🪵, built as 4 tens and 5 ones). Keys 2 (learn 1), 5 (hook, learn 2, Try 3), 10 (named in Done) are all met; key 10 is the easiest of the three.
- Hook text shortened so the question is not under the buttons; "pictures" for the 🪵 and "logs" for real logs in the Who's right; the three graphs are "First week", "Second week", the bunks; learn 1 shows the counting ("Mon: 2, 4, 6, 8, 10."); learn 2's card line no longer repeats the strip.
- Bored-boy: the move is now pointing at each 🪵 and counting by 5s (not the clap/stand body chant of L03.01); the Done line no longer repeats the hook ("Read the *key* first, then count by it: 2s, 5s or 10s!").
- Kept: the Who's right (pictures vs logs is the heart of "how many more" with a key); the player's look is the same for every lesson.
- **Check-question screens 09 and 10** (the generator's star picture is tall, so the key line sits below the fold on the first view, then fits after it settles, as picture 11 shows): a player layout matter for every generated graph question, noted for the coordinator, not changed here.
- Taken off `tests/quality-baseline.json` (it now passes every rule): 85 → 84.

## Lesson review round 2 (a new fresh agent)
Correct and clear 1 (write keys; the count card drew exactly the answer), progression, thinking, taught-then-asked, visuals, fun 3, the rest 4. Every answer key right. Fixed:
- Write: "longer than 3 1/2 feet" and "6 are not" are now traps; "3 1/2 feet or longer", "4 or 3 1/2 feet", "taller than 3" count; the false "or longer / and longer" traps are gone ("3 feet or longer" is still a trap). Re-tested on 11 answers. Left (kit limit: the checker splits sentences at "and" and "then"): "3 1/2 feet and longer" and "longer then 3 feet" get the tip "Tell that they are longer than 3 feet".
- Learn 4: the count card drew exactly 3 Xs (the answer). It is now a findall over Hillel's six sticks ("A: 2 feet", "B: 3 feet", ...): he taps every stick longer than 2 feet, and the How names the mistake ("A 2-foot stick is not longer than 2").
- Learn 5: the move pointed at a graph not on screen; now "Hold up one hand: one 🪵 is 5 logs! Two hands: 10. Keep counting by 5s!"
- Noted for the coordinator, not changed here: on one check screen the generator's star rows can run together in the big-picture style (src/Shine.html / QuestPage .tlpic); the same branch shows correctly on another screen.

## Moved to its own unit file (master prompt 4.2)
The lesson now lives in `src/U_G3_MATH_STAT.html` (`L()`), not in `src/OneBiteDataMath.html`. The player fix (a Try it picture drawn twice) is its own pull request (#791), and so is the check fix below (#795).

## Lesson review round 3 (a new fresh agent; the last round, A9)
Correct and clear 2, progression, taught-then-asked, fun 3, the rest 4; every answer key right. Fixed after round 3:
- Write: the trap "are not" caught a true sentence ("6 sticks are longer than 3 feet and 2 are not."): now only "6 are not"; the trap "3 or 4" caught "3½ or 4" (the kit drops ½): removed (a false "3 or 4 feet" still fails, with "Use the words longer than 3 feet."); "at least 3 1/2" counts. Re-tested.
- Check question (branches 0-2): the key line sat below the fold on a Chromebook's first view: the generator now puts "Key: ..." first (#795, packs/MathMore.html and its TL_PACKS line).
Points that stay at 3, and why (no hold, master prompt 4.1/4.2): progression and taught-then-asked (how many more is taught by the Who's right and the key, and key 10 only in Done; the generator's line-plot branch draws rows of ✖️ and writes 3½, while the lesson's plot is a number line with 3 1/2: same idea, a different picture); fun (calm practice). Kit limits: "longer then 3 feet" and "3 1/2 feet and longer" get the tip "Use the words longer than 3 feet" (the checker splits at "then" and "and").
