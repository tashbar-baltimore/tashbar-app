# HANDOFF: G2-MATH.STAT (claude/work-G2-MATH.STAT-1)
Owner: https://claude.ai/code/session_01L63diatMaJeesyk41oo2L2 (master prompt v4)

**Waiting: screen layout** (CLAUDE.md, HoS 2026-11-29: no lesson pull requests until the new screen layout, KIT-WISHLIST line 0, is live).

- Done: the whole unit (1 lesson, MATH.STAT.L03.01), planned, built, 3 strict review rounds (all REQUIRED points fixed, no wrong answer keys), bored-boy test and fixes, looked at as a boy at both sizes (mastered, 0 errors), tests PART 1-4 all passed locally (before merging main at the end), check-question fixes (rows of squares no longer wrap, focus line skips them, How boxes count squares, a How for "most"). Main merged in after #740-#754; packs still match TL_PACKS.
- Next (when the layout is live): merge origin/main again, re-look at the screens on the new layout (re-take docs/screens/G2-MATH.STAT pictures if they changed), check the stricter gate on main still passes (it is on main now: run the tests), delete this HANDOFF.md, open the pull request "New Lessons G2-MATH.STAT batch 1: Grade 2 bar graphs (MATH.STAT.L03.01) and fair Show me pictures" with the text in PR-DRAFT below.
- Then: next row (G2-MATH.MEAS was skipped: needs ruler/clock/coins kit kinds; take it when those are DONE, otherwise the next OPEN row).
- Problems: none open. Known small: on a phone a table row of 7-8 squares wraps inside its cell.

## PR-DRAFT
**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving ... a lot more colorful visuals ... not so much judging."
**What this does:** Grade 2 bar graphs (MATH.STAT.L03.01, the whole G2-MATH.STAT unit) in the Round 2 shape. The setting is a class siyum chart. He reads Rebbe's tally marks, builds the week's bar graph himself, builds "together" with tens and ones, builds a bar model for "how many more", and writes a sentence saying which day had the most.

