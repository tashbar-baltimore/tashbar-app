# AUDIT FIXES: handoff (session_01JPKZXHQLY9mCGdHr8nUR5s, 2026-12-20)

The task: check the audit leads against the code, fix each confirmed bug in the shared place where it starts, and add a check that catches it if it comes back. All work is on `claude/v2-all`. Nothing was merged to main, deployed or approved.

## Done (each one has a check that fails without the fix)
| Lead | What was wrong | Fix | Check |
|---|---|---|---|
| G2 math "13 ones became a tray" | Only 10 ones make a ten; the line also said "trade the ten" | add1, add4 lines say "10 make a new tray, 3 stay" and "a little 1 over the tens" | `v2/tests/trade-words.js` (all 1541 app files) |
| Word Study cat/pin: 5 boxes | ws-unit BOX gave letters+2 boxes, while Watch me shows one box per sound. A wrong spelling stayed the plain colour under the red message, and the message was below the fold at 1366 | shared `pv.js` spell kind: the line grows one box at a time; boxes turn red or green after Check; `PV.fb` scrolls the message onto the screen | `v2/tests/spell-boxes.js` |
| Late pictures push buttons down | `<img>` had no size, so Next jumped 126-265 px when pictures arrived (add1, pv1, r3-1, ws1; 1366 and 390 wide) | `build.js` writes `window.V2PICS` (sizes) into 603 pages; `stage.js` sets each picture's aspect-ratio before it loads (the art looks the same: picture boxes are identical before and after loading) | `v2/tests/image-shift.js` |
| G7 Enough evidence? Gedalya | The face-down paper was taught as a fact: "A boy proud of his mark would show it off" | `review-room/lessons/T-0005.json`: now asked as a best guess and explained as a guess from two clues. Fresh review: accuracy 5, clarity 4, inference 4; its must-fix was applied | `check-lesson.js` FAIL `inference-overclaim` |

## Gaps (stated, not claimed as passing)
- **No reading expert looked at the Gedalya fix.** Only an AI fresh reviewer did. A person should look at it.
- **The live T-0005 room was not republished.** The Review Rooms seat owns it; their next publish picks up the fix.
- **No real Chromebook.** The picture test holds pictures back in desktop Chromium.

## Next (in order)
1. Spelling miss gives the answer at once ("It is spelled cat"), with no second try. The fix belongs in `PV.ask` finish(), and the money and test robots depend on that code, so the change needs care.
2. G2 place value: the hint repeats the task; a missed item is replaced, not fixed; 21-tap packing examples.
3. Word Study short-vowel / final-l rule ("pal") states the rule too strongly.
4. Small touch targets on phones; hints that give the answer away; game numbers that do not match the lesson.
5. Check (do not redo) Grammar fresh review, Geometry graphics, Measurement art, Yard play-through, Snowline tests.
6. LAUNCH.md first set vs the Core Program green condition; Kriah Kingdom recording consent; v2-gate trusting approval comments without checking who posted them. These three are reports only; no release actions.

## How to run the checks
`node v2/tests/trade-words.js` · `node v2/tests/spell-boxes.js` · `node v2/tests/image-shift.js` · `node review-room/build-kit/check-lesson.js review-room/lessons/T-0005.json` · lesson play: `G2ONLY=add1,g2-words/ws1 node -e "…require('./v2/tests/g2-math-pv.js')(browser)"`
