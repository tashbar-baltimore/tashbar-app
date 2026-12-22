# AUDIT FIXES: handoff (session_01JPKZXHQLY9mCGdHr8nUR5s, 2026-12-20)

The task: check the audit leads against the code, fix each confirmed bug in the shared place where it starts, and add a check that catches it if it comes back. All work is on `claude/v2-all`. Nothing was merged to main, deployed or approved.

## Done (each one has a check that fails without the fix)
| Lead | What was wrong | Fix | Check |
|---|---|---|---|
| G2 math "13 ones became a tray" | Only 10 ones make a ten; the line also said "trade the ten" | add1, add4 lines say "10 make a new tray, 3 stay" and "a little 1 over the tens" | `v2/tests/trade-words.js` (all 1541 app files) |
| Word Study cat/pin: 5 boxes | ws-unit BOX gave letters+2 boxes, while Watch me shows one box per sound. A wrong spelling stayed the plain colour under the red message, and the message was below the fold at 1366 | shared `pv.js` spell kind: the line grows one box at a time; boxes turn red or green after Check; `PV.fb` scrolls the message onto the screen | `v2/tests/spell-boxes.js` |
| Late pictures push buttons down | `<img>` had no size, so Next jumped 126-265 px when pictures arrived (add1, pv1, r3-1, ws1; 1366 and 390 wide) | `build.js` writes `window.V2PICS` (sizes) into 603 pages; `stage.js` sets each picture's aspect-ratio before it loads (the art looks the same: picture boxes are identical before and after loading) | `v2/tests/image-shift.js` |
| G7 Enough evidence? Gedalya | The face-down paper was taught as a fact: "A boy proud of his mark would show it off" | `review-room/lessons/T-0005.json`: now asked as a best guess and explained as a guess from two clues. Fresh review: accuracy 5, clarity 4, inference 4; its must-fix was applied | `check-lesson.js` FAIL `inference-overclaim` |
| G2 place value: 21-tap packing | "Pack 989" needed 26 taps (pv1); Grade 1 tens2 "Pack 98" needed 17 | pv1 and tens2 pack questions: at most 12 pieces, with the same places empty or full | MISTAKES gate rule M5p |
| Hints that repeat the task | 21 in 2.0 (pv1 "Count the boxes first." under the same words) | rewritten to teach the next step without the answer; fresh review's 9 must-fixes applied | rule M8h (the checker now reads Together hints) |
| Word Study "pal" rule | G2 ws1/ws2 said "then l at the end: ll" as always | "most often ll" on the general lines | `v2/tests/spelling-rules.js` |
| MISTAKES gate itself (found 2026-12-21) | it always said "could not run": the output was cut off at exit, and mistakes-baseline.json had lost its `{` | exitCode instead of exit; brace restored | the gate runs: two older findings belong to other seats (grammar/g3-70 M7c; Word Study Level 2 Unit 1, 2 words not taught yet, seat WS2) |

## Gaps (stated, not claimed as passing)
- **No reading expert looked at the Gedalya fix.** Only an AI fresh reviewer did. A person should look at it.
- **The live T-0005 room was not republished.** The Review Rooms seat owns it; their next publish picks up the fix.
- **No real Chromebook.** The picture test holds pictures back in desktop Chromium.

## HOS QUESTION
HOS QUESTION: After a wrong answer in practice, should the student fix his own answer (one more try) before he sees the right one? Today every 2.0 lesson shows why and moves on, as the rules say ("a wrong answer shows why"). Yes changes every lesson and every seat's tests.

## Lead 4, touch targets: checked 2026-12-21 (session_01T4M7XnvSJFG5MkRFjCG3Ec, seat MONEY, while AUDIT was quiet 4+ hours)
Measured every visible, tappable element at 390x844 on 24 lessons (every 9th of g2/g3/g5/g7 math, g2/g4 words, grammar; first screens and the Next path; tool `touch.js` in that session's scratchpad, not kept). The shared stage's buttons are 44 px or more, except:
- `.trade` (blue buttons such as "Hear it") was 42 px tall on a phone: now at least 44 px (`pv.css`).
- Spelling boxes drawn on a scene (`.pv-onsc .spbox`) are 34 px wide on a phone so the word fits the picture; he spells with the letter tiles (54 px). Left as is.
- Rounding number-line ticks (`.rt`, g3-math est1) are 26 px wide on a phone, because the ticks sit close together. Left as is; widening them makes neighbours overlap.
- Word Study's small speaker (`.wsspk`, 33x29, `g2-words/ws-unit.js`): for the Word Study seats (WS1-WS6).
- Bakery tray rows (`.t3-row`, `.bk-row`) are 13-17 px tall but are pictures, not buttons he taps (cursor default), except in `.tap` steps: for L-23 and L-45 to look at.
Still open from lead 4: hints that give the answer away; game numbers that do not match the lesson's numbers.

## Lead 4, the last two parts: pointers written 2026-12-21 (seat MONEY, same session)
- **Hints that give the answer away:** `docs/v2-all/program/hint-answer.js` draws every screen, practice and check item of every 2.0 lesson (8 draws a maker) and lists hints that hold the answer while the question does not: `docs/v2-all/HINT-ANSWER.md` (17 in 16 lessons, all on Together screens; practice and check hints hold no answers). Most are the walk-through Together is meant to give ("Hop 8, 7, 6"); **three are real giveaways, for the Word Study seats:** a "Spell the word" hint that shows the written word (g2-words/ws20 "where", g2-words/ws22 "oil" for WS2; g7-words/ws8 "opposite" for WS6). Not changed here: those seats are editing those files now.
- **Game numbers that do not match the lesson:** `docs/v2-all/program/pairs-range.js` writes `docs/v2-all/PAIRS-RANGE.md` (math pairs with a bank read: 4 of 17 to look at, notes there).

## Next (in order)
1. (waits on the HOS QUESTION) Spelling miss gives the answer at once ("It is spelled cat"), with no second try. The fix belongs in `PV.ask` finish(), and the money and test robots depend on that code, so the change needs care.
2. G2 place value: "a missed item is replaced, not fixed" is the same HOS QUESTION (the other two parts are done).
3. Done: the "pal" rule. Report-only leads are in `AUDIT-REPORTS.md`.
4. Done 2026-12-21 (touch targets fixed; the other two written as pointers for their owners, above).
5. Check (do not redo) Grammar fresh review, Geometry graphics, Measurement art, Yard play-through, Snowline tests.
6. LAUNCH.md first set vs the Core Program green condition; Kriah Kingdom recording consent; v2-gate trusting approval comments without checking who posted them. These three are reports only; no release actions.

## How to run the checks
`node v2/tests/trade-words.js` · `node v2/tests/spell-boxes.js` · `node v2/tests/image-shift.js` · `node review-room/build-kit/check-lesson.js review-room/lessons/T-0005.json` · lesson play: `G2ONLY=add1,g2-words/ws1 node -e "…require('./v2/tests/g2-math-pv.js')(browser)"`