Plan: [docs/lesson-redesign/plans/G2-MATH.STAT.md](https://github.com/tashbar-baltimore/tashbar-app/blob/claude/work-G2-MATH.STAT-1/docs/lesson-redesign/plans/G2-MATH.STAT.md) (with all three review rounds) · Visual support plan: `docs/visual-plans/MATH.STAT.L03.md`

## The lesson
- **Think** (story hook, no buttons): Rebbe's notebook shows the week in tally marks ("4 lines and a slash make 5"). Which day did we learn the most?
- **Learn**: (1) one square for each mark, as rows of squares (the same look as the Show me picture), and he counts Sunday's row; (2) the same week as a bar graph, with a worked read; (3) Who's right: Tue 7, Mon 3, how many more? (10 or 4; "Add only for *together*"); (4) a whole-body move: stand tall for 6, bend down to 3, rise and count 3 more. Also the 0 case: Mon 3, Wed 3 = 0 more.
- **Try it**: (1) `graph`: he builds week 2 from the tally marks, and the graph fills the whole screen; (2) `blocks`: Sunday and Wednesday together, read from rows of squares; (3) `barmodel`: how many more on Monday, with his graph shown; (4) `write`: which day had the most, with his graph shown.
- 4 real making screens. New kit kinds used: graph, barmodel, write. 1 judging screen. Not used at all: hop, order strip, tiles, sort/match, chant, and wrapper words.

## Pictures (made-up TEST- boy)
Chromebook, Try it 1 (he builds the graph from tally marks):
![Chromebook](https://raw.githubusercontent.com/tashbar-baltimore/tashbar-app/claude/work-G2-MATH.STAT-1/docs/screens/G2-MATH.STAT/MATH.STAT.L03.01-chromebook.jpg)
Phone, the hook and Try it 4:
![Phone](https://raw.githubusercontent.com/tashbar-baltimore/tashbar-app/claude/work-G2-MATH.STAT-1/docs/screens/G2-MATH.STAT/MATH.STAT.L03.01-phone.jpg)
Show me after the fix (one row per line, nothing lit up):
![Show me](https://raw.githubusercontent.com/tashbar-baltimore/tashbar-app/claude/work-G2-MATH.STAT-1/docs/screens/G2-MATH.STAT/MATH.STAT.L03.01-showme-chromebook.jpg)

I played it as a boy at 1366×768 and 390×844 and looked at all 13 screens at both sizes. It reaches mastered with 0 page errors.

## Check-question fixes (A10)
The Show me picture is rows of squares, and it was unfair before this change:
- On a Chromebook the rows wrapped, so a day's squares ran onto the next line.
- A Kodesh add-on (`packs/KodeshMore.html`, the "focus line") lit up the last row (Thu) as if it were the answer.
- The How boxes said "look across to the number on the side", but the picture has no numbers.
- The "Which day had the most?" question (a tap question) ended its How with "Type your number".

Fixed:
- The rows get a `picw` flag, so `tlpic-long` puts one row per line and never wraps (one line in `src/QuestPage.html`, CSS in `src/Shine.html`).
- The focus line skips that class.
- The How boxes now say "count its squares", and "most" has its own How, including what to do on a tie.
- `packs/HowToDo.html` and `packs/KodeshMore.html` have new TL_PACKS sha256 and byte lines.
- The nightly Drive sync will not undo this: `tools/sync-packs.js` keeps a local pack that matches TL_PACKS.

## Small player and kit additions
- `src/OneBite.html`: a new-shape Try it screen may carry a picture `m`, so he reads his own graph again on Try it 2-4. Only new-shape lessons, and only when `m` is given.
- `src/CoreKitActs.html`: `m:{type:'tally', rows:[[name, n]]}`, tally marks to read (drawn like the graph's tally source), plus one line in OneBite's `model()`.

## Reviews
| # | Point | Round 1 | Round 2 | Round 3 |
|---|---|---|---|---|
| 1 | Goal | 4 | 5 | 5 |
| 2 | Real teaching method | 4 | 4 | 4 |
| 3 | Progression | 3 | 4 | 4 |
| 4 | Thinking | 3 | 4 | 4 |
| 5 | Mistakes used well | 4 | 4 | 4 |
| 6 | Age fit, words, supports | 4 | 3 | 4 |
| 7 | Taught then asked | 3 | 2 | 3 → fixed (its one required fix: learn 1 now counts Sunday, not the 7 the hook had shown) |
| 8 | Correct and clear | 4 | 4 | 4 |
| 9 | Warm | 5 | 5 | 5 |
| 10 | Variety and real making | 5 | 5 | 5 |
| 11 | Visuals | 3 | 4 | 5 |
| | Fun | 4 | 4 | 4 |

No reviewer found a wrong answer key. Each round used a new strict reviewer, and every REQUIRED point was fixed (see the plan). Round 3 was the last round (A9), so its two fixes have not been scored again.

## Bored-boy test (A6), against G2-MATH.NUM, .GEO and .OPS
Shared with 2 or more of those lessons:
- a finger-counting move
- build a graph from a table
- the bar model "Which bars fit the story?"
- ten frame "start with N, add more"
- Who's right where the wrong boy added
- a fill-the-blank in learn
- a Rebbe and pages theme

Fixed:
- whole-body move
- built from tally marks, not a table (no other lesson does this)
- blocks instead of a ten frame
- counting a row instead of a fill-the-blank
- a boy (Shmuel) keeps the tally

Kept on purpose:
- the compare bar model (it IS "how many more" with bars)
- the add-vs-take-away Who's right (the heart mistake of the check question)

## Known, small
- On a phone, a row of 7-8 squares in the learn and Try it tables wraps to a second line inside its cell.
- On Show me, the rows start after day names of slightly different widths.

## Tests
`node tests/run.js` PART=1/4 to 4/4 on my machine, one at a time, with PLAY=MATH.STAT.L03.01: all 4 parts passed (part 3 crashed once from memory, "Target crashed", and passed when re-run alone). The quality gate counts it as a Round 2 lesson and it meets every rule. Checked by hand against the stricter gate in pull request #740: 4 real making screens, nothing capped, no wrapper or school words.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L63diatMaJeesyk41oo2L2
